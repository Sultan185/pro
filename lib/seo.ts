import type { Metadata, Viewport } from 'next'
import { asset, profile, skills } from './data'
import { pathOf, type Locale } from './locale'
import { ui } from './ui'

const ogLocale = { ar: 'ar_SA', en: 'en_US' } as const

export function buildMetadata(locale: Locale): Metadata {
  const title = `${profile.name[locale]} | ${profile.role[locale]}`
  const description = ui.meta.description[locale]

  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description,
    keywords: ui.meta.keywords[locale],
    authors: [{ name: profile.name[locale], url: profile.github }],
    creator: profile.name[locale],
    // Tells search engines the two pages are the same content in different languages.
    alternates: {
      canonical: asset(pathOf(locale)),
      languages: { ar: asset(pathOf('ar')), en: asset(pathOf('en')), 'x-default': asset(pathOf('ar')) },
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: asset(pathOf(locale)),
      siteName: profile.name[locale],
      locale: ogLocale[locale],
      alternateLocale: locale === 'ar' ? ogLocale.en : ogLocale.ar,
      images: [{ url: asset('/projects/azz.webp'), width: 1200, height: 750, alt: ui.meta.ogAlt[locale] }],
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true },
    icons: { icon: asset('/favicon.svg') },
  }
}

export const viewport: Viewport = {
  themeColor: '#f3f5f0',
  width: 'device-width',
  initialScale: 1,
}

export const buildJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name[locale],
  alternateName: profile.name[locale === 'ar' ? 'en' : 'ar'],
  jobTitle: profile.role[locale],
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  // The page itself, base path included (https://sultan185.github.io/pro/ on GitHub Pages).
  url: new URL(asset(pathOf(locale)), profile.siteUrl).href,
  sameAs: [profile.github, profile.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
  knowsAbout: skills.flatMap((group) => group.items.en),
  knowsLanguage: ['ar', 'en'],
})
