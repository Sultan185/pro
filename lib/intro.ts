/**
 * Tiny coordination point between the preloader and everything that must wait
 * for it (hero intro, smooth scroll start). No React state, no re-renders.
 *
 * Whether a visit gets the preloader is decided by the inline script in Document.tsx, which
 * puts html.intro on the page before the first paint. Deciding it here, after React has
 * started, would show the site first and cover it a moment later.
 */
let done = false
let waiters: Array<() => void> = []

const page = () => (typeof document === 'undefined' ? null : document.documentElement)

/** True while the preloader is still to play, or is playing. */
export const introDue = () => !done && !!page()?.classList.contains('intro')

export const introFinished = () => !introDue()

export const finishIntro = () => {
  page()?.classList.remove('intro')
  if (done) return
  done = true
  waiters.forEach((w) => w())
  waiters = []
}

export const onIntroDone = (cb: () => void) => {
  if (!introDue()) {
    cb()
    return () => {}
  }
  waiters.push(cb)
  return () => {
    waiters = waiters.filter((w) => w !== cb)
  }
}

/**
 * Phones and tablets. They get the light version of the page: no preloader and no scripted
 * hero intro, because their hero is already readable at first paint (CSS in globals.css).
 */
export const isCompact = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches

/** The preloader plays once per tab: the inline script in Document.tsx reads this back. */
export const markIntroSeen = () => {
  try {
    sessionStorage.setItem('intro-seen', '1')
  } catch {}
}
