'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUp, Square, Volume2, X } from 'lucide-react'
import { profile } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'

export type AssistantProps = { locale: Locale; endpoint: string; open: boolean; onClose: () => void }

type Message = { role: 'user' | 'assistant'; content: string; problem?: 'error' | 'limit' | 'declined' }
/** A part of the page: the value of its data-ctx attribute and, for a project or a job, its name. */
type Place = { id: string; name?: string }

/** The same limit as the worker, so a question is never rejected for its length. */
const MAX_QUESTION = 500

/**
 * What the visitor is looking at: the [data-ctx] element under a point a little above the middle
 * of the screen. Sections contain their projects and jobs, and come first in the document, so the
 * last match is the most specific one.
 */
function readPlace(): Place {
  const marked = document.querySelectorAll<HTMLElement>('[data-ctx]')
  const line = window.innerHeight * 0.4
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  let found: HTMLElement | null = null
  for (let i = 0; i < marked.length; i++) {
    const box = marked[i].getBoundingClientRect()
    if (atEnd || (box.top <= line && box.bottom >= line)) found = marked[i]
  }
  return { id: found?.dataset.ctx ?? 'top', name: found?.dataset.ctxName }
}

/** The voice an answer is read with depends on the language it was written in. */
const languageOf = (text: string) => (/[\u0600-\u06FF]/.test(text) ? 'ar' : 'en')

/**
 * The assistant panel: a sheet at the bottom of a phone, a floating card on larger screens.
 *
 * It is downloaded only when the visitor opens it (see AssistantButton.tsx), and it listens to
 * scrolling only while it is open. The page behind it stays usable, so the line under the title
 * follows the visitor as they move through the page.
 */
