import { finishIntro } from './intro'

/**
 * Fail open: if any motion code throws, stop hiding content and let the page
 * behave like a plain static site. CSS for html.no-motion lives in globals.css.
 */
export function failOpen(err?: unknown) {
  if (typeof document !== 'undefined') document.documentElement.classList.add('no-motion')
  finishIntro()
  if (err) console.error('[motion] disabled after error:', err)
}

/**
 * Called by Motion.tsx, the last component of the page, so every component before it has
 * already put what it animates at its starting position. html.motion then lets go of the CSS
 * that kept those elements out of sight until now ([data-intro] in globals.css).
 */
export function markMotionReady() {
  if (typeof window === 'undefined') return
  ;(window as unknown as { __motion?: boolean }).__motion = true
  document.documentElement.classList.add('motion')
}
