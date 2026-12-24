export const locales = ['ar', 'en'] as const
export type Locale = (typeof locales)[number]

/** A value written once per language, e.g. { ar: 'الأعمال', en: 'Work' }. */
export type Text<T = string> = Record<Locale, T>

export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

/** Arabic is the default language and lives at the site root; English is under /en. */
export const pathOf = (locale: Locale) => (locale === 'ar' ? '/' : '/en')

/** Picks the side of a { ar, en } pair that matches the page language. */
export const pick = (locale: Locale) => <T,>(text: Text<T>) => text[locale]
