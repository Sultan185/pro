'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { asset, profile } from '@/lib/data'
import { pathOf, pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'

const links = [
  { href: '#work', label: ui.nav.work },
  { href: '#experience', label: ui.nav.experience },
  { href: '#skills', label: ui.nav.skills },
  { href: '#contact', label: ui.nav.contact },
]

export default function Nav({ locale }: { locale: Locale }) {
  const t = pick(locale)
  const [open, setOpen] = useState(false)
  // A plain link: the other language is a separate page with its own <html lang dir>.
  const other: Locale = locale === 'ar' ? 'en' : 'ar'

  return (
    // Blurring what scrolls under a fixed bar is redone every frame: fine on a desktop, heavy on a phone.
    <header className="sticky top-0 z-40 border-b border-line bg-paper lg:bg-paper/85 lg:backdrop-blur">
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper ar:focus:right-2 en:focus:left-2">
        {t(ui.nav.work)}
      </a>
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <a href="#top" className="-mx-2 -my-3 px-2 py-3 text-base font-extrabold">{t(profile.shortName)}</a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="-mx-2 -my-3 px-2 py-3 transition-colors hover:text-ink">{t(l.label)}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={asset(pathOf(other))} lang={other} hrefLang={other} className="flex h-11 items-center rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:text-ink">
            {t(ui.nav.switchTo)}
          </a>
          <a href={t(profile.cv)} target="_blank" rel="noopener noreferrer" className="hidden h-11 items-center rounded-full border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-ink hover:bg-card sm:flex">
            {t(ui.nav.cv)}
          </a>
          <button
            type="button"
            aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
            aria-expanded={open}
            aria-controls="phone-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div data-progress className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand ar:origin-right" />

      {open && (
        <nav id="phone-menu" className="border-t border-line bg-paper md:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-xl font-bold">
                {t(l.label)}
              </a>
            ))}
            <a href={t(profile.cv)} target="_blank" rel="noopener noreferrer" className="btn-quiet mt-3 sm:hidden">{t(ui.nav.cv)}</a>
          </div>
        </nav>
      )}
    </header>
  )
}
