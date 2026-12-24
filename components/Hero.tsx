import { Download, MessageCircle } from 'lucide-react'
import { profile, projects, proof } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'
import Out from './Out'

/** Who he is, what he does, how to reach him, and what he is working on now. */
export default function Hero({ locale }: { locale: Locale }) {
  const t = pick(locale)
  const [first, second] = t(profile.headline)
  const current = profile.now.products.map((slug) => projects.find((p) => p.slug === slug)!)

  return (
    <section id="top" data-ctx="top" className="wrap pb-12 pt-10 sm:pt-16 lg:pb-16 lg:pt-20">
      <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <div className="flex items-center gap-3">
            {/* The large portrait is desktop only; phones get this small one. */}
            <img src={profile.photo.small} alt="" width={160} height={160} className="h-12 w-12 rounded-full object-cover lg:hidden" />
            <p className="text-[15px] leading-snug sm:text-base">
              <strong className="block font-bold">{t(profile.name)}</strong>
              <span className="text-muted">{t(profile.role)}{locale === 'ar' ? '، ' : ', '}{t(profile.location)}</span>
            </p>
          </div>

          <h1 className="hero-title mt-7">
            {first} <br className="hidden sm:block" />
            {second}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{t(profile.intro)}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle size={18} aria-hidden="true" /> {t(ui.hero.whatsapp)}
            </a>
            <a href={t(profile.cv)} target="_blank" rel="noopener noreferrer" className="btn-quiet">
              <Download size={18} aria-hidden="true" /> {t(ui.hero.cv)}
            </a>
            <p className="flex w-full items-center gap-2 text-sm text-muted sm:w-auto sm:ps-2">
              <span className="h-2 w-2 rounded-full bg-brand" /> {t(profile.availability)}
            </p>
          </div>
        </div>

        {/* Lazy, so a phone, where it is hidden, never downloads it. On a desktop it is in view and loads at once. */}
        <img
          src={profile.photo.large}
          alt={t(ui.hero.photoAlt)}
          width={640}
          height={640}
          loading="lazy"
          className="hidden aspect-[4/5] w-full rounded-[1.75rem] object-cover lg:block"
        />
      </div>

      {/* The current job beside the numbers: the newest fact on the page comes first. */}
      <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
        <div className="bg-mint p-6 sm:p-7">
          <p className="flex items-center gap-2 text-sm font-bold text-brand">
            <span className="live-dot h-2 w-2 rounded-full bg-signal" /> {t(ui.hero.now)}
          </p>
          <p className="mt-2 text-xl font-bold leading-snug">{t(profile.now.title)}</p>
          <p className="text-sm text-muted">{t(profile.now.since)}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.map((p) => (
              <li key={p.slug}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full bg-card px-4 text-sm font-bold transition-colors hover:bg-brand hover:text-paper">
                  {p.name} <Out size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {proof.map((item) => (
            // The numbers of a row stay on one line whatever the length of their labels: cells are
            // filled from the top, and on a desktop, where they are centred beside the taller
            // "now" card, every label gets the same room (three lines on a small laptop, two above).
            <div key={item.label.en} className="flex flex-col-reverse justify-end bg-card p-5 sm:p-6 lg:justify-center">
              <dt className="mt-1 text-sm leading-snug text-muted lg:min-h-[4.125em] xl:min-h-[2.75em]">{t(item.label)}</dt>
              {/* Signs and digits keep their written order instead of being reordered by the Arabic text around them. */}
              <dd dir="ltr" className="text-3xl font-extrabold tabular-nums ar:text-right sm:text-4xl">{t(item.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
