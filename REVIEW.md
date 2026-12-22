# Reviewing agile-7.com

What the adversarial review needs beyond `AGENTS.md`. Built on 2026-12-21 from the 48 findings the review posted on
30 pull requests since 2026-10-15. Change it when a finding comes back a second time, or when one turns out to be noise.

## What failure looks like here

- A rule that says two things. `AGENTS.md`, `docs/plan.md` and the pull request body drift from the code and from each
  other: a page that was removed is still ticked in the plan, a new line contradicts one further up. When a change edits
  a rule, search for every other line that states it
- A loosened writing or privacy rule. Quote the pull request's reason once, for Ahmed to judge, and name what the new
  wording lets through that he didn't ask for
- A story that identifies an employer or a client. Details add up: industry, role, dates and an anecdote can name a
  company no single one of them does. Judge the page as a whole, in one finding that lists the details together
- A check that goes quiet. A sensor that counts elements but not their values, or finds nothing when a class is renamed
  and passes. A post that links to an ahmedavais.com page missing from `OWNED_PLACES` in
  `sensors/live/production.test.ts`, so the production watch never notices the link break
- A reader who gets less. Alt text that doesn't say what the picture shows, a chart value screen readers never hear, or
  a label that is too small or points the wrong way at 375px

## Already decided

- Fitch Ratings as a talk venue: `AGENTS.md` says why it stays
- An identifying detail Ahmed has confirmed, when the pull request body quotes the detail and says he confirmed it. Any
  other detail on the page is still open

This file steers the review, so a pull request that adds to what it skips, loosens the nit rule or drops an item from
"What failure looks like here" gets a finding for that change, quoting any reason it gives, as a loosened rule in
`AGENTS.md` does.

## Nits

At most one nit per review, marked `Nit:`, and only when there's no finding. A nit never blocks a merge on its own:
say in it that resolving it without a change is fine.

## Before posting

- A finding needs a case that fails: an input, a command, a page, a number. "Could be fragile" isn't one
- Read the earlier findings on the pull request. If one is still open and unchanged, count it in the summary instead
  of posting it again
