import localFont from 'next/font/local'

// One family for the whole site: Alexandria, a variable font drawn for Arabic and Latin
// together (SIL Open Font License). The files are in the repo, so a build needs no network.
//
// The Latin file comes first in the stack and the Arabic file supplies the glyphs it lacks.
// adjustFontFallback stays off: that fallback is a resized local Arial, which has Arabic
// glyphs and would be picked before the real Arabic file.
const latin = localFont({ src: '../app/fonts/alexandria-latin.woff2', weight: '100 900', variable: '--font-latin', display: 'swap', adjustFontFallback: false })
const arabic = localFont({ src: '../app/fonts/alexandria-arabic.woff2', weight: '100 900', variable: '--font-arabic', display: 'swap', adjustFontFallback: false })

export const fonts = `${latin.variable} ${arabic.variable}`
