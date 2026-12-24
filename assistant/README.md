# Portfolio assistant

The "ask about my work" button on the portfolio. A visitor opens it, asks a question in Arabic or English, and gets a short answer about Mohamed's work. It knows which part of the page the visitor is looking at, so "explain this project" means the project on screen.

The site is static and cannot keep an API key secret, so the answers come from this small Cloudflare Worker. It holds the Claude API key, reads the facts from the site's own `profile.json`, and streams the reply back to the page.

Until the worker is deployed and its address is given to the site build, the site has no assistant button at all. Nothing else on the site depends on it.

## How it works

```
page                                worker (this folder)                Claude API
────                                ────────────────────                ──────────
visitor opens the panel
  └─ finds the [data-ctx] element
     under the reading line
question + page position  ───────▶  checks origin, limits, input
                                    reads <SITE_URL>/profile.json
                                    (kept for 10 minutes)
                                    asks the model  ─────────────────▶  answers
answer appears word by word  ◀────  relays the text as it arrives  ◀──
```

- **The facts** are `profile.json`, which the site build writes from `lib/data.ts` (see `lib/knowledge.ts`). Change the data, push the site, and the assistant knows within ten minutes. The worker never needs redeploying for a content change.
- **The page position** is the `data-ctx` attribute of the section, project or job on screen (`top`, `work`, `project:azz`, `job:growthstack`, …). The worker looks it up in a fixed list built from `profile.json`; anything else the browser sends is treated as "the top of the page".
- **On phones** the button adds under 1 KB to the page. The panel's code (about 8 KB) is downloaded only when someone opens it.

## Turning it on

Do these in order. Steps 2 and 4 are yours alone: the key is typed into Cloudflare's prompt and is never stored in this repository.

1. **Publish the site first**, so that `https://sultan185.github.io/pro/profile.json` exists. The worker reads it.
2. **Create a Claude API key** at <https://platform.claude.com> and **set a monthly spend limit** in the console's limits settings (see [What it costs](#what-it-costs)).
3. **Deploy the worker:**

   ```bash
   cd assistant
   npm install
   npm run login     # opens Cloudflare in the browser
   npm run deploy    # prints the worker's address: https://portfolio-assistant.<your-subdomain>.workers.dev
   ```

4. **Give it the key.** It asks you to paste the key and stores it encrypted at Cloudflare:

   ```bash
   npm run key
   ```

5. **Tell the site where the worker is.** On GitHub: repository → Settings → Secrets and variables → Actions → Variables → new variable `ASSISTANT_URL` with the address from step 3. Then run the "Deploy to GitHub Pages" workflow again (Actions → the workflow → Run workflow), or push any commit.

The copy of the site on Cloudflare (`mohamed-sultan.…workers.dev`) is built separately. For the button to appear there too, add a build variable named `NEXT_PUBLIC_ASSISTANT_URL` with the same address in that Worker's build settings.

To turn the assistant off, delete the `ASSISTANT_URL` variable and deploy the site again. To stop it immediately, delete the key in the Claude console.

## Settings

All of them are in `wrangler.jsonc`. Run `npm run deploy` after changing one.

| Setting | What it does |
| --- | --- |
| `SITE_URL` | Where the portfolio is served. The worker reads `<SITE_URL>/profile.json`. |
| `ALLOWED_ORIGINS` | Sites whose pages may call the worker, comma-separated, scheme and host only. Add a custom domain here when you get one. |
| `MODEL` | The Claude model that answers. |
| `PER_VISITOR` | Questions per minute from one visitor. |
| `EVERYONE` | Questions per minute from all visitors together. |

Limits written into `worker.js`: 500 characters per question (the input field has the same limit), the last 12 messages of a conversation, and 2,000 tokens per answer.

## What it costs

Cloudflare: nothing at this size. The free Workers plan covers 100,000 requests a day.

Claude API: you pay per question. These figures are estimates worked out from the published prices and the size of the prompt (about 2,500 tokens of profile plus a short answer). They have not been measured on real traffic; `npm run logs` shows the real token counts of each answer.

| `MODEL` | Price per million tokens (input / output) | One question | 1,000 questions |
| --- | --- | --- | --- |
| `claude-opus-5-5` (set now) | $4 / $20 | about 2 cents | about $20 |
| `claude-haiku-5-5` | $0.10 / $0.50 | about 0.05 cents | about $0.50 |

Opus gives the more careful answers. Haiku is about 40 times cheaper and is enough for short questions answered from one page of facts. Switching is one line in `wrangler.jsonc`.

With Opus, if a safety filter wrongly declines a harmless question, the API retries it on another model (`fallbacks: 'default'` in `worker.js`). Haiku has no such retry.

**Set a spend limit.** The address of the worker is public: anyone can read it in the page source. The per-minute limits stop one visitor from hammering it, but they are approximate and counted per Cloudflare location, so they are not a budget. The monthly spend limit in the Claude console is the real ceiling. When it is reached the assistant stops answering and the panel shows an error; the rest of the site is unaffected.

## What it will and won't do

- It answers only from `profile.json`. For anything not written there (salary, rates, private details) it says so and points to WhatsApp or email.
- It refuses unrelated requests (general coding help, writing, translation).
- It is a language model: it can still phrase something badly or get a detail wrong. The panel says so above the first question.
- What visitors ask is not stored or logged. The worker logs token counts and errors only. Questions are sent to the Claude API to be answered; Anthropic's data retention terms apply there.
- The conversation lives in the page and is gone when the visitor reloads.

## Working on it

```bash
npm test        # checks the worker against a stand-in for the Claude API: no key or network needed
npm run dev     # the worker on http://127.0.0.1:8787
npm run logs    # live logs of the deployed worker
```

For `npm run dev`, create a file named `.dev.vars` here (git ignores it) with a key and the local addresses:

```
ANTHROPIC_API_KEY=your-key
SITE_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000
```

and start the site with the worker's address: `NEXT_PUBLIC_ASSISTANT_URL=http://127.0.0.1:8787 npm run dev` in the repository root.

The scripts call Wrangler as `node node_modules/wrangler/bin/wrangler.js` on purpose: `npx wrangler` fails when the folder's path contains a colon.

The config must stay named `wrangler.jsonc`. The repository root has its own `wrangler.jsonc` for the site, and Wrangler would pick that one up before a `wrangler.toml` in this folder.

### What the page and the worker say to each other

The page sends `POST` with a JSON body (as plain text, so the browser skips the preflight request):

```json
{ "locale": "ar", "context": "project:azz", "messages": [{ "role": "user", "content": "…" }] }
```

A good answer is a `text/event-stream`: one `data:` line per piece of text (a JSON string), then `event: end` with `ok`, `refusal` or `error`.

A failure before the first word is JSON with an HTTP status:

| Status | `error` | Meaning |
| --- | --- | --- |
| 400 | `request` | The body is not a usable conversation |
| 403 | `origin` | The page is not in `ALLOWED_ORIGINS` |
| 405 | `method` | Not a `POST` |
| 429 | `limit` | Too many questions, or the Claude API's own rate limit |
| 502, 503 | `unavailable` | Key missing or rejected, site unreachable, or the API failed |
