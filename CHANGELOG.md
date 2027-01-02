# Changelog

All notable changes to Spidergraph are documented here. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/); this project doesn't cut tagged
releases (it's a continuously-deployed static site, not a versioned package other
consumers install), so entries are grouped by date rather than by version number.
`package.json`'s `version` field stays at `1.0.0` for that same reason; bump it only
if this ever ships as a consumable package rather than a deployed site.

Built from the real commit history; this file doesn't backfill entries for changes
that predate it (2026-08-09). Going forward, add a line here in the same PR/commit
that makes the change, not as a separate retroactive pass.

## Unreleased

### Added

- Account recovery and connected accounts (#112): recovery email and phone, testing a
  recovery code, when to use "Sign in with...", a quarterly check of connected apps, and
  a Runbook A branch for breaches that leak personal data but no password. Playbook
  section 10 adds scams that quote leaked details, locked-device requests and found USB
  drives.
- Playbook section 11 covers keyless car theft (a car keys row, and what
  ADAC's tests of more than 850 cars found), how to check that a Faraday bag
  actually blocks signals, and why public USB charging is oversold. The
  glossary adds "Relay attack".
- Authoritative sources: CISA (phishing-resistant MFA, Known Exploited Vulnerabilities,
  Secure Our World), the Passkeys Directory, the CFPB on credit freezes, Privacy Rights
  Clearinghouse's broker database and the IAPP state-law tracker, Access Now's helpline
  and Citizen Lab for high-risk readers, vendor audit pages next to vendor claims, and
  Consumer Reports' Security Planner. Each Playbook and Runbooks section shows when its
  sources were last checked, and CONTRIBUTING adds a quarterly review against Privacy
  Guides.
- Threat-profile intake in the Stack Builder: five optional questions from Playbook
  Section 0 suggest a target tier and the domains to start with (listed first and marked
  Priority), with a one-line summary, a Markdown copy to keep, a 6-month retake reminder
  and Clear answers. Answers stay in the browser and are included in backups; existing
  choices are never changed. The home page's start section opens with it.
- Citation checks: `src/content/sources.json` lists every cited URL, what it supports
  and when it was last verified. A monthly workflow checks link health (lychee) and
  flags pages whose text changed, in one issue per run; CI warns when a citation hasn't
  been checked in 120 days. CONTRIBUTING explains how to add or renew an entry.
- Playbook Domain 6: AI chat assistants, with tiers (training and memory off, lower-
  exposure services, local models), agents and prompt injection, prompt habits, and why
  chats aren't privileged. The Report and Stack Builder point to Techlore's SPA Checkup
  for judging unlisted tools, with caveats. Glossary entries for the new terms.
- Playbook Domain 4: "When sites break" says what Lockdown Mode, Resist Fingerprinting,
  Tor Browser's security levels and script blockers commonly break, and to fix one site
  before lowering any global setting.
- Runbook L: Stalkerware or Hidden Tracker, with safety planning before removal, and a
  hidden-trackers row in Domain 10. Domain 9 names voice cloning, paste-a-command pages
  (ClickFix), push bombing and link-based IP logging. Router row: turn off WPS, remote
  management and UPnP (CISA). Domain 3 and Runbook E: install only from the developer or
  the platform's store (FTC). Glossary entries for each.
- Runbook K: Ransomware. Runbook E now covers signing out of all sessions and revoking
  tokens after malware, since stolen session cookies survive a password change. Domain 6
  keeps one backup disconnected at every tier, stops counting Syncthing as a backup on
  its own, and asks for a quarterly restore test everywhere; the Stack Builder, Report
  and Field Manual match. Glossary: ransomware and infostealer.
- CONTRIBUTING: a "Write or link?" section on when content belongs on the site and when
  to link a source.
- Where you live: the site says it's written for US readers and marks US-only steps
  (credit freezes, Privacy.com, Google Voice, IdentityTheft.gov, the broker list) with
  a pointer for everyone else, including GDPR's right to erasure in the EU and UK.
- Home page and README: how Spidergraph relates to Privacy Guides, The New Oil and the
  other guides it draws on.
- Accessibility: a "Skip to content" link and a main landmark on every page, and a
  system "reduce motion" setting now turns off smooth scrolling and animation.
- Printing the Playbook, Runbooks, Glossary or Report gives dark text on white without
  the nav and menus, so a runbook can be printed and kept on paper.
- Tests for backup restore: what it writes, what it ignores, and its error messages.
- A page-not-found page with links back to the main pages, instead of GitHub's default.
- Glossary: passphrase, single sign-on, burner and VoIP numbers, sandbox, immutable OS,
  network segmentation, Tor, Faraday bag, compartmentalization, EXIF and WireGuard.
- CONTRIBUTING: the writing style for newcomers and experts, and the Glossary.
- Plain-language layer for newcomers, keeping the expert detail: a Glossary page
  (also in the nav), a "Start here" list of three first steps on the home page, and an
  "In plain terms" lead with one first step under each Playbook domain. Runbook steps
  are explained up front, and expert terms in the runbooks keep a short gloss.
- Home page cards for the Incident Response Runbooks and the Glossary.
- Playbook: a web archives subsection in OSINT & Digital Footprint, covering removal
  from the Wayback Machine and archive.today, what exclusion does and doesn't do, and
  which identity should send the request (#52).
- Playbook: Runbook I, Estate / Legacy Access, and Runbook J, Identity Theft, with their
  CSF 2.0 references (#37).
- Recommendations Report: a NIST CSF 2.0 tag beside each top-pick category and under
  each best-practice section; hovering a tag explains it in plain words, and one line
  points to the Playbook's Framework references (#41).
- Playbook: a "Framework references" section maps each domain and runbook to NIST
  Cybersecurity Framework 2.0 subcategories, with one short note on what they are. The
  mapping lives in `src/content/csf-mapping.json`, rendered at build time; a test keeps
  it in step with the playbook. The playbook's own text is unchanged (#41).
- THREAT_MODEL.md: each documented risk names its OWASP reference (Top 10:2025,
  ASVS 5.0.0, SCVS); it counts seven tools and describes the ruleset that now protects
  `main` (#41).
- Stuck Account Ledger (TOOL-07): for accounts a service won't delete, plausible
  replacement details generated in the browser (no network; phone numbers only from
  the 555-0100–0199 range reserved for fiction, no email field) and a per-account
  record of Runbook H's steps, what was overwritten with what and when, and the 30-
  and 90-day checks (#37).
- Playbook: Runbook H, Stuck Account: what to do when a service won't delete an
  account: a formal deletion request, cutting its links, overwriting what stays, and a
  record so the account stays recoverable (#37).
- Playbook: the "Jump to section" menu lists each incident runbook in its own group,
  and a link to a section or runbook (`playbook/#runbook-c-…`) now scrolls there on
  load (#37).

### Changed

- One colour per role across the site, set in the shared tokens: teal for the
  brand and the main action button on every page (it was blue, amber or red
  depending on the page), one focus ring colour, and neutral back-to-top
  buttons, doc-page headings, inline code and category chips (the Broker
  Removal Tracker's request methods, the ledger's outcome tag). Teal, amber,
  red and blue are kept for status.

- Dropdown lists open in the site's own style, matching the navigation menu,
  instead of the desktop theme's colours. Long options show in full, and the
  current choice has a check mark. The keyboard works as before, and phones keep
  their native picker.
- The badge keys on the Stack Builder and OPSEC Field Manual sit closer
  together.

- One style for each kind of control across the site: every dropdown, field
  and button now shares one size, radius and typeface, set once in the shared
  stylesheet instead of per page.
- Neutral colours: links share one style (body-text colour with an underline),
  and the home page cards and the label above each page title no longer use a
  different accent per page, so colour is kept for status.
- The Stack Builder and OPSEC Field Manual put "Jump to domain" at the top of
  the sticky sidebar, and their badge keys became a boxed list of each badge
  and its meaning.
- The home page's closing notes run the full width of the page.

- Stack Builder: each slot's code (IDN-01) sits beside its name, freeing the
  left column, and a key above the list explains GAP, BELOW, OPTIMAL, ABOVE,
  Priority and the codes. The OPSEC Field Manual gets the same kind of key for
  its Critical tag.
- Every tool's reset is now an icon button (↺) with its name shown on hover
  and keyboard focus; on the Stack Builder it sits beside the tier buttons.
- On phones, Playbook, report and runbook tables show each row as a card, with
  every value labelled by its column, instead of narrow columns that scroll
  sideways.
- Text is never smaller than 11px (some labels and tags were 9 to 10.5px), and
  pages without their own line height use 1.5 instead of the browser's 1.2.
- Playbook sections are numbered from 1, so the count matches what people say
  aloud: Threat Modeling is section 1 and the twelve control domains run from 2
  to 13. Every "Domain N" mention, link, framework mapping and source note moved
  with them. Links to the old numbers still land on the right section:
  `#3-operating-systems-endpoint` now opens section 4.
- Each Playbook section has a "Tools for this area" line linking the tools that
  check it, down to the matching part of the Stack Builder or OPSEC Field
  Manual. Before, the Playbook linked only four of the nine tools.
- The home page groups its cards under three headings: Learn what to do, Check
  and track your setup, and When something goes wrong. Your Spidergraph shows
  one line until something is saved, instead of seven "Not started yet"
  cards.
- Stack Builder threat profile: redesigned so it is clear what it does and what each
  answer changes. Questions are numbered tap targets instead of plain checkboxes, and the
  cost-of-failure choice appears only for the assets you pick (six greyed-out dropdowns
  read as broken). The result shows the suggested tier, says when it set your target,
  and links each priority domain to its rows and its Playbook section. "How the
  suggestion works" explains the rules. The jump menu now follows the reordered list,
  links on the panel are readable on the dark theme, and stored answers keep the same
  format, so existing backups restore unchanged.
- Platform and vendor neutrality: top picks name every option two or more sources list
  (Brave, Tuta, Mailbox Mail, KeePassXC, 1Password, Nitrokey), and Linux picks credit
  the sources that name them. Domain 3 gets a "Going further" table with the same three
  steps for Windows, macOS and Linux, and says why the sources favor Linux instead of
  stating it as the site's view. The Stack Builder labels match.
- Domain 2: two hardware keys at Mid (the Report already said so), turning off weaker
  2FA fallbacks, and where to keep second factors. The Stack Builder scores two keys as
  Mid and a single key as Budget; a saved single-key choice is kept.
- README and home page: how Spidergraph differs from its sources now names Techlore's
  SPA Quiz, which also scores habits, and lists what the sources still don't cover. The
  Playbook links Techlore's VPN Finder (Domain 4) and Plexus (GrapheneOS row); the
  Report lists SPA Tools with a note on referral codes. Glossary: de-Googled.
- Consistency: each Recommendations Report pick links to its Playbook row, and Part 2
  links the Incident Response Card instead of restating it. Encrypted DNS moves to the
  Playbook's Budget tier to match the Stack Builder. The Report, README, home page and
  CONTRIBUTING name the same five sources. Runbook references no longer say "in the
  Playbook", and the Field Manual description lists all six domains.
- Accuracy check against current sources (2026-11-30):
  - Passkeys added as the free, phishing-resistant sign-in option, with NIST SP 800-63B
    Rev. 4's assurance levels.
  - AnnualCreditReport.com reports are free every week, permanently (FTC), not yearly.
  - A credit freeze must be lifted within an hour of an online or phone request (FCRA,
    per the CFPB); credit locks don't carry that guarantee.
  - Runbook C: the free SIM-change and port-out lock US carriers must offer (FCC 23-95).
  - Runbook G: US card-loss limits by how fast you report (FTC).
  - iOS and Android setting names match Privacy Guides.
  - The data-broker pick gives Consumer Reports' full results and caveats.
  - Every NIST CSF 2.0 ID checked against the published core (CSWP 29).
- Location: steps that depend on your country or US state say so: VPNs, Tor and Monero
  (legal status varies), VoIP apps (availability varies), removal services (US sites
  only), and California's DROP for state residents.
- The yearly password check is a review, not a rotation: change only reused, weak or
  exposed passwords, per NIST SP 800-63B, which advises against routine changes
  (OPSEC Field Manual, Playbook Domains 1 and 12, Report).
- Linux picks follow Privacy Guides' full Desktop list: Fedora Linux, openSUSE
  Tumbleweed and Arch Linux; atomic Fedora Atomic Desktops and NixOS; security-focused
  Secureblue, Kicksecure and Qubes OS (Tails and Whonix stay under high-risk browsing).
- Fedora's immutable editions are named as Privacy Guides names them, "Fedora Atomic
  Desktops", instead of listing two of its desktop editions.
- Re-checked against vendor pages on 2026-11-29, no price changes: password managers
  (Bitwarden $19.80/yr, 1Password Families $71.88/yr), Yubico Security Key C NFC ($29),
  Mullvad (€5/mo), Hushed ($6.99/mo), Privacy.com Premium ($300/yr). The Stack
  Builder's voice slot now notes that Google Voice ties the number to a Google account.
- The incident-response runbooks moved from the end of the Playbook to their own page,
  with a nav entry beside the Incident Response Card. Old `playbook/#runbook-…` links
  redirect there, and the Playbook keeps a short pointer (#53).
- Phones: on tool pages only the score card sits above the tool; the summary, export
  and history cards follow it instead of pushing the checklist down. The nav stays on
  one line (shorter "Report" label, logo-only brand below 420px), touch targets are at
  least 36–40px, form fields are 16px on touch screens so iOS doesn't zoom in, and
  page gutters and card padding are tighter.
- Runbook G covers fraud on accounts you already have and hands new-account fraud to
  Runbook J, instead of repeating its steps.
- The 22 CSS rules every tool page repeated (about 1,000 duplicate lines) live once in
  `public/shared/tool-page.css`; the pages render exactly as before.
- Each page's CSS and script moved out of its `.astro` file into
  `public/pages/<page>.css` and `.js`; the pages render the same DOM as before. The
  Stack Builder `DATA` array now lives in `public/pages/privacy-stack-builder.js`.
- The CSP's `script-src` drops `'unsafe-inline'`: no page has inline script any more.

### Fixed

- Quarterly check (#126): the Playbook no longer lists Optery Ultimate, which the Stack
  Builder dropped in November; Cryptomator's mobile app is ~$40, not ~$30; and
  California's DROP covers more than 650 data brokers, which must process requests every
  30 days from 2027.
- Runbook G (#125): says you owe nothing in the US when only the card number was used
  (on a debit card, if reported within 60 days of the statement), separately from the
  limits for a lost or stolen card, and adds what to do outside the US.
- Runbook I (Estate / Legacy Access) saves data before closing accounts, and separates
  the tools the owner sets up in advance from what survivors can request. Domain 12 and
  the Digital Legacy Worksheet say what Bitwarden's and Proton's emergency access opens,
  and why passwords don't belong in a will (#122).
- After an update, browsers no longer pair a new page with an old saved script or
  stylesheet, which kept the Playbook's section menu broken for returning visitors
  after it was fixed. Every script and style link now carries a version.
- The README demo and the image shown when the site is shared match the current
  site: the new Stack Builder layout, and seven tools instead of six.
- The home page counts all 16 sites in the Broker Removal Tracker, not only the ones
  already ticked, so one opt-out no longer reads as 1/1 (100%) (#116).
- Printed pages use darker status colours that show up on white paper (#114).
- Home page: tools you haven't started have a dashed border instead of faded text, so
  their labels stay readable (#114).
- Red and blue text on tinted badges, warnings and the menu's current page is bright
  enough to read (at least 4.5:1) (#114).
- Cards, rows and buttons get their slightly lighter border on hover again: the
  shared colour was defined as itself, so browsers fell back to the text colour (#114).
- The Stack Builder radar no longer cuts off long slot codes at its edges, and
  "Tool not listed?" regains the space before its link.

- Six tools cleared all their saved data the moment reset was pressed; they
  now ask first, as the Stuck Account Ledger already did.
- Stack Builder: menu text no longer runs under its arrow, the status badge is
  as tall as the menu beside it with its word centred, a long choice shows in
  full on hover, and "How the suggestion works" is tall enough to tap.
- Placeholders that were cut off on phones are shorter.
- The Playbook's "Jump to section" menu works again for numbered sections, which it
  could not look up because their ids start with a digit.
- Links to a runbook, a glossary term or the Stack Builder's intake no longer land
  with the heading hidden behind the menu bar.
- Full-length visual pass on every page: four sentences lost the space before a
  bold word or code ("steps ofRunbook H") on the Stuck Account Ledger, Digital
  Legacy Worksheet and Broker Removal Tracker; on phones, Playbook and report
  tables keep readable column widths and scroll sideways instead of squeezing
  each cell to a word or two, the home page's three steps stack instead of
  wrapping an arrow onto its own line, and the Stuck Account Ledger's
  delete-option menu fills the row like the inputs beside it.
- Design consistency pass, from a browser audit of every page at desktop and phone
  widths: checkboxes, radios, scrollbars, date pickers and dropdown menus follow the dark
  theme instead of rendering light; links in running text on tool pages use the teal
  accent (two still had the browser's default blue); the Stack Builder's slot dropdowns
  have names for screen readers; the active Mid tier label and the home page's flow
  arrows meet contrast minimums; nav separators are hidden from screen readers; the
  Playbook and Report subtitles are no longer headings that skip a level; and each
  broker's opt-out link has a larger tap target.
- Fonts are self-hosted instead of loaded from Google Fonts, which showed every visitor's
  IP address and page to Google. The CSP now allows fonts and styles from the site only.
- Old `playbook/#runbook-…` links didn't redirect to the Runbooks page: the redirect was an
  inline script, which the site's CSP blocks. It now runs from `doc-page.js`.
- Accessibility: the Digital Legacy Worksheet's emergency-access choices are announced as
  one group, and its notes box and the Stack Builder's platform menus have labels.
- The OPSEC Field Manual and Stack Builder named a file (`personal-security-playbook.md`)
  where they meant the Playbook page; they now link to it.
- README and CONTRIBUTING described an older file layout; code comments pointed to
  scoring files in `src/lib/` that live in `public/shared/`.
- `package.json`, `SECURITY.md` and the backup script still said six tools; there are seven.
- At 320px, Breach Check Tracker and Digital Legacy Worksheet scrolled sideways, and
  the Tools menu cut off its labels and blurbs.
- `actions/checkout`/`actions/setup-node` bumped `v4`→`v7` in both `ci.yml` and
  `deploy.yml`: GitHub flagged `v4` as targeting a deprecated Node 20 runner (forced
  onto Node 24 in the meantime, but not for much longer). Verified `v7` is a real,
  stable, non-prerelease tag (not assumed from memory) before pinning to it. That fix
  landed and only then, once `deploy.yml` actually ran for real on the resulting merge
  to `main`, surfaced two more Node-20-deprecation annotations from actions
  `ci.yml` doesn't use: `actions/upload-pages-artifact@v3` and
  `actions/deploy-pages@v4`. Bumped to `v5` (verified real/stable/non-prerelease the
  same way): same underlying issue, just not visible until the workflow that
  actually contains it had run.
- **Security**: `breach-check-tracker` (2 spots) and `digital-legacy-worksheet` (1
  spot) interpolated user-typed free text (an address label / an account name)
  unescaped into an `aria-label` attribute inside an `innerHTML` template, while the
  adjacent visible text correctly escaped the same value: an attribute-breakout
  injection, exploitable via a crafted label typed directly or delivered through the
  Backup & Restore import flow, both of which share this origin's `localStorage`
  across every tool (Digital Legacy Worksheet contacts, Incident Response Card fraud
  lines, etc.). Flagged by an automated PR review; verified as real and fixed via a
  live Playwright exploit attempt (confirmed the attack succeeded before the fix and
  failed after) rather than taking the report at face value. Fixed by setting the
  attribute via `setAttribute()` post-creation instead of string-interpolating it,
  not by wrapping it in the existing `escapeHtml()` helper, which only escapes
  `&`/`</>` for text-node contexts and does **not** escape the quote character an
  attribute-breakout injection actually needs; the initially-suggested fix ("use
  escapeHtml()") would not have fully closed this. Audited every other
  `aria-label`/`title` interpolation across all six tool pages for the same pattern;
  the only other matches (`broker-removal-tracker`'s broker names, all six tools'
  snapshot `data-date`/summary text) come from hardcoded constants or computed
  count-strings, never raw user input, so no further instances exist.
- CSP no longer allows `https://cdnjs.cloudflare.com` in `script-src`: a dead
  allowance left over from the pre-Astro era when `marked.js` loaded via CDN;
  nothing has loaded from there since the 2026-08-05 Astro migration.
- `history.js` and `nav.js` used `var` while every other JS file in the project uses
  `let`/`const`; normalized.
- README's `public/shared/` file listing was missing `backup.js`, and the site-wide
  Backup & Restore feature (shipped 2026-08-08) was never described in the README at
  all.
- All 8 non-home pages' `<meta name="description">` exceeded Google's ~155–160 char
  snippet guidance (163–204 chars); tightened all of them. Six pages also carried a
  now-redundant explicit `ogDescription` prop duplicating the old long description,
  removed, since `BaseLayout` already falls back `ogDescription` to `description`.
- ~30 hardcoded hex color literals across page-level `<style>` blocks and SVG-drawing
  JS (radar charts, checkmarks, status pills) duplicated `tokens.css`'s palette
  instead of reading it, risking silent drift if the palette ever changes. Converted
  to `var(--token)` (and `color-mix(in srgb, var(--token) N%, transparent)` for
  alpha-tinted variants). Deliberately left alone: `Nav.astro`'s inline brand-mark SVG
  (matches the standalone `logo-mark.svg`/`logo-lockup.svg` files, which can't read
  CSS custom properties at all), the `<meta name="theme-color">` value (can't
  reference `var()`: it's read before any stylesheet loads), print-only `#fff`/`#000`
  colors in Incident Response Card's `@media print` block (intentionally ink-safe,
  not a token match), and a handful of one-off grays (`#374252`, `#5e6b7c`) that
  don't duplicate any existing token.

- Stack Builder's and OPSEC Field Manual's `render()`/`generateReport()` each
  independently recomputed the same status/percentage classification logic in two
  places within the same file (the live-scoring pass and the exported-report pass),
  consolidated onto one implementation each (see "Added" below), removing the
  duplication rather than just leaving it in sync by hand.
- Stack Builder's `AUTH-01` (2FA / Hardware Auth) listed `cost:0` on both its
  hardware-key tiers, even though the Playbook's own prose already documented a real
  $25–60/key price for that exact row: an authoring oversight, not a stale figure.
  Corrected to $29 (1x, budget FIDO2-only key)/$58 (2x) after re-verifying current
  Yubico pricing; see the slot's `legacyNotes` for the full explanation, including why
  this is a one-time hardware cost rather than the recurring/annual cost every other
  priced slot tracks.
- `og:image`/`twitter:image` reused a 512×512 favicon, which crops awkwardly in most
  social-card previews; `twitter:card` was `summary` (small square) instead of
  `summary_large_image`. Built a proper 1200×630 `public/og-image.png` from the site's
  own brand lockup (`public/logo-lockup.svg`'s mark + wordmark, same dark gradient
  background as `tokens.css`'s `body`) via a headless-browser screenshot, and switched
  both meta tags plus the Twitter card type to match.

### Added

- `SECURITY.md`, `CONTRIBUTING.md`, this `CHANGELOG.md`, and GitHub issue/PR
  templates: process documentation the repo didn't have yet.
- `package.json` metadata: `license`, `author`, `homepage`, `repository`, `bugs`,
  `engines.node`.
- `.github/workflows/ci.yml`: build+typecheck+lint+test on every PR against `main`
  and on push to `main`, separate from `deploy.yml`. Previously only push-to-`main`
  triggered any CI, which meant a broken build could merge and only fail _after_
  landing.
- `astro check` (via `@astrojs/check` + `typescript`, new `tsconfig.json`) as a
  `typecheck` script: the `.astro` files' TypeScript `interface Props` blocks were
  never actually type-checked by anything before this. Result on first run: 0 errors,
  2 trivial unused-parameter hints (fixed).
- ESLint (`eslint.config.mjs`, flat config, `eslint-plugin-astro`) as a `lint` script.
  First real run caught a genuine dropped-error-cause bug in `backup.js`
  (`throw new Error(...)` inside a `catch` without `{cause: e}`) and a `history`
  local variable shadowing the browser's built-in `window.history` across all six
  tool pages (renamed to `historyStore` everywhere); both fixed. Also surfaced (and
  fixed) 14 `prefer-const` warnings via `--fix`.
- Re-verified, against current vendor pages, the 7 Stack Builder slots that had never carried a
  `verified` date: `AUTH-01`, `SYS-01`, `SYS-02`, `NET-02`, `NET-03`, `COM-01`,
  `DATA-02`. All 7 recommendations confirmed still current (YubiKey/Security Key
  pricing, GrapheneOS Pixel-only support, Ente Auth/Aegis both actively maintained,
  Mullvad DNS/Quad9, OpenWrt, Signal/SimpleX, and (the one genuinely volatile item)
  confirmed uBlock Origin still works at full strength on Firefox despite Chrome's
  Manifest V3 removal, which is exactly why this Playbook recommends Firefox
  specifically rather than "a Chromium browser + uBlock Origin"). All 15 Stack Builder
  slots now carry a `verified` date.
- Prettier (`.prettierrc.json`, `prettier-plugin-astro`) as `format`/`format:check`
  scripts, applied repo-wide after a full manual diff review of every changed file
  (not a spot-check). `prettier-plugin-astro` needs two `format` passes to fully converge on a handful of `.astro` files).
- `test/`: Vitest unit tests for two tools' scoring logic:
  - `public/shared/stack-builder-scoring.js` (`classifyStatus`/`isCovered`/
    `coveragePercent`), extracted out of Stack Builder's `render()` and
    `generateReport()`, both of which previously reimplemented the same
    tier-vs-target classification independently.
  - `public/shared/opsec-scoring.js` (`computeReadiness`), extracted out of OPSEC
    Field Manual's `render()` and `generateReport()` for the same reason.
  - Both extractions went through two reverted approaches before landing on "plain
    classic script, same pattern as `persist.js`/`history.js`": an ES-module version
    broke at runtime from a script-execution-ordering bug, and the fix for _that_ broke
    `astro check` instead (dropping `is:inline` on the consuming script exposed a
    ~500-line script to type-checking for the first time, surfacing 180+ unrelated
    pre-existing errors). See the header comment in `stack-builder-scoring.js` for the
    full story, worth reading before touching this pattern again.
  - `test/helpers/load-classic-script.js` runs these files in a real Node `vm`
    context (they have zero DOM/localStorage dependencies) rather than rewriting them
    as ES modules just to get a clean `import` in tests.
