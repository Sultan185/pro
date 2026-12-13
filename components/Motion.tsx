'use client'

import { useMotion } from '@/lib/useMotion'
import { gsap, ScrollTrigger, SplitText, DESKTOP, MOBILE, FINE, REDUCED } from '@/lib/gsap'
import { markMotionReady } from '@/lib/safe'

/**
 * Page-wide motion primitives, declared once:
 *  - [data-split]    headline lines rise out of a mask, re-split on resize/font load (desktop)
 *  - [data-reveal]   batched fade-and-rise
 *  - [data-rise]     fade-and-rise on phones and tablets, for what desktop animates its own way
 *  - [data-magnetic] element leans toward the pointer
 */
export default function Motion() {
  useMotion(() => {
    markMotionReady()
    const mm = gsap.matchMedia()

    mm.add(DESKTOP, () => {
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines,words',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.035,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }),
        })
      })

      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })
    })

    // Phones and tablets: the entrances themselves are CSS (globals.css). This only says when.
    mm.add(MOBILE, () => {
      const els = gsap.utils.toArray<HTMLElement>('[data-reveal], [data-rise]')
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-in'))
        return
      }
      const io = new IntersectionObserver(
        (entries) => {
          let i = 0
          for (const entry of entries) {
            // Whatever is already above the viewport counts as seen, so a page opened half way
            // down has nothing invisible behind it.
            const above = entry.boundingClientRect.top < 0
            if (!entry.isIntersecting && !above) continue
            const el = entry.target as HTMLElement
            // Things that arrive together follow one another.
            el.style.setProperty('--rise-delay', `${above ? 0 : Math.min(i++, 5) * 70}ms`)
            el.classList.add('is-in')
            io.unobserve(el)
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      )
      els.forEach((el) => io.observe(el))
      return () => io.disconnect()
    })

    mm.add(FINE, () => {
      const cleanups = gsap.utils.toArray<HTMLElement>('[data-magnetic]').map((el) => {
        const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        const move = (e: MouseEvent) => {
          const r = el.getBoundingClientRect()
          x((e.clientX - (r.left + r.width / 2)) * 0.35)
          y((e.clientY - (r.top + r.height / 2)) * 0.35)
        }
        const leave = () => { x(0); y(0) }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', leave)
        return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
      })
      return () => cleanups.forEach((c) => c())
    })

    mm.add(REDUCED, () => {
      gsap.set('[data-reveal], [data-hero-fade]', { clearProps: 'all' })
    })
  }, [])

  return null
}
