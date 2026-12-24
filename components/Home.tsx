import type { Locale } from '@/lib/locale'
import Nav from './Nav'
import Hero from './Hero'
import Work from './Work'
import Experience from './Experience'
import Skills from './Skills'
import Contact from './Contact'
import AssistantButton from './AssistantButton'

/** The address of the assistant's worker (assistant/README.md). Without it the site has no assistant. */
const assistant = process.env.NEXT_PUBLIC_ASSISTANT_URL

/**
 * The one page of the site, in the language of the layout that renders it.
 *
 * Everything here is plain HTML made at build time. Only the bar (its phone menu) and the
 * assistant button run in the browser, so a phone has almost nothing to execute.
 *
 * data-ctx on a section, project or job names what the visitor is looking at; the assistant
 * reads it when it is opened (components/Assistant.tsx).
 */
export default function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav locale={locale} />
      <main>
        <Hero locale={locale} />
        <Work locale={locale} />
        <Experience locale={locale} />
        <Skills locale={locale} />
        <Contact locale={locale} lifted={Boolean(assistant)} />
      </main>
      {assistant && <AssistantButton locale={locale} endpoint={assistant} />}
    </>
  )
}
