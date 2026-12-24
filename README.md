# Mohamed Ashraf Sultan · Portfolio

A one-page portfolio for a Full-Stack Developer (Laravel, React, multi-tenant SaaS). Arabic is the default language, English is at `/en`. It is a static site built with Next.js 14 (`output: 'export'`) and Tailwind CSS: every page is plain HTML made at build time.

Live at <https://sultan185.github.io/pro/>.

## What is on the page

| Section | What it shows |
| --- | --- |
| Hero | Name, role, one sentence, the current job, and four numbers |
| Work | Four featured projects with a screenshot and what I did, then the other projects as a short list |
| Experience | Jobs, newest first, three lines each |
| Skills | Five groups of skills, education and languages |
| Contact | WhatsApp, email, phone, LinkedIn, GitHub and the CV |
| Assistant (optional) | A button that opens an AI assistant which answers questions about the work. See [assistant/README.md](assistant/README.md) |

The page is built to be light on phones. Only two things run in the browser: the phone menu in the top bar and the assistant button. There is no animation library, no preloader and no scroll scripting. The reading-progress line under the bar is a CSS scroll timeline, and everything respects `prefers-reduced-motion`.

## Languages

The site is two static pages with the same components and different text:

| URL | Language | Root layout |
| --- | --- | --- |
| `/` | Arabic, right-to-left | `app/(ar)/layout.tsx` |
| `/en` | English, left-to-right | `app/(en)/layout.tsx` |

- Each language has its own root layout, so `<html lang dir>`, the title, the description and the `hreflang` links are correct in the exported HTML. The switch in the top bar is a plain link between the two pages.
- Arabic used to live at `/ar`. `public/ar.html` sends old links to the root.
- Every visible text is an `{ ar, en }` pair. A component takes `locale` and picks a side: `const t = pick(locale)`, then `t(profile.role)`.
- Mirroring uses the `ar:` and `en:` Tailwind variants defined in `tailwind.config.js`, for example `en:right-4 ar:left-4`. Tailwind's own `rtl:` variant is avoided because it depends on `:where()`, which the older phones in the browserslist drop.
- Product, company and technology names stay in Latin script in both languages. Inside Arabic text they are wrapped in `<bdi>` or carry `dir="ltr"`, so names, phone numbers and addresses never reorder.
- Arabic text is never smaller than 14px, has no letter-spacing and sits on a taller line height than English.

## Structure

```
app/
  (ar)/            root layout, page and error screen for /
  (en)/            root layout and error screen; en/page.tsx is /en
  profile.json/    writes out/profile.json, the facts the assistant answers from
  fonts/           Alexandria (Arabic and Latin files)
  globals.css      palette, the few shared classes, the three small animations
components/
  Document.tsx     <html> and the JSON-LD for search engines
  Home.tsx         the page: sections in order, plus the assistant button when it is turned on
  Nav.tsx          top bar, language switch, phone menu
  Hero.tsx  Work.tsx  Experience.tsx  Skills.tsx  Contact.tsx
  Out.tsx          the arrow on links that leave the site
  AssistantButton.tsx   the floating button; loads the panel on first use
  Assistant.tsx    the panel itself, downloaded only when someone opens it
  ErrorScreen.tsx  shown if the page fails to load
lib/
  data.ts          the facts: profile, numbers, projects, experience, skills (both languages)
  ui.ts            interface text: headings, buttons, page description (both languages)
  knowledge.ts     turns data.ts into profile.json
  locale.ts        Locale and Text types, direction and path of each language
  seo.ts           metadata, hreflang and JSON-LD per language
  fonts.ts  fonts-ar.ts   font files loaded by the English and the Arabic page
assistant/         the Cloudflare Worker behind the assistant (its own package and README)
cv/
  cv-ar.html       source of the Arabic CV
  build.py         prints it to public/Mohamed_Ashraf_Sultan_CV_AR.pdf
public/
  projects/*.webp         project screenshots (1200×750)
  projects/thumbs/*.webp  small copies (480×300) for the list of other work
  profile-640.webp  profile-160.webp   portrait, made from profile.jpeg
  Mohamed_Ashraf_Sultan_CV.pdf  Mohamed_Ashraf_Sultan_CV_AR.pdf
  ar.html          redirect for the old /ar address
```

## Editing content

The facts are in `lib/data.ts` and follow the CV. When the CV changes, change `data.ts`, the two CV files and nothing else: the page, the search-engine data and the assistant all read from it.

Interface text (headings, buttons) is in `lib/ui.ts`. Each text is written once per language, and TypeScript reports one that is missing a language:

```ts
summary: { ar: 'متجر عطور بصفحة دفع واحدة…', en: 'A perfume store with a single-page checkout…' },
```

To add a project, append an entry to `projects`, put a 1200×750 WebP screenshot in `public/projects/`, and make its small copy:

```bash
magick public/projects/name.webp -resize 480x300 -quality 74 -define webp:method=6 public/projects/thumbs/name.webp
```

Set `featured: true` and add `points` to show it among the large ones.

## Design

- **Colours** are CSS variables at the top of `app/globals.css`: paper, ink, one deep green (`--brand`) and an orange (`--signal`) used only for what is happening now. Change them there and the whole site follows.
- **Type** is Alexandria, one variable font drawn for Arabic and Latin together (SIL Open Font License). The two files are in `app/fonts/`, so a build needs no network. The English page loads the Latin file only.

## CVs

Each page links to the CV in its own language.

- **English:** `public/Mohamed_Ashraf_Sultan_CV.pdf`. Replace the file to update it.
- **Arabic:** written in `cv/cv-ar.html` and printed to PDF with headless Chromium:

  ```bash
  python3 cv/build.py    # needs Chromium or Chrome, pypdf, and network access for the CV's fonts
  ```

  The script stops if a font failed to download or if the CV no longer fits on one page. The CV uses no vowel marks and no optional ligatures: both come out scrambled when text is copied from the PDF, which is how recruiting software reads it.

## Develop and build

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out: index.html (Arabic), en.html (English), profile.json
```

The scripts call Next.js as `node node_modules/next/dist/bin/next` on purpose: the usual `next build` fails when the folder's path contains a colon.

## Deploy

`out/` works on any static host.

- **GitHub Pages:** `.github/workflows/pages.yml` builds and publishes on every push to `main`. It sets `NEXT_PUBLIC_BASE_PATH` to `/<repository name>` and `NEXT_PUBLIC_SITE_URL` to the GitHub Pages domain.
- **Cloudflare:** the root `wrangler.jsonc` serves `out/` as static assets.

| Build variable | Meaning |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | The folder the site is served from (`/pro` on GitHub Pages, empty at a domain root) |
| `NEXT_PUBLIC_SITE_URL` | The domain, used for absolute links in the page's metadata |
| `NEXT_PUBLIC_ASSISTANT_URL` | Address of the assistant's worker. Left unset, the site has no assistant button |

## Accessibility

Every interactive element is a real link or button with a visible keyboard focus. The page works without JavaScript, apart from the phone menu and the assistant. Motion is limited to three small effects, all switched off under `prefers-reduced-motion`. Touch targets are at least 44px.
