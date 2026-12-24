'use client'

import { useEffect, type ReactNode } from 'react'
import type Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { setLenis } from '@/lib/lenis'
import { introFinished, onIntroDone } from '@/lib/intro'

/** The element an in-page link (<a href="#work">) points at, if the click was on one. */
function linkTarget(e: MouseEvent): HTMLElement | null {
  const a = (e.target as HTMLElement).closest('a[href^="#"]')
  const id = a?.getAttribute('href')
  if (!id || id === '#') return null
  return document.querySelector<HTMLElement>(id)
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    if (reduce) return

    // Touch devices scroll natively: it is smoother there and cannot be blocked by us.
    // In-page links still glide instead of jumping, using the browser's own smooth scroll.
    if (!fine) {
      const onTap = (e: MouseEvent) => {
        const el = linkTarget(e)
        if (!el) return
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      document.addEventListener('click', onTap)
      return () => document.removeEventListener('click', onTap)
    }

    let lenis: Lenis | null = null
    let cancelled = false
    const tick = (time: number) => lenis?.raf(time * 1000)

    // Anchor links go through Lenis so they animate smoothly.
    const onClick = (e: MouseEvent) => {
      if (!lenis) return
      const el = linkTarget(e)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: 0, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
    }

    import('lenis')
      .then(({ default: LenisCtor }) => {
        if (cancelled) return
        lenis = new LenisCtor({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 })
        setLenis(lenis)
        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        // Freeze scrolling while the preloader plays.
        if (!introFinished()) {
          lenis.stop()
          onIntroDone(() => lenis?.start())
        }
        document.addEventListener('click', onClick)
      })
      .catch(() => {
        /* smooth scrolling is an enhancement; native scrolling keeps working */
      })

    return () => {
      cancelled = true
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return <>{children}</>
}
