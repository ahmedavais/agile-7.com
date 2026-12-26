# Site plan

The first public version of agile-7.com. Purpose and audience live in [AGENTS.md](../AGENTS.md).

## Pages

- Home: a headline on what Ahmed writes and makes, the same sentence as his social bio without its closing "Practitioner.", the machines → teams → teams + AI journey in the diagram below it, latest work and writing, and the ask.
- About (`/about`): the systems story in prose. Links to LinkedIn for the chronology and a quiet link to ahmedavais.com.
- Writing (`/writing`, posts at `/writing/<slug>`): the 2020 posts and new ones. agile-7.com stays the canonical home for writing.
- About lists a short selection of talks most relevant to engineering leaders and links to the full list at `/talks`. The Let's talk page (`/contact`) was retired in October 2026 and redirects to About; nobody used it.

- Work (`/work`, case studies at `/work/<slug>`): stories from engagements, with the setbacks left in. Clients stay unnamed.

Every page ends with the same ask: compare notes on LinkedIn.

## Design direction

A systems notebook with warmth, in Ahmed's brand system: `brand/DESIGN.md` in the private dynamicalchange repo has the rules.

- Warm off-white background, with a dark mode that follows the system setting.
- Serif (Newsreader) for headings and text, sans-serif (Inter) for navigation, dates, labels and diagrams.
- The seven-leaf mark from the Agile 7 logo, small and quiet, in three places only: the header beside "agile-7", the favicon and the share card.
- One teal accent from the Agile 7 logo (PANTONE 3255 C, `#43C1BB`). Text, links and the ask use a deeper teal (`#277773`) in light mode so they pass WCAG AA on both backgrounds; the full brand teal is for the mark, and for everything in dark mode.
- Diagrams are the signature. They're built from HTML boxes and arrows on a panel, with the one thing to look at filled in teal, so they stack on a phone and screen readers can follow them. No ASCII in `<pre>`, no images.

## Steps

- [x] Choose a design direction
- [x] Shared shell: navigation, footer, the "compare notes" ask
- [x] Writing list and post pages
- [x] Move the four 2020 posts over
- [x] Redirect their old WordPress URLs to `/writing/<slug>`
- [x] About page
- [x] New post: the review bottleneck
- [x] Home page
- [x] Launch: replace the placeholder

## After launch

- [x] Link-preview card for LinkedIn and Slack
- [x] Work section with its first case study
- [x] Second case study, from a different industry
- [x] Third case study: AI-era evidence from a federal engagement
- [x] Post: Every bug teaches the system
- [x] A current headshot for About
- [x] The year of the Dalian workshops, for the talks list
- [x] Confirm the title of the 2017 Agile Indy talk
- [x] Refresh the "What shape is your team in?" screenshots once the tool says "Groupthink"
- [x] Gather the rest of Ahmed's talks
- [ ] Watch the guest recordings again on YouTube and add the keepers to Talks and sessions with their links (candidates in private notes)
- [ ] Link the Powerful Team-Based Coaching deck from Ahmed's own SlideShare upload once SlideShare uploads are back (down since 2026-10-02); the only copy online now is someone else's upload
- [ ] Decide a Plan B for talk decks by 2026-11-30 if SlideShare uploads are still down: the leading option is hosting the PDFs on agile-7.com and linking them from `/talks`, as long as each fits Cloudflare's per-file limit for static assets. Ahmed's Claude scheduled task for the SlideShare Plan B gathers the facts on 2026-11-24
- [ ] Revise the older talk decks with what Ahmed knows now (his own pace; originals are listed in private notes)
- [x] Check every internal link and redirect target in the built site
- [x] Watch production after each deploy and daily
- [x] Check every page in a browser at phone and desktop widths, light and dark
- [x] Check spelling for American English
- [x] Lint TypeScript and Astro with ESLint
- [ ] Cache Playwright's browser in CI if the slower verify gets in the way
- [x] Review the production watch (done 2026-12-25; the result is under Decisions)

