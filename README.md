# Mohamed Ashraf Sultan · Portfolio

Personal portfolio for a Full-Stack Developer (Laravel, React, Salla ecosystem). Static site built with Next.js 14 (app router, `output: 'export'`), Tailwind CSS and GSAP. Arabic (right-to-left) is the default language at `/`; English is at `/en`.

## Stack

- **Next.js 14 / React 18 / TypeScript** – static export, no server needed
- **Tailwind CSS** – design tokens live in `tailwind.config.js`
- **GSAP 3** with **ScrollTrigger** and **SplitText**, wired through `@gsap/react` (`useGSAP`) and `gsap.matchMedia()`
- **Lenis** – smooth scrolling driven by the GSAP ticker
- **next/font** – Sora (display), Inter (body), JetBrains Mono (labels), plus IBM Plex Sans Arabic on the Arabic page, self-hosted at build time

## Motion system

| Piece | Technique |
| --- | --- |
| Preloader | Timeline: letter stagger, 000→100 counter, two-layer curtain lift, then hands over to the hero via `lib/intro.ts` |
| Hero | Paused intro timeline (SplitText chars, clip-path portrait reveal, scale settle), pointer parallax on `data-depth` layers with `quickTo`, 3D portrait tilt |
| Hero → content | Hero is `position: sticky`; it scales, blurs and dims on scrub while the content sheet slides over it |
| Statement | SplitText words, opacity scrubbed to scroll so the paragraph lights up as you read |
| Stats | Count-up tweens triggered once on enter |
| Marquee | Two counter-moving loops. With a mouse, `timeScale`, direction and `skewX` follow `ScrollTrigger.getVelocity()`; on touch screens it is a plain CSS loop |
| Projects | Desktop: pinned section, horizontal track on scrub, per-panel `containerAnimation` triggers (image drift, copy stagger, scale-in), live counter and progress bar. Phones and tablets: a stacked list with the CSS entrance. The single-row layout is behind the `hscroll:` Tailwind variant, which only applies while the pin is running (`data-hscroll` on the section); otherwise the projects are a two-column grid |
| Experience | Rail drawn on scrub, per-role timelines, `toggleClass` highlights the active role |
| Skills | `ScrollTrigger.batch` 3D flip-in, random-order chip stagger, pointer spotlight |
| Contact | Scrubbed giant outline type, SplitText chars, magnetic buttons |
| Nav | Scroll progress (a CSS scroll timeline where supported), hide on scroll down, active link via `toggleClass` |

Rules the code follows: every animation lives inside `useGSAP` (automatic cleanup), responsive and reduced-motion variants go through `gsap.matchMedia()`, SplitText uses `autoSplit` + `onSplit` so text re-splits after font load and resize, and pointer effects use `gsap.quickTo` instead of React state.

### Before the scripts start

The page is static HTML, so it is painted before the bundles have loaded. Nothing that the desktop intro animates may be visible in that gap, or the visitor sees the finished page, then watches it disappear and animate in again. Three things prevent that, and a new animated element at the top of the page has to follow them:

- **The preloader is in the HTML of every page, hidden.** The inline script in `Document.tsx` runs before the first paint, decides whether this visit gets the preloader (desktop, motion allowed, first time in this tab) and puts `html.intro` on the page, which shows it. `Preloader.tsx` plays it once React has started. `lib/intro.ts` reads the same class, so there is one decision.
- **What the hero intro moves is marked `data-intro`** (headline, portrait, rings, nav bar). CSS keeps it out of sight until every component has put its elements at their starting positions; `Motion.tsx`, the last component of the page, then sets `html.motion`.
- **If the bundles have not started after 4 seconds**, the inline script sets `html.no-motion`: the preloader goes away and everything is shown as a plain static page, which it stays even if the bundles arrive later.

### Phones and tablets

Below 1024px the page keeps its look but hands the motion to the browser, so a slow phone is not asked to run script on every frame. The table above describes the desktop version; this is what changes:

- **No preloader and no scripted hero intro.** The hero is readable at the first paint and eases in with CSS (`[data-hero-in]`). The headline and the paragraph under it do not animate at all, because one of them is the largest paint.
- **Entrances are CSS.** One `IntersectionObserver` in `Motion.tsx` adds `.is-in` to `[data-reveal]` and `[data-rise]` elements as they arrive, and the `rise` animation in `globals.css` does the rest. `[data-rise]` marks what has its own choreography on desktop (split headlines, project panels, skill cards, roles, stats).
- **Scroll-linked pieces use CSS scroll timelines** where the browser supports them: the nav progress bar, the experience rail and the giant footer words. GSAP drives them otherwise.
- **Loops pause off screen.** The availability dot, the portrait rings, the scroll cue and the marquee are CSS animations, and `lib/offscreen.ts` pauses them once their section is scrolled away.
- **Nothing expensive to paint.** No blur filters or backdrop blur, and project images are not separate layers outside the desktop row.
- **The portrait is not downloaded below 640px**, where it is hidden.

When changing an animation, check both versions: a tween added inside a `MOTION` block runs on phones too.

## Languages

The site is two static pages with the same components and different text:

| URL | Language | Root layout |
| --- | --- | --- |
| `/` | Arabic, right-to-left (the default) | `app/(ar)/layout.tsx` |
| `/en` | English, left-to-right | `app/(en)/layout.tsx` |

