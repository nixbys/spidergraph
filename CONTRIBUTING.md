# Contributing to Spidergraph

Spidergraph is a personal project with one maintainer. Issues and pull requests are
welcome; reading this first saves a round trip.

## Scope

Spidergraph helps a person audit and reduce their own exposure. It does two things the
guides it draws on (Privacy Guides, The New Oil, Techlore, EFF's Surveillance Self-Defense and
IntelTechniques) don't:

1. It combines them into one tiered, domain-by-domain program.
2. It turns "have I done this?" into a scored, visualized audit instead of a checklist.

A feature that serves neither is probably out of scope. Some limits are firm:

- No backend, accounts, analytics or tracking scripts.
- Nothing that looks up, aggregates or fetches personal data about other people, or about
  the user from a third party. No breach-lookup proxy, no scraping broker sites. Where an
  outside check helps (Have I Been Pwned, a broker's opt-out page), a tool links to it and
  the user checks for themselves.

If you're unsure whether an idea fits, open an issue before writing code.

## Write or link?

The site says **what to do and why**; sources say **how**.

**Write it on the site when it is:**

- a decision: which option, at which tier, in what order, and why
- needed during an incident: runbook steps and the Incident Response Card have to work
  without clicking away, including on paper
- slow to change: principles like 3-2-1 backups or "plan for safety before removing a
  tracker"
- a point where sources disagree: the site lays out the options and the trade-off
- short enough for a table row or a runbook step

**Link to a source when it is:**

- step-by-step settings for an app or OS (they change with every release)
- volatile: prices, feature lists, decryptor or broker lists, country-specific law
- better maintained elsewhere (Privacy Guides, EFF Surveillance Self-Defense, CISA)
- a lookup or check: per Scope, the site links to it and the reader checks for themselves

**Tiebreaker:** every fact written on the site has to be re-verified on the quarterly
check. If it will be wrong in six months, link it. If a reader would be stuck without it
when a link breaks mid-incident, write it.

For example, Domain 3 says what each tier aims for and links Privacy Guides' per-platform
guides for the settings.

## Citations and sources.json

Every URL cited in `src/content/*.md` has an entry in `src/content/sources.json` (a test
checks this):

- `claim`: where it's cited and what it supports.
- `verified`: the date a person last checked that the page still says what the site
  claims. CI warns when it's over 120 days old.
- `changed` (optional): when the source itself last changed, if you know. If that's over
  a year ago, confirm the source is still maintained or replace it.
- `fingerprint`: set by the script. Use `false` for a page whose text changes on every
  load; it then gets a link check only.

To add a citation, add the entry, then run `node scripts/check-sources.mjs --update` to
store its fingerprint. The monthly "Source check" workflow runs lychee and the
fingerprint check, and opens one issue listing what changed. After reviewing it, update
the site if the advice changed, renew `verified`, and run `--update` again.

**Quarterly review:** compare the top picks with what changed at Privacy Guides since the
last review ([releases](https://github.com/privacyguides/privacyguides.org/releases)), work
through any open "Source check" issue, and renew `verified` for every citation you
re-checked.

## Stack

Astro with static output, no SSR adapter. Astro is there to share the layout and nav
across pages, nothing more. Pages and components use plain HTML, CSS and JavaScript; a PR
that adds a UI framework, a state library or client-side routing will be declined. Bug
fixes, accessibility work, content corrections and extensions of an existing tool are all
in scope.

`marked` compiles the Playbook, Runbooks, Glossary and Report from `src/content/*.md` at build time, so no
markdown is parsed in the browser.

## Local setup

```bash
npm install
npm run dev        # dev server at http://localhost:4321/spidergraph/
```

Before opening a PR:

```bash
npm run build
npm run typecheck
npm run lint
npm test
npm run format:check
```

CI runs the same commands.

## Conventions

- **One change per PR.** A content fix and a feature go in separate PRs.
- **Each page's CSS and script are plain files** in `public/pages/<page>.css` and
  `public/pages/<page>.js`, loaded by the page in `src/pages/`. Layout every tool page
  shares (header text, sidebar cards, score, history list) is in
  `public/shared/tool-page.css`, loaded first; a page's own file keeps only what differs. Keep them there: the CSP
  allows no inline scripts, and Astro's scoped `<style>` wouldn't match the rows the tools
  build with JavaScript.
- **Colors come from `public/shared/tokens.css`.** Use `var(--teal)` and friends, also in
  SVG that JavaScript draws, never a literal hex value. Teal means good, amber partial,
  red a gap, blue informational. Each page passes its accent to `<BaseLayout accent="…">`.
- **Write for newcomers and experts at once.** Say what a term means the first time it
  matters on a page, keep the precise term rather than replacing it, and add new terms
  to `src/content/glossary.md`. Recommendations follow the cited sources (Privacy
  Guides, The New Oil, EFF's Surveillance Self-Defense), not anyone's personal setup.
- **Comments explain why.** A comment that restates the next line in English can go.
- **Notable changes go in `CHANGELOG.md`.**

## Changing a recommendation

Prices and tiers go stale. When you change one:

1. Check the vendor's own current pricing page.
2. Edit the markdown in `src/content/`, not the rendered page.
3. A tier change goes in two places that don't know about each other: the domain table in
   `src/content/personal-security-playbook.md` and the slot in the `DATA` array in
   `public/pages/privacy-stack-builder.js`.
4. Don't overwrite a changed figure silently. In `DATA`, set the slot's
   `verified:"YYYY-MM-DD"` and add a line to its `legacyNotes` with the old value and why
   it changed (`IDN-01` has an example). In markdown, put
   `<span class="verified-tag">✓ verified YYYY-MM-DD</span>` and
   `<span class="legacy-note"><b>Legacy:</b> …</span>` next to the cell.
5. A `verified` date means someone checked that figure on that day. Never add one without
   doing the check.

## Issues

For a stale price or dead link, name the page and row and give the correct value with a
source link; re-checking sources is what slows these fixes down. Report security problems
privately as described in [SECURITY.md](SECURITY.md).
