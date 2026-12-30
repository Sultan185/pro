'use client'

import { useRef, useState } from 'react'
import { useMotion } from '@/lib/useMotion'
import { ArrowUpRight, Languages, Menu, X } from 'lucide-react'
import { gsap, ScrollTrigger, REDUCED } from '@/lib/gsap'
import { isCompact, onIntroDone } from '@/lib/intro'
import { asset, profile } from '@/lib/data'
import { useLocale } from '@/lib/i18n'
import { pathOf } from '@/lib/locale'
import { ui } from '@/lib/ui'

const links = [
  { href: '#work', label: ui.nav.work },
  { href: '#experience', label: ui.nav.experience },
  { href: '#skills', label: ui.nav.skills },
  { href: '#contact', label: ui.nav.contact },
]

export default function Nav() {
  const bar = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  // Read inside scroll callbacks, which outlive any single render.
  const openRef = useRef(false)
  openRef.current = open
  const { locale, t } = useLocale()

  // A plain link: the other language is a separate page with its own <html lang dir>.
  const other = locale === 'en' ? 'ar' : 'en'
  const switchLang = { href: asset(pathOf(other)), lang: other, hrefLang: other }

  useMotion(
    () => {
      let ready = false
      let off = () => {}
      // The bar is in the HTML. On desktop CSS keeps it out of sight until this has moved it
      // above the screen (data-intro in globals.css), so it can slide in. A phone shows it from
      // the first paint, where sliding it in would make it vanish and come back.
      if (isCompact() || window.matchMedia(REDUCED).matches) {
        ready = true
      } else {
        gsap.set(bar.current, { yPercent: -100 })
        off = onIntroDone(() => {
          gsap.to(bar.current, { yPercent: 0, duration: 1.1, delay: 0.7, ease: 'expo.out', onComplete: () => { ready = true } })
          gsap.from('[data-nav-item]', { y: -16, opacity: 0, duration: 0.8, delay: 0.9, stagger: 0.06, ease: 'expo.out' })
        })
      }

      // Reading progress: CSS ties it to scroll position where it can (globals.css); this is the fallback.
      if (!window.CSS?.supports?.('animation-timeline: scroll()')) {
        gsap.to(progress.current, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
      }

      // Hide on scroll down, reveal on scroll up (only once the user is in control, and never
      // while the phone menu is open). Scroll updates arrive every frame, so a tween starts
      // only when the bar actually has to change state.
      let shown = true
      const show = (next: boolean) => {
        if (!ready || next === shown) return
        shown = next
        gsap.to(bar.current, { yPercent: next ? 0 : -100, duration: 0.45, ease: 'power3.out', overwrite: true })
      }
      ScrollTrigger.create({
        start: 120,
        end: 'max',
        onUpdate: (self) => show(self.direction !== 1 || openRef.current),
        onLeaveBack: () => show(true),
      })

      // Mark the link of the section currently under the reading line.
      links.forEach(({ href }) => {
        const section = document.querySelector(href)
        const link = bar.current?.querySelector(`[data-nav-item][href="${href}"]`)
        if (!section || !link) return
        ScrollTrigger.create({
          trigger: section,
          start: 'top 50%',
          end: 'bottom 50%',
          toggleClass: { targets: link, className: 'is-active' },
        })
      })

      return () => off()
    },
    { scope: bar },
  )

  return (
    <header ref={bar} data-intro className="fixed inset-x-0 top-0 z-50 will-change-transform">
      {/* Blurring what scrolls under a fixed bar is redone every frame: fine on a desktop GPU, heavy on a phone. */}
      <div className="border-b border-line bg-bg/95 lg:bg-bg/70 lg:backdrop-blur-xl">
        <div className="wrap flex h-16 items-center justify-between">
          <a href="#top" className="-m-2 flex items-center gap-2 p-2 font-display text-sm font-semibold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-primary font-mono text-xs text-black">MS</span>
            <span className="hidden sm:inline">{t(profile.name)}</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} data-nav-item className="nav-link">
                {t(l.label)}
              </a>
            ))}
            <a {...switchLang} data-nav-item className="nav-link inline-flex items-center gap-1.5">
              <Languages size={15} /> {t(ui.nav.switchTo)}
            </a>
            <a href={t(profile.cv)} target="_blank" rel="noopener noreferrer" data-magnetic className="btn-ghost !px-4 !py-2 text-xs">
              {t(ui.nav.resume)} <ArrowUpRight size={14} className="ar:-scale-x-100" />
            </a>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a {...switchLang} className="flex h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm">
              <Languages size={15} /> {t(ui.nav.switchTo)}
            </a>
            <button
              aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
              aria-expanded={open}
              aria-controls="phone-menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div ref={progress} data-progress className="h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-primary-soft ar:origin-right ar:bg-gradient-to-l" />
      </div>

      {open && (
        <div id="phone-menu" className="border-b border-line bg-bg md:hidden">
          <div className="wrap flex flex-col py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 font-display text-2xl font-medium">
                {t(l.label)}
              </a>
            ))}
            <a href={t(profile.cv)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
              {t(ui.nav.downloadResume)}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
