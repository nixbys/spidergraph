# Spidergraph

[![CI](https://github.com/nixbys/spidergraph/actions/workflows/ci.yml/badge.svg)](https://github.com/nixbys/spidergraph/actions/workflows/ci.yml)
[![Deploy](https://github.com/nixbys/spidergraph/actions/workflows/deploy.yml/badge.svg)](https://github.com/nixbys/spidergraph/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Live site: https://nixbys.github.io/spidergraph/**

A personal privacy and security program that runs entirely in the browser: a tiered
playbook, seven self-audit tools and a recommendations report. There is no backend, no
account and no tracking. The name comes from the radar chart that plots your coverage
across every security domain as one shape.

![Stack Builder: choosing a tool for each slot fills the coverage radar from 0% to 100% of the target tier](public/spidergraph-demo.gif)

## How it differs from the guides it draws on

Privacy Guides, The New Oil, Techlore, EFF's Surveillance Self-Defense and
IntelTechniques say which tools are good and why, and some now score habits too:
Techlore's [SPA Quiz](https://quiz.techlore.tech/) checks them against a threat profile.
Spidergraph cites these sources and adds what they don't cover:

- **Response, not only prevention:** twelve incident runbooks, a printable fraud-line card
  and a ledger for accounts that won't delete.
- **Progress over time:** trackers and snapshot history for broker opt-outs, breach
  checks, digital legacy and your scores, kept in your browser with no account, plus a
  site-wide backup file.
- **Cost planning:** twelve domains, each with Budget, Mid and No-Limit options and rough
  yearly costs.
- **A professional frame:** every domain and runbook is tagged with NIST CSF 2.0.

For in-depth tool reviews, go to the sources; the Recommendations Report links them all.

## Pages

| Page                                                                                       | What it does                                                                                                                            |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| [Playbook](https://nixbys.github.io/spidergraph/playbook/)                                 | Threat modeling, 12 control domains in three budget tiers, and a maintenance calendar. The source for every recommendation on the site. |
| [Glossary](https://nixbys.github.io/spidergraph/glossary/)                                 | Plain-language meanings of every term on the site, with technical detail for those who want it.                                         |
| [Incident Response Runbooks](https://nixbys.github.io/spidergraph/runbooks/)               | Twelve step-by-step runbooks for when something goes wrong, from a phishing click to identity theft.                                    |
| [Stack Builder](https://nixbys.github.io/spidergraph/privacy-stack-builder/)               | Pick a target tier and what you use in 15 slots; see the gaps, the cost and the radar chart.                                            |
| [OPSEC Field Manual](https://nixbys.github.io/spidergraph/opsec-field-manual/)             | 44 habits across 6 domains, from social engineering to maintenance, scored the same way.                                                |
| [Broker Removal Tracker](https://nixbys.github.io/spidergraph/broker-removal-tracker/)     | A checklist of 16 people-search sites, each linked to its own opt-out page.                                                             |
| [Breach Check Tracker](https://nixbys.github.io/spidergraph/breach-check-tracker/)         | Track your quarterly Have I Been Pwned check for each of your addresses. The page never looks anything up itself.                       |
| [Digital Legacy Worksheet](https://nixbys.github.io/spidergraph/digital-legacy-worksheet/) | Who your trusted contact is and where recovery information lives. Exports a note, never a password.                                     |
| [Incident Response Card](https://nixbys.github.io/spidergraph/incident-response-card/)     | Your bank, carrier and fraud numbers plus the first 15 minutes of steps, on one printable card.                                         |
| [Stuck Account Ledger](https://nixbys.github.io/spidergraph/stuck-account-ledger/)         | For accounts a service won't delete: replacement details made in your browser, and a record of what changed, where and when.            |
| [Recommendations Report](https://nixbys.github.io/spidergraph/report/)                     | The top pick per category with sources. The Stack Builder and Field Manual export a personal version.                                   |

Spidergraph only helps you reduce your own exposure. It will never look up or collect
data about other people; that is what the Broker Removal Tracker helps you get away from.

## Your data

Each tool saves to your browser's `localStorage` and nothing leaves the browser. Every
tool has a Reset button and a "Save snapshot" list of dated checkpoints. Clearing site
data or switching browsers loses everything, so the home page can export all tools' data
to one JSON file and restore it later.

## Running it locally

```bash
npm install
npm run dev                     # http://localhost:4321/spidergraph/
npm run build && npm run preview  # the production build
```

`npm run typecheck`, `npm run lint`, `npm test` and `npm run format:check` run in CI on
every pull request. Pushes to `main` deploy to GitHub Pages.

## Layout

```
src/pages/         one folder per page (markup)
src/layouts/       the shared <head> and nav
src/components/    the nav and brand mark
src/content/       the Playbook, Runbooks, Glossary and Report in Markdown, and the
                   CSF 2.0 mapping, compiled at build time
src/lib/           build-time helpers (the CSF 2.0 tables and tags)
public/pages/      each page's CSS and script
public/shared/     design tokens, fonts, nav, storage helpers, scoring logic
public/fonts/      self-hosted fonts (SIL Open Font License)
test/              Vitest tests for the scoring, backup restore, the decoy generator and
                   the CSF mapping
```

Built with [Astro](https://astro.build) as a static site; the pages themselves are plain
HTML, CSS and JavaScript.

## More

- [CONTRIBUTING.md](CONTRIBUTING.md): scope, conventions and how to update a recommendation
- [SECURITY.md](SECURITY.md) and [THREAT_MODEL.md](THREAT_MODEL.md): what's in scope and how to report a problem
- [CHANGELOG.md](CHANGELOG.md)

Prices and recommendations change. A figure that has been re-checked against the
vendor's own page carries the date of that check, so you can see how fresh it is.

## License

MIT, see [LICENSE](LICENSE). Recommendations come with no warranty that they are still
current.
