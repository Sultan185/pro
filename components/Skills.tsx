import { education, languages, skills } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'

export default function Skills({ locale }: { locale: Locale }) {
  const t = pick(locale)

  return (
    <section id="skills" data-ctx="skills" className="section">
      <h2 className="h2">{t(ui.skills.title)}</h2>

      <dl className="mt-8">
        {skills.map((group) => (
          <div key={group.id} className="row grid gap-x-10 gap-y-3 py-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
            <dt className="text-lg font-bold">{t(group.title)}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {t(group.items).map((item) => (
                  <li key={item} className="tag">{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div className="row mt-6 grid gap-x-10 gap-y-10 pt-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <h3 className="text-2xl font-extrabold">{t(ui.education.title)}</h3>
          <ul className="mt-4 space-y-5">
            {education.map((e) => (
              <li key={e.title.en}>
                <p className="text-lg font-bold leading-snug">{t(e.title)}</p>
                <p className="text-muted">{t(e.org)}</p>
                <p className="text-sm text-dim">{t(e.period)}{e.note ? ` (${t(e.note)})` : ''}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold">{t(ui.education.languages)}</h3>
          <ul className="mt-4 space-y-5">
            {languages.map((l) => (
              <li key={l.name.en}>
                <p className="text-lg font-bold leading-snug">{t(l.name)}</p>
                <p className="text-muted">{t(l.level)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
