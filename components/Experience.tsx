import { experience } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'
import Out from './Out'

/** "Azz: built a…" becomes a bold product name followed by the sentence. */
function Bullet({ text }: { text: string }) {
  const at = text.indexOf(': ')
  if (at < 1 || at > 40) return <>{text}</>
  return (
    <>
      <strong className="font-bold">{text.slice(0, at)}</strong>
      {text.slice(at)}
    </>
  )
}

export default function Experience({ locale }: { locale: Locale }) {
  const t = pick(locale)

  return (
    <section id="experience" data-ctx="experience" className="section">
      <h2 className="h2">{t(ui.experience.title)}</h2>

      <ol className="mt-8">
        {experience.map((job) => (
          <li key={job.id} data-ctx={`job:${job.id}`} data-ctx-name={t(job.company)} className="row grid gap-x-10 gap-y-3 py-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
            <div className="text-sm text-muted">
              <p className="text-base font-bold text-ink">{t(job.period)}</p>
              <p>{t(job.meta)}</p>
              {job.current && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 font-bold text-brand">
                  <span className="live-dot h-2 w-2 rounded-full bg-signal" /> {t(ui.experience.current)}
                </p>
              )}
            </div>

            <div>
              <h3 className="text-2xl font-extrabold leading-snug">{t(job.role)}</h3>
              {/* <bdi> keeps a Latin name and its full stop in their own order on the Arabic page. */}
              <p className="text-lg font-medium text-muted">
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="-my-2 inline-flex items-center gap-1 py-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink">
                    <bdi>{t(job.company)}</bdi> <Out />
                  </a>
                ) : (
                  <bdi>{t(job.company)}</bdi>
                )}
              </p>
              {job.note && <p className="mt-1 text-sm text-dim">{t(job.note)}</p>}
              <ul className="mt-4 max-w-3xl space-y-2.5">
                {t(job.bullets).map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.8em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span><Bullet text={b} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
