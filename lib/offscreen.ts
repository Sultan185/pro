/**
 * Marks an element with data-offscreen while it is outside the viewport. CSS pauses every
 * looping animation inside it (see globals.css), so nothing keeps ticking for content
 * nobody can see. Returns a function that stops watching.
 */
export function watchOffscreen(el: Element, onChange?: (offscreen: boolean) => void) {
  if (!('IntersectionObserver' in window)) return () => {}
  const io = new IntersectionObserver(
    ([entry]) => {
      const offscreen = !entry.isIntersecting
      if (offscreen) el.setAttribute('data-offscreen', '')
      else el.removeAttribute('data-offscreen')
      onChange?.(offscreen)
    },
    { rootMargin: '150px 0px' },
  )
  io.observe(el)
  return () => {
    io.disconnect()
    el.removeAttribute('data-offscreen')
  }
}
