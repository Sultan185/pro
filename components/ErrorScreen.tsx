'use client'

import { profile } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'

/** Shown instead of a blank page if anything throws while rendering. */
export default function ErrorScreen({ locale, reset }: { locale: Locale; reset: () => void }) {
  const t = pick(locale)
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center gap-5">
      <p className="text-lg font-bold">{t(profile.name)}</p>
      <h1 className="h2">{t(ui.error.title)}</h1>
      <p className="text-muted">{t(ui.error.body)}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-primary">{t(ui.error.reload)}</button>
        <a href={profile.whatsapp} className="btn-quiet">{t(ui.contact.whatsapp)}</a>
        <a href={`mailto:${profile.email}`} dir="ltr" className="btn-quiet">{profile.email}</a>
      </div>
    </main>
  )
}
