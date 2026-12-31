# agile-7.com

Ahmed Avais's site for Agile 7. It used to be a WordPress blog and services site; this is the rebuild.
The site has Home, Work, About and Writing; `docs/plan.md` tracks what's left.

## Purpose

agile-7.com shows engineering leaders what Ahmed has done and can do: build healthy teams, make change stick and lead well in complex systems. People who hear about him can see the proof, whether they're weighing a consulting engagement, a talk, 1:1 leadership development or hiring him into a leadership role. The site doesn't announce a job search.

- Proof over pitch. Work has always come through people who knew Ahmed, so the site backs up a name someone already heard. Show real work and outcomes; avoid service menus and modest labels like "facilitator".
- Engineering leaders come first. Agile coaches and change-minded people are welcome readers but not the target.
- One ask on every page: compare notes. It's an invitation between peers, not a sales pitch, and it points at LinkedIn, where conversations actually start. There's no email address, contact page or services menu: nobody used them, and a published address fed scrapers and data brokers (removed 2026-12-24).
- AI is the current chapter, not the brand. The brand is systems and complexity; AI shows up as current proof (the newest writing, About's "Teams and AI"), never in taglines on its own.
- Topics: team health, change management, AI-era teamwork, executive development, agile games, XP and TDD. Scrum Master work is out of scope.
- Never name Ahmed's current or past employers, to the best of our ability. Describe the work generically ("teams I work with", "teams in finance"), and leave out the details that would pin current work to one workplace, such as his job title, "we're a remote company" or a named method his teams use (FaST, for example). Describing how his teams work, such as how they estimate, is fine; Ahmed decided this for "Chance of done". Saying he leads teams ("my teams") is fine; an employer is not a hook for consulting. A link to his own writing on a former employer's site is fine; the link text names the piece, not the company.
- ahmedavais.com gets a quiet link, not a feature.
- The 2020 blog posts stay, with their old WordPress URLs redirected. Everything else from the old site is raw material, not something to preserve.

## What belongs here

This file holds what the code can't say: what Ahmed decided, why, and the traps. What a file, command or check does is
in the file itself, and the tests are named for what they check (`src/lib/*.test.ts`, `sensors/`). Add a line here for
a decision or a trap, not for a description of the code.

## Stack and neighbors

- Astro, fully static output (`dist/`), hosted as Cloudflare Worker static assets (`wrangler.jsonc`). No server code.
- Registrar, DNS, mail and the zone settings shared with ahmedavais.com: `domains.md` in the private dev-scripts repo (`~/Documents/Development/dev-scripts`).
- Private notes (covers, headshot, old site copy, proof points, talk decks, videos): the private agile-7-private repo (`~/Documents/Development/agile-7-private`), linked into the main checkout as the gitignored `private` symlink. A worktree has no `private`, so read them at that path. Disaster recovery for this site: `disaster-recovery.md` in dev-scripts.
- Same setup as ahmedavais.com. Follow its patterns unless there's a reason not to.
- ahmedavais.com (`../ahmedavais.com`) has its own repo and its own session. Read it for patterns, but never change it from here; hand anything found there to Ahmed as a note to paste into that session.
- ahmedavais.com links to `/writing` from its header and to `/writing/what-shape-is-your-team-in` from its team-shape page, and its production watch (`OWNED_PLACES` in its `sensors/live/production.test.ts`) fails if either stops answering 200 after redirects. Keep both URLs; if one ever has to move, add a 301 in `public/_redirects` and hand Ahmed a note for that session.
- Analytics: Cloudflare Web Analytics, switched on in the Cloudflare dashboard, which injects its own small script at the edge. Nothing in this repo adds it, and no other trackers belong on the site.
- Fonts are self-hosted: `tokens.css` loads the files in `src/assets/fonts/`, and `Base.astro` preloads the two every page needs first. Don't load fonts from third-party servers.

## Checks

- `npm run verify` runs every check. Run it before calling any change done; CI runs the same, and main requires `site / verify`. `npm run check:fast` is the quick one while working.
- What each check covers is in its own file: the scripts in `package.json`, `eslint.config.js`, `cspell.json`, `knip.json`, `sensors/` for the built site, `sensors/browser/` for every page in a browser, `sensors/live/` for production, and `.github/workflows/`. The shared jobs (review, risk tier, body check, duplication, the Renovate policy with its guards and alarms, the production watch) come from [karkhana](https://github.com/ahmedavais/karkhana), and its README describes them.
- A fresh worktree needs `npm ci` before any check or hook works.
- `npm run dev` serves http://localhost:4321. Agents: `npx astro dev --background`, stop with `npx astro dev stop`.
- `npm run sense` reads `dist/`, so run it after `npm run build`.
- `npm run sense:browser` uses your Chrome locally; CI installs Chromium. Under Claude Code, its preview server runs with `CLAUDECODE` cleared (`playwright.config.ts`), because Astro otherwise backgrounds itself and Playwright thinks the server died.
- Lint only, no formatter. The structural lint limits come from karkhana's `karkhana/eslint-limits`, pinned in the lock file; `npm install --save-dev github:ahmedavais/karkhana` takes a newer one. A function over 30 lines is a warning on purpose, so CI stays green while Habit Hooks coaches it when touched.
- `.github/workflows/ci.yml`: the `failed-update-alarm` job's `needs` lists every other pull request job, so add a new job there too.
- A failed Watch production run is the alarm (GitHub emails it); there's no issue tracker in the loop.
- The Web Analytics check in `npm run watch-production` catches the beacon or its endpoint going away. It exists because on ahmedavais.com, from 2026-10-29 to 2026-11-08, a Configuration Rule covered `/cdn-cgi/rum`, reports got 404 and no visit was counted for ten days. It asks for the home page as a browser asks (`Accept: text/html`), since Cloudflare injects the beacon only into HTML requests, and it sends its report with the site as its `Origin`. Only 204 passes: without an `Origin`, or with a bare `{}`, the endpoint answers 404 even when reporting works, and an event type it doesn't know gets 200. It can't tell whether Cloudflare stores and shows the visit, or whether the beacon script loads and runs in a real browser (a Content Security Policy or a broken script would stop it). Each run likely shows up as one page view of `/watch-production`, a path no page has, so it can be filtered out of the dashboard.

## Review and merging

- The adversarial review takes this repo's conventions from this file, so keep them current here. `REVIEW.md` tells the review what failure looks like here, what Ahmed already decided and how many nits to post; update it when a finding comes back a second time.
- A pull request body needs Testing, Risk and How to revert sections, and every review thread must be resolved before merging, so a finding blocks the merge until it is fixed or resolved with a reason.
- This project's own high-risk paths are in `.github/risk-paths`; a high-risk pull request gets an Opus review and a security pass.
- The review runs on a pull request that isn't a draft, when it opens or becomes ready for review, and when the `review-requested` label is added. Renovate's pull requests are also reviewed on every push and when reopened, because they merge themselves; don't add the label there, since it cancels the push's review and the cancelled run blocks the merge. On any other pull request a later push isn't reviewed: after pushing more than a trivial fix, or any change to a high-risk path, remove the label if it's there and add it again, and wait for that review before merging. Never merge one until a whole review job has finished and passed. Green checks don't show that: a commit pushed during a review, or after a failed one, shows the review as skipped. A running review covers only the commit it started on, so the rule above still decides whether to ask again. After a failed one, always ask again.
- Dependency updates follow karkhana's Renovate policy (`renovate.json`): patch and minor updates and the lock file refresh arrive on Mondays and merge themselves once every check passes and no review finding is open. Any major arrives the same day and stays open, assigned to Ahmed.

## Content

- `src/content/writing/<slug>.md` (or `.mdx` when a post uses a component such as `FlowDiagram`): one per post, served at `/writing/<slug>`. Frontmatter schema in `src/content.config.ts`. A post that first appeared elsewhere (such as the Dynamical Change newsletter on Substack, at dynamicalchange.com) sets `canonical` to that URL, using the custom domain, as Substack's own canonical links do; otherwise the page is its own canonical. The 2020 posts keep their WordPress slugs. `public/_redirects` holds the 301s from old WordPress URLs to their new home; Cloudflare applies it before serving assets.
- `src/content/talks.json`: every talk, workshop and panel, with its venue, year (as `date`) and slides when they exist. `featured: true` marks the few most relevant to engineering leaders, which About shows; `/talks` lists them all as the full portfolio. `TalkList` renders either list. Sociocracy talks stay off the list: Ahmed keeps them in his own records and doesn't highlight sociocracy publicly anymore (decided 2026-11-02). Fitch Ratings appears as a venue on purpose: Ahmed ran a free bootcamp there, it was never an employer or client, and he decided it stays.
- `src/content/work/<slug>.mdx`: one case study per engagement, served at `/work/<slug>`. Proof, not opinion: a real situation, the setback, what changed, what happened. Clients stay unnamed and described broadly enough that no single one is identifiable.
- Pages only render. Logic lives in `src/lib/`, with its `*.test.ts` next to it (vitest).
- Use the components in `src/components/` for diagrams and charts instead of ASCII or images: `FlowDiagram`, `BarChart`, `TrendChart` and `Spectrum`. `TrendChart` labels only each panel's first and last value, so the middle rounds show as the line's shape; screen readers get a visually hidden table with every round's value instead. Two pictures in Backcasting to 2035 have a layout `FlowDiagram` can't draw, so each has a component of its own: `BackcastingWall`, where three futures fan out from today, and `BackcastingChain`, whose eight steps climb from today to 2035 (one desktop row would give each about 50px). They draw a real wall, so the sticky notes and tape keep their own colors, set in `global.css`, in light and dark.
- `src/assets/`: images that Astro optimizes at build time, such as Ahmed's headshot on About. Use `<Image>` from `astro:assets` for them.
- `public/favicon.svg` is the seven-leaf Agile 7 mark in brand teal, extracted as vector paths from the designer's Illustrator file. The full AGILE7 wordmark is deliberately not used on the site.
- `src/assets/brand/` and `src/assets/icons/` are copies from the brand system. Use the Lucide icons in `src/assets/icons/` instead of arrows typed as text.
- `src/styles/tokens.css`: the colors, fonts, sizes and spacing, copied unchanged from `brand/tokens/tokens.css` in the dynamicalchange repo (`~/Documents/Development/dynamicalchange`), where `brand/DESIGN.md` has the rules. Change a value there and copy the file again; never edit it here.
- `design/linkedin/`: the Agile 7 LinkedIn company page's logo (400×400) and cover (1128×191), each an HTML source with its rendered PNG. They aren't served by the site; upload the PNGs to LinkedIn by hand. After editing one, re-render it with Chrome headless, using the source's size, and `--force-device-scale-factor=2` for the cover: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=5000 --window-size=400,400 --screenshot="$PWD/design/linkedin/logo.png" "file://$PWD/design/linkedin/logo.html"`. On phones LinkedIn shows only about 25–70% of the cover's width clear of the logo, so keep text inside that band.

## Link-preview cards

`src/pages/share/[...page].png.ts` builds the 1200×630 cards (`og:image`) at build time, and `src/lib/share-card.ts` draws them, following the brand's `share-image.html` template.

- The page asks for its card with `?v=` and a short hash of the drawn card: LinkedIn keeps a card it has fetched under its URL, even when Post Inspector re-reads the page, so a redrawn card needs a new URL to show up (found 2026-12-25).
- A title is set one size smaller past 60 characters, and about 85 characters fit.
- A post whose frontmatter names its `picture` (`src`, the path to its JPEG illustration relative to the post, and `alt`, the same description as the picture in the post) gets that picture on its card in place of the strokes. The whole picture sits at the bottom right with the title in a narrower column on the left. Laying the title over the picture or cropping it was tried and dropped: either covers people or cuts off what the picture means.
- A case study's card shows its `proof`, one real outcome from the study in Ahmed's words, under the title, instead of a picture: an invented scene beside proof weakens it (Ahmed, 2026-12-31). The proof is at most 80 characters, so it stays within two lines, and a case-study title at most 40, so it stays within two lines one size down; together they clear the strokes (checked on a render, 2026-12-31).
- Satori (layout to SVG) can't read the site's `.woff2` files, so the fonts come from the `@fontsource` packages. It sizes boxes without their padding unless told `boxSizing: 'border-box'`, and it ignores `margin: auto`; push things apart with `flexGrow`.
- Satori draws the text as paths, so resvg (SVG to PNG) is told not to load the machine's fonts: scanning them cost about 300ms a card, more on a cold CI runner, and could only make a card differ between machines.

## Brand

Follow the design rules in `~/brand/DESIGN.md`. `~/brand` is a link on Ahmed's Mac to `brand/` in the dynamicalchange repo, so code here never reads from it. Colors, fonts and sizes come from `src/styles/tokens.css`, this repo's copy (see Content), with one exception: a drawing of a real thing keeps that thing's colors, like the sticky notes in Backcasting to 2035.

## Writing

What agents write and what Ahmed writes is one rule for all his sites: "What agents write and what Ahmed writes" in `docs/brand.md` in the dynamicalchange repo (`~/Documents/Development/dynamicalchange`), which the `dynamical-change-brand` skill points to.

## Conventions

- Ahmed's by-hand steps (Substack and platform settings, his own writing, posting and scheduling) live in one list for all his repos: `docs/manual-steps.md` in the private dynamicalchange repo (`~/Documents/Development/dynamicalchange`). Add them there and tick them off there when he says they're done, not in this repo or only in a reply. Check the list before adding a step.
- The name: "Agile 7" in prose, page titles and anywhere it's read as a name (the company is Agile 7, Inc). "agile-7" only as the header wordmark and in the domain. Never "Agile-7".
- Write in American English: organization, center, recognize, practiced, judgment. The audience is American. `npm run spell` (cspell, en-US, `cspell.json`) fails on British spellings and unknown words; add real names and terms to `words`, and British forms the en-US dictionary still accepts to `flagWords`.
- Pages work at 375px wide and respect `prefers-color-scheme`.
- Never commit secrets. Cloudflare credentials live only in GitHub Actions secrets.
- After a visual change, check it in the browser at desktop and mobile widths; `npm run sense:browser` checks every page for sideways scroll, console errors and accessibility problems, not for how it looks.
