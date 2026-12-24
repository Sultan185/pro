const plugin = require('tailwindcss/plugin')

// Colours are CSS variables (app/globals.css), so the whole palette changes in one place.
const tone = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        paper: tone('paper'),
        card: tone('card'),
        ink: tone('ink'),
        muted: tone('muted'),
        dim: tone('dim'),
        brand: tone('brand'),
        'brand-strong': tone('brand-strong'),
        mint: tone('mint'),
        signal: tone('signal'),
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
      },
      fontFamily: {
        // --font-arabic only exists on the Arabic page, where it supplies the glyphs the Latin file lacks.
        sans: ['var(--font-latin)', 'var(--font-arabic, system-ui)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '72rem' },
    },
  },
  plugins: [
    // ar: and en: style one language only. Used instead of Tailwind's rtl:/ltr: variants,
    // which are built on :where() and are dropped whole by the older phones in the browserslist.
    plugin(({ addVariant }) => {
      addVariant('ar', '[dir="rtl"] &')
      addVariant('en', '[dir="ltr"] &')
    }),
  ],
}
