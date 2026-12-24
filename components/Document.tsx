import { dirOf, type Locale } from '@/lib/locale'
import { buildJsonLd } from '@/lib/seo'

type Props = { locale: Locale; fonts: string; children: React.ReactNode }

/** The whole document, shared by the root layout of each language. */
export default function Document({ locale, fonts, children }: Props) {
  return (
    <html lang={locale} dir={dirOf(locale)} className={fonts}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale)) }} />
        {children}
      </body>
    </html>
  )
}
