import localFont from 'next/font/local'

// The English page loads the Latin file only (see fonts-ar.ts for the Arabic page).
const latin = localFont({ src: '../app/fonts/alexandria-latin.woff2', weight: '100 900', variable: '--font-latin', display: 'swap' })

export const fonts = latin.variable
