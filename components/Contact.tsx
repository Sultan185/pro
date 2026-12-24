import { Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { profile } from '@/lib/data'
import { pick, type Locale } from '@/lib/locale'
import { ui } from '@/lib/ui'

/** `lifted` leaves room under the page for the assistant button, so it never covers the last line. */
export default function Contact({ locale, lifted = false }: { locale: Locale; lifted?: boolean }) {
  const t = pick(locale)
  const channels = [
    { label: t(ui.contact.email), value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: t(ui.contact.phone), value: profile.phone, href: profile.phoneHref, Icon: Phone },
    { label: 'LinkedIn', value: 'mohamed-sultan-dev', href: profile.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: 'Sultan185', href: profile.github, Icon: Github },
  ]

  return (
    <footer id="contact" data-ctx="contact" className={`wrap pt-6 ${lifted ? 'pb-24' : 'pb-10'}`}>
      <div className="rounded-[2rem] bg-brand px-6 py-12 text-paper sm:px-12 sm:py-16">
        <h2 className="h2 max-w-3xl">{t(ui.contact.title)}</h2>
        <p className="mt-3 text-lg text-paper/85">{t(ui.contact.body)}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-brand-strong hover:bg-card">
            <MessageCircle size={18} aria-hidden="true" /> {t(ui.contact.whatsapp)}
          </a>
          <a href={`mailto:${profile.email}`} className="btn border border-paper/45 hover:bg-paper/10">
            <Mail size={18} aria-hidden="true" /> {t(ui.contact.email)}
          </a>
        </div>

        <ul className="mt-10 grid gap-x-10 gap-y-2 border-t border-paper/20 pt-6 sm:grid-cols-2">
          {channels.map(({ label, value, href, Icon }) => (
            // min-w-0 here and on the text lets a long address wrap on a narrow phone instead of widening the page.
            <li key={label} className="min-w-0">
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex min-h-[3.25rem] items-center gap-3">
                <Icon size={18} aria-hidden="true" className="shrink-0 text-paper/70" />
                <span className="min-w-0">
                  <span className="block text-sm text-paper/70">{label}</span>
                  {/* Addresses and phone numbers always read left to right. */}
                  <span dir="ltr" className="block break-words font-semibold underline decoration-paper/30 underline-offset-4 group-hover:decoration-paper ar:text-right">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-dim">
        <p>© {new Date().getFullYear()} {t(profile.name)}</p>
        <a href="#top" className="-my-3 py-3 font-semibold transition-colors hover:text-ink">{t(ui.contact.backToTop)}</a>
      </div>
    </footer>
  )
}