## Decisions

- The production watch stays as it is (reviewed 2026-12-25). Of its 200 runs from 2026-10-14 to 2026-12-25, one failed: its first, a false alarm because Substack answers bots with 403, fixed four minutes later by no longer checking Substack links. No real alarm has fired. The daily run is set for 11:41 UTC, but GitHub starts it late: its 71 runs started between 00:20 and 22:54 UTC, about 17:45 at the median. It still earns its roughly 30 seconds a day, since it's the only check on what changes without a deploy here, such as the ahmedavais.com pages the site links to or a Cloudflare dashboard rule like the one that stopped ahmedavais.com counting visits for ten days. No check is noise. A live check of the link-preview cards was considered and left out: the build sensors already check every card exists, and deploys serve the build unchanged. Runs that show as skipped are the watch standing down after a failed deploy, as designed. Substack links stay unchecked. GitHub's failure emails reach Ahmed (he confirmed on 2026-12-25).
- Every page ends with an invitation to compare notes, pointing at LinkedIn, instead of "let's talk" and a contact page (October 2026). Nobody reached out through the old ask, and comparing notes suits both readers the site now serves: leaders weighing consulting and leaders hiring. The talks moved to About. The email address came off in December 2026: nobody wrote to it, and it showed up in data-broker listings.
- The newsletter is Dynamical Change on Substack, at its custom domain dynamicalchange.com (October 2026; ahmedavais.substack.com links answer 301 there), free for now; revisit a paid tier only with evidence such as a steady rhythm and readers asking for more. Posts can appear on both Substack and agile-7.com; the copy on agile-7.com sets `canonical` to wherever the piece first appeared. If Substack ever needs a sender address, use a PO box or virtual mailbox, never a home address. Pledges stay off and the header above every post stays empty: no asks for money while it's free, and readers get straight to the piece. The email banner (1100×220) shows the mark, the name and Ahmed's byline.
- Three slots a week, still one new piece of writing: on Saturday the new piece, alternating a Dynamical Change piece on an ahmedavais.com tool (on Substack, with a copy here) and a new agile-7.com original, where a new case study counts; on Sunday the Agile 7 company page announces the original or shares a case study or older piece; on Wednesday a short vertical video walks through one tool on YouTube Shorts and TikTok. The originals keep adding proof of Ahmed's work alongside the newsletter copies, and Dynamical Change is the one name across Substack, YouTube and TikTok.
- Talk decks stay on SlideShare (https://www.slideshare.net/aavais) instead of being hosted here. SlideShare answers OK even for missing pages, so the sensors can't catch a dead deck; that's accepted. Talks from the 2023 AgileIndy sessions stay as plain text: their Sched pages were Project Brilliant listings and may not last.
- No Watch section for now. Ahmed's older video is mostly five or more years old and aimed at agile coaches; his guest recordings are proof of speaking, so the best ones join Talks and sessions as YouTube links. Revisit when there's current video worth leading with.
- Keep Cloudflare Web Analytics, which Cloudflare injects on every page because it's turned on for the domain. It's cookieless and free, and it answers whether people read the proof and where they came from. Ad and tracker blockers hide many engineers, so read it as a minimum and a trend, not a total. Revisit after a few months.
- A failed production-watch run is the alarm, emailed by GitHub. No issue tracker in the loop, so alarms don't turn into another backlog.
- Other sites' links stay unchecked, except ahmedavais.com. LinkedIn and Substack block bots (Substack answers GitHub's runners with 403, whether or not the post exists), and SlideShare answers OK even for missing pages.
- Bot Fight Mode stays off (turned off 2026-10-14). It answered 403 to GitHub Actions runners and broke automated checks against the live site. Cloudflare's security insights flag this as a Medium finding; that's accepted for a static site with no forms or logins. Revisit only if traffic or abuse grows.
