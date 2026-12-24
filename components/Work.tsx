import { projects, thumbOf } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'
import Out from './Out'

/** Product names are Latin, so they are written left to right and aligned with the text around them. */
const latin = 'ar:text-right'

export default function Work({ locale }: { locale: Locale }) {
  const t = pick(locale)
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="work" data-ctx="work" className="section">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="h2">{t(ui.work.title)}</h2>
        <p className="text-muted">{t(ui.work.lede)}</p>
      </header>

      <div className="mt-8">
        {featured.map((p, i) => (
          <article key={p.slug} data-ctx={`project:${p.slug}`} data-ctx-name={p.name} className="row grid items-center gap-6 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(ui.work.visit)} ${p.host}`}
              className={`block overflow-hidden rounded-2xl border border-line-strong bg-card lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}
            >
              <img
                src={p.image}
                alt={`${t(ui.work.shot)} ${p.name}`}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 ease-out hover:scale-[1.02] motion-reduce:transition-none"
              />
            </a>

            <div className="lg:col-span-5">
              <h3 dir="ltr" className={`text-4xl font-extrabold leading-tight sm:text-5xl ${latin}`}>{p.name}</h3>
              <p className="mt-3 text-lg leading-relaxed">{t(p.summary)}</p>
              <p className="mt-2 text-sm text-muted">{t(p.context)}</p>
              {p.points && (
                <ul className="mt-5 space-y-2 text-[15px]">
                  {t(p.points).map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              <p dir="ltr" className={`mt-5 text-sm text-dim ${latin}`}>{p.stack.join(', ')}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="link mt-2 min-h-[2.75rem] max-w-full break-all">
                {p.host} <Out />
              </a>
            </div>
          </article>
        ))}
      </div>

      <h3 className="row pt-10 text-2xl font-extrabold">{t(ui.work.more)}</h3>
      <ul className="mt-5">
        {rest.map((p) => (
          <li
            key={p.slug}
            data-ctx={`project:${p.slug}`}
            data-ctx-name={p.name}
            className="row grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-5 sm:grid-cols-[8rem_10rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-7"
          >
            {/* Decorative: the name beside it says what it is. */}
            <img
              src={thumbOf(p)}
              alt=""
              width={480}
              height={300}
              loading="lazy"
              decoding="async"
              className="row-span-3 h-auto w-full self-start rounded-lg border border-line-strong sm:row-span-1 sm:self-center"
            />
            <p dir="ltr" className={`text-lg font-bold leading-snug ${latin}`}>{p.name}</p>
            <div>
              <p className="text-muted">{t(p.summary)}</p>
              <p dir="ltr" className={`mt-1 text-sm text-dim ${latin}`}>{p.stack.join(', ')}</p>
            </div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" dir="ltr" className="link min-h-[2.75rem] max-w-full justify-self-start break-all text-sm sm:justify-self-end">
              {p.host} <Out size={15} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