Arabic used to live at `/ar`. `public/ar.html` sends old links to the root.

- Each language has its own root layout, so `<html lang dir>`, the title, the description and the `hreflang` links are correct in the exported HTML. The switch in the nav is a plain link between the two pages.
- Every visible text is a `{ en, ar }` pair. Components read the page language with `useLocale()` and pick a side with `t()`: `t(profile.role)`.
- Mirroring uses the `ar:` Tailwind variant (defined in `tailwind.config.js`), for example `pl-8 ar:pl-0 ar:pr-8`. Tailwind's own `rtl:` variant is avoided because it depends on `:where()`, which the older browsers in the browserslist do not support.
- Arabic letters join up, so Arabic headlines animate word by word instead of letter by letter, and letter-spacing is reset on the Arabic page.
- The marquee and the horizontal project track keep their left-to-right travel in both languages; only the text inside them follows the page direction.
- Emails, phone numbers and counters carry `dir="ltr"` so they never reorder inside Arabic text.

## Structure

```
app/
  (ar)/            root layout, page and error boundary for /
  (en)/            root layout and error boundary; en/page.tsx is /en
  globals.css      tokens, utilities, initial states gated on html.js, Arabic rules
components/
  Document.tsx     <html>, boot script, JSON-LD, Preloader, SmoothScroll, Cursor
  Home.tsx         sticky hero + content sheet
  Preloader.tsx    intro timeline (desktop, motion allowed, first visit in the tab)
  Nav.tsx  Hero.tsx  Statement.tsx  Marquee.tsx
  Projects.tsx     pinned horizontal scroll
  Experience.tsx  Skills.tsx  Contact.tsx
  Motion.tsx       page-wide primitives: [data-split], [data-reveal], [data-rise], [data-magnetic]
  SmoothScroll.tsx Lenis integration
  Cursor.tsx       custom cursor (fine pointers only)
  Accent.tsx       headline with its middle part in the accent colour
lib/
  data.ts          content: profile, stats, projects, experience, skills (both languages)
  ui.ts            interface copy: nav, headings, buttons, page description (both languages)
  locale.ts        Locale and Text types, direction and path of each language
  i18n.tsx         LocaleProvider and the useLocale() hook
  seo.ts           metadata, hreflang and JSON-LD per language
  fonts.ts  fonts-ar.ts   font stacks for the English and the Arabic page
  gsap.ts          plugin registration, defaults, media-query constants
  intro.ts         preloader → hero handoff, and what counts as a phone or tablet
  offscreen.ts     pauses looping animations while their section is off screen
  lenis.ts         shared Lenis instance
cv/
  cv-ar.html       source of the Arabic CV
  build.py         prints it to public/Mohamed_Ashraf_Sultan_CV_AR.pdf
public/
  projects/*.webp  project screenshots (1200×750)
  profile.webp     portrait used by the page (1000px, made from profile.jpeg)
  profile.jpeg     original portrait, kept as the source
  favicon.svg
  Mohamed_Ashraf_Sultan_CV.pdf  Mohamed_Ashraf_Sultan_CV_AR.pdf
```

## Editing content

Facts about you and your work are in `lib/data.ts`; headings, buttons and other interface copy are in `lib/ui.ts`. Each text is written once per language:

```ts
kicker: { en: 'Clinic booking and management', ar: 'حجز وإدارة العيادات' },
```

TypeScript reports any text that is missing a language. Product and technology names stay in Latin script in both languages; brands with an Arabic name of their own (سلة، تابي) use it on the Arabic page.

The facts follow the CV. When the CV changes, update three places together: `public/Mohamed_Ashraf_Sultan_CV.pdf` (the English CV, copied in as a finished PDF), `cv/cv-ar.html` (its Arabic version, see below) and `lib/data.ts`.

To add a project, append an entry to `projects` and drop a 1200×750 WebP screenshot in `public/projects/`. Keep the description to two sentences: what the product does, then what you did on it. Leave `url` out when there is no public page to open, and the screenshot is shown without a link. Only list a project whose live page still matches what the description says it is built with.

## Arabic CV

Each page offers the CV in its own language. The Arabic one is written in `cv/cv-ar.html` and printed to PDF with headless Chromium:

```bash
python3 cv/build.py    # needs Chromium or Chrome, pypdf and network access for the fonts
```

The script stops if a font failed to download or if the CV no longer fits on one page. The CV uses no vowel marks and no optional ligatures: both come out scrambled when text is copied from the PDF, which is how recruiting software reads it. It also avoids the word «أكثر», which `pdftotext` reads as two words.

## Develop / build

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out: index.html (Arabic) and en.html (English)
```

The build downloads the fonts from Google Fonts, so it needs network access.

Deploy `out/` to any static host (GitHub Pages, Netlify, Vercel, S3). Update `profile.siteUrl` in `lib/data.ts` to the final domain so Open Graph URLs resolve.

## Accessibility

Animations are skipped for `prefers-reduced-motion` (on desktop the projects then show as a plain two-column grid instead of the pinned horizontal scroll); initial hidden states are gated on an `html.js` class so content is visible even without JavaScript; the custom cursor only activates on fine-pointer devices; all interactive elements are real links/buttons.
