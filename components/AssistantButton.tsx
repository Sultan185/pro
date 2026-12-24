'use client'

import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { Sparkles } from 'lucide-react'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'
import type { AssistantProps } from './Assistant'

/**
 * The floating button that opens the assistant.
 *
 * This button is all a visitor downloads with the page. The panel, its logic and the call to the
 * worker are in Assistant.tsx, which is fetched the first time the button is used (it starts
 * loading as soon as a pointer or the keyboard focus reaches the button).
 */
export default function AssistantButton({ locale, endpoint }: { locale: Locale; endpoint: string }) {
  const t = pick(locale)
  const [open, setOpen] = useState(false)
  const [Panel, setPanel] = useState<ComponentType<AssistantProps> | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const loading = useRef(false)

  const load = () => {
    if (loading.current) return
    loading.current = true
    import('./Assistant')
      .then((module) => setPanel(() => module.default))
      // Offline or a failed download: put the button back so it can be tried again.
      .catch(() => {
        loading.current = false
        setOpen(false)
      })
  }
  const close = useCallback(() => setOpen(false), [])

  // Closing gives the keyboard focus back to the button that opened the panel.
  useEffect(() => {
    if (wasOpen.current && !open) button.current?.focus()
    wasOpen.current = open
  }, [open])

  const shown = open && Panel

  return (
    <>
      {!shown && (
        <button
          ref={button}
          type="button"
          aria-busy={open}
          onPointerEnter={load}
          onFocus={load}
          onClick={() => {
            load()
            setOpen(true)
          }}
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
          className={`fixed bottom-4 z-30 inline-flex min-h-[3rem] items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-paper shadow-[0_8px_24px_rgb(12_26_21/0.25)] transition-colors hover:bg-brand-strong ar:left-4 en:right-4 sm:bottom-6 sm:ar:left-6 sm:en:right-6 ${open ? 'animate-pulse motion-reduce:animate-none motion-reduce:opacity-60' : ''}`}
        >
          <Sparkles size={18} aria-hidden="true" /> {t(ui.assistant.open)}
        </button>
      )}
      {Panel && <Panel locale={locale} endpoint={endpoint} open={open} onClose={close} />}
    </>
  )
}
