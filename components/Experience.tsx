'use client'

import { useRef } from 'react'
import { useMotion } from '@/lib/useMotion'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, DESKTOP, MOBILE, MOTION } from '@/lib/gsap'
import { experience, education } from '@/lib/data'
import { useLocale } from '@/lib/i18n'
import { ui } from '@/lib/ui'
import Accent from './Accent'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { t } = useLocale()
  const root = useRef<HTMLElement>(null)
  const line = useRef<HTMLDivElement>(null)

  useMotion(
    () => {
      const mm = gsap.matchMedia()

      // The rail draws itself with scroll.
      const rail = () =>
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 65%', end: 'bottom 65%', scrub: 0.5 } },
        )
      // On phones and tablets CSS does this off the main thread where it can (globals.css).
      mm.add(MOBILE, () => {
        if (!window.CSS?.supports?.('animation-timeline: view()')) rail()
      })

      mm.add(MOTION, () => {
        // Highlight whichever role is crossing the reading line.
        gsap.utils.toArray<HTMLElement>('[data-job]').forEach((job) => {
          ScrollTrigger.create({
            trigger: job,
            start: 'top 60%',
            end: 'bottom 60%',
            toggleClass: { targets: job, className: 'is-active' },
          })
        })
      })

      // Line-by-line entrance. Phones and tablets bring each role in as one piece ([data-rise]).
      mm.add(DESKTOP, () => {
        rail()

        gsap.utils.toArray<HTMLElement>('[data-job]').forEach((job) => {
          const dot = job.querySelector('[data-dot]')
          const parts = job.querySelectorAll('[data-job-part]')
          gsap.set(parts, { opacity: 0, y: 28 })
          gsap.set(dot, { scale: 0 })

          const tl = gsap.timeline({ scrollTrigger: { trigger: job, start: 'top 78%', once: true } })
          tl.to(dot, { scale: 1, duration: 0.6, ease: 'back.out(3)' })
            .to(parts, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.05)
        })

        gsap.from('[data-edu]', {
          y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12,
          scrollTrigger: { trigger: '[data-edu]', start: 'top 90%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="experience" className="section overflow-x-clip border-t border-line">
      <div className="wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow={t(ui.experience.eyebrow)}
            title={<Accent parts={t(ui.experience.title)} />}
            blurb={t(ui.experience.blurb)}
          />
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.title.en} data-edu data-rise className="card p-5">
                <p className="font-display font-semibold">{t(e.title)}</p>
                <p className="mt-1 text-sm text-muted">{t(e.org)}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-dim ar:text-[13px]">
                  {t(e.period)}{e.note ? ` · ${t(e.note)}` : ''}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div data-timeline className="relative pl-8 sm:pl-12 ar:pl-0 ar:pr-8 ar:sm:pr-12">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line sm:left-[11px] ar:left-auto ar:right-[7px] ar:sm:right-[11px]" />
          <div ref={line} data-rail className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-primary to-primary-soft sm:left-[11px] ar:left-auto ar:right-[7px] ar:sm:right-[11px]" />

          <ol className="space-y-14">
            {experience.map((x) => (
              <li key={x.company.en + x.period.en} data-job data-rise className="job relative">
                <span data-dot className="job-dot absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-line-strong bg-bg transition-colors duration-500 sm:-left-12 sm:h-6 sm:w-6 ar:-right-8 ar:left-auto ar:sm:-right-12">
                  <span className="h-1.5 w-1.5 rounded-full bg-dim transition-colors duration-500" />
                </span>
                <p data-job-part className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary ar:text-[13px]">{t(x.period)}</p>
                <h3 data-job-part className="job-role mt-2 font-display text-2xl font-semibold tracking-tight text-fg/60 transition-colors duration-500 sm:text-3xl">
                  {t(x.role)}
                </h3>
                <p data-job-part className="mt-1 flex flex-wrap items-center gap-x-2 text-muted">
                  {x.url ? (
                    <a href={x.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-fg underline-offset-4 hover:underline">
                      {/* bdi: a Latin name ending in a dot ("Inc.") keeps the dot on its right in Arabic. */}
                      <bdi>{t(x.company)}</bdi> <ArrowUpRight size={14} className="ar:-scale-x-100" />
                    </a>
                  ) : (
                    <bdi className="text-fg">{t(x.company)}</bdi>
                  )}
                  <span className="text-dim">·</span>
                  <span className="text-sm">{t(x.meta)}</span>
                </p>
                {x.note && <p data-job-part className="mt-1 text-sm text-primary-soft">{t(x.note)}</p>}
                <ul className="mt-4 space-y-2">
                  {t(x.bullets).map((b) => (
                    <li key={b} data-job-part className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-[11px] h-px w-4 shrink-0 bg-line-strong" />
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