export default function Assistant({ locale, endpoint, open, onClose }: AssistantProps) {
  const t = pick(locale)
  const copy = ui.assistant
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [place, setPlace] = useState<Place>({ id: 'top' })
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [speaking, setSpeaking] = useState(-1)
  const panel = useRef<HTMLElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const request = useRef<AbortController | null>(null)

  // Follow the visitor through the page, at most once per frame, and only while the panel is open.
  useEffect(() => {
    if (!open) return
    let frame = 0
    const update = () => {
      frame = 0
      const next = readPlace()
      setPlace((now) => (now.id === next.id ? now : next))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    // With a keyboard at hand, start in the field. On a touch screen that would throw the
    // on-screen keyboard over the suggested questions, so only the panel takes the focus.
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus()
    else panel.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      // Closing stops an answer that is still being written or read aloud.
      request.current?.abort()
      window.speechSynthesis?.cancel()
    }
  }, [open, onClose])

  // An on-screen keyboard covers the bottom of the page: keep the sheet above it.
  useEffect(() => {
    const view = window.visualViewport
    if (!open || !view) return
    const fit = () => {
      const sheet = panel.current
      if (!sheet) return
      const covered = view.scale > 1.01 ? 0 : Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop))
      sheet.style.bottom = covered ? `${covered}px` : ''
      sheet.style.maxHeight = covered ? `${Math.round(view.height - 8)}px` : ''
    }
    fit()
    view.addEventListener('resize', fit)
    view.addEventListener('scroll', fit)
    return () => {
      view.removeEventListener('resize', fit)
      view.removeEventListener('scroll', fit)
    }
  }, [open])

  // Reading aloud uses the voices the device already has. Without one for the language, no button is shown.
  useEffect(() => {
    const synth = window.speechSynthesis
    if (!synth) return
    const read = () => setVoices(synth.getVoices())
    read()
    synth.addEventListener?.('voiceschanged', read)
    return () => synth.removeEventListener?.('voiceschanged', read)
  }, [])

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight
  }, [messages, open])

  const voiceFor = (text: string) => voices.find((voice) => voice.lang.toLowerCase().indexOf(languageOf(text)) === 0)

  function speak(index: number, text: string) {
    const synth = window.speechSynthesis
    synth.cancel()
    if (speaking === index) return setSpeaking(-1)
    const voice = voiceFor(text)
    if (!voice) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.voice = voice
    utterance.lang = voice.lang
    // cancel() above also ends the previous reading, later; it must not reset this one.
    utterance.onend = utterance.onerror = () => setSpeaking((now) => (now === index ? -1 : now))
    setSpeaking(index)
    synth.speak(utterance)
  }

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_QUESTION)
    if (!question || busy) return

    // A question that got no answer is shown but not sent again: one the model declined
    // would otherwise make it decline everything asked after it.
    const history: { role: Message['role']; content: string }[] = []
    messages.forEach((m) => {
      if (m.problem) history.pop()
      else if (m.content) history.push({ role: m.role, content: m.content })
    })
    history.push({ role: 'user', content: question })
    setMessages((all) => [...all, { role: 'user', content: question }, { role: 'assistant', content: '' }])
    setDraft('')
    setBusy(true)
    window.speechSynthesis?.cancel()

    const answer = (patch: Partial<Message>) => setMessages((all) => all.map((m, i) => (i === all.length - 1 ? { ...m, ...patch } : m)))
    const controller = new AbortController()
    request.current = controller

    try {
      // A plain string body is sent as text/plain, which browsers allow across origins
      // without a preflight request: one round trip less on a phone.
      const response = await fetch(endpoint, {
        method: 'POST',
        body: JSON.stringify({ locale, context: place.id, messages: history.slice(-10) }),
        signal: controller.signal,
      })
      if (response.status === 429) return answer({ problem: 'limit' })
      if (!response.ok) throw new Error(`The assistant answered ${response.status}`)

      // The worker streams server-sent events: "data: <JSON string>" for each piece of text,
      // then "event: end" with how it ended.
      let said = ''
      let ended = ''
      let rest = ''
      const take = (chunk: string) => {
        const blocks = (rest + chunk).split('\n\n')
        rest = blocks.pop() ?? ''
        blocks.forEach((block) => {
          const data = block.split('\n').filter((l) => l.indexOf('data: ') === 0).map((l) => l.slice(6)).join('')
          if (block.indexOf('event: end') === 0) ended = data
          else if (data) said += JSON.parse(data)
        })
        answer({ content: said })
      }
      if (response.body) {
        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          take(decoder.decode(value, { stream: true }))
        }
      } else {
        take(await response.text())
      }

      if (ended === 'refusal') answer({ content: '', problem: 'declined' })
      else if (ended !== 'ok' || !said) answer({ content: '', problem: 'error' })
    } catch {
      // Closing the panel stops the request: keep what arrived, drop an empty answer.
      if (controller.signal.aborted) setMessages((all) => all.filter((m, i) => i < all.length - 1 || m.content))
      else answer({ content: '', problem: 'error' })
    } finally {
      setBusy(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    send(draft)
  }

  // The component stays mounted while closed, so the conversation is still there when it reopens.
  if (!open) return null

  const kind = place.id.indexOf('project:') === 0 ? 'project' : place.id.indexOf('job:') === 0 ? 'job' : copy.ask[place.id] ? place.id : 'top'
  const suggestions = t(copy.ask[kind]).map((q) => q.replace('{name}', place.name ?? ''))
  const here = place.name ?? t(copy.places[place.id] ?? copy.places.top)

  return (
    <section
      ref={panel}
      role="dialog"
      aria-label={t(copy.title)}
      tabIndex={-1}
      className="assistant-panel fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-3xl border border-line-strong bg-card shadow-[0_-8px_40px_rgb(12_26_21/0.18)] outline-none sm:inset-x-auto sm:bottom-6 sm:max-h-[min(40rem,85vh)] sm:w-[24rem] sm:rounded-3xl sm:ar:left-6 sm:en:right-6"
    >
      <header className="flex items-center justify-between gap-3 border-b border-line py-2 ar:pl-2 ar:pr-5 en:pl-5 en:pr-2">
        <div className="min-w-0">
          <h2 className="font-extrabold leading-snug">{t(copy.title)}</h2>
          <p className="truncate text-sm text-muted">
            {t(copy.at)}: <bdi className="font-bold text-ink">{here}</bdi>
          </p>
        </div>
        <button type="button" onClick={onClose} aria-label={t(copy.close)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-paper">
          <X size={20} aria-hidden="true" />
        </button>
      </header>

      <div ref={list} aria-live="polite" aria-busy={busy} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
        {messages.length === 0 ? (
          <>
            <p className="text-sm text-muted">{t(copy.notice)}</p>
            <ul className="mt-4 space-y-2">
              {suggestions.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => send(q)} className="min-h-[3rem] w-full rounded-xl border border-line bg-paper px-4 py-2 text-start text-[15px] font-medium transition-colors hover:border-ink">
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((m, i) => {
              if (m.role === 'user') {
                return (
                  <p key={i} dir="auto" className="max-w-[85%] self-end rounded-2xl bg-mint px-4 py-2 font-medium">
                    {m.content}
                  </p>
                )
              }
              if (m.problem) {
                return (
                  <p key={i} className="text-[15px] text-muted">
                    {t(copy[m.problem])}{' '}
                    {m.problem === 'error' && (
                      <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="link">
                        {t(ui.contact.whatsapp)}
                      </a>
                    )}
                  </p>
                )
              }
              if (!m.content) {
                return (
                  <p key={i} className="flex items-center gap-2 text-sm text-muted">
                    <span className="live-dot h-2 w-2 rounded-full bg-signal" /> {t(copy.thinking)}
                  </p>
                )
              }
              const done = !(busy && i === messages.length - 1)
              return (
                <div key={i}>
                  <p dir="auto" className="whitespace-pre-wrap">{m.content}</p>
                  {done && voiceFor(m.content) && (
                    <button type="button" onClick={() => speak(i, m.content)} className="mt-1 inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-semibold text-brand">
                      {speaking === i ? <Square size={15} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
                      {t(speaking === i ? copy.stopListening : copy.listen)}
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <input
          ref={input}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={MAX_QUESTION}
          enterKeyHint="send"
          autoComplete="off"
          aria-label={t(copy.placeholder)}
          placeholder={t(copy.placeholder)}
          className="h-12 min-w-0 flex-1 rounded-full border border-line-strong bg-paper px-4 text-base outline-none transition-colors placeholder:text-dim focus:border-brand"
        />
        <button type="submit" disabled={busy || !draft.trim()} aria-label={t(copy.send)} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-paper transition-colors hover:bg-brand-strong disabled:bg-line-strong">
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      </form>
    </section>
  )
}
