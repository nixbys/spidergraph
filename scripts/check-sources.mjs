#!/usr/bin/env node
// Flags citations that may need a human look. Reads src/content/sources.json:
//
//   node scripts/check-sources.mjs --stale        # no network: list entries not verified in 120 days
//   node scripts/check-sources.mjs                # fetch each source; exit 1 if any changed
//   node scripts/check-sources.mjs --markdown F   # also write a Markdown report to F
//   node scripts/check-sources.mjs --update       # after review: store the new fingerprints
//
// A changed fingerprint means the page's main text changed since it was stored, not
// that the advice is wrong: a person reads it and decides. Sites whose robots.txt
// disallows the path are skipped, not fetched. Link health (404s, redirects) is
// lychee's job in the monthly workflow; this script covers silent edits and age.
// Same approach as linux-hardening's tests/check-references.py, ported to Node so
// this repo needs no second runtime.

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MANIFEST = new URL('../src/content/sources.json', import.meta.url);
const USER_AGENT =
  'spidergraph-source-check/1.0 (+https://github.com/nixbys/spidergraph)';
export const STALE_DAYS = 120;
const SKIP = ['script', 'style', 'nav', 'header', 'footer', 'noscript', 'svg'];

// Visible text of the first <article>, <main> or <body> with real content.
export function mainText(html) {
  let body = html;
  for (const tag of SKIP)
    body = body.replace(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`, 'gi'), ' ');
  for (const tag of ['article', 'main', 'body']) {
    const m = body.match(
      new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'),
    );
    if (!m) continue;
    const text = decode(m[1].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length > 200) return text;
  }
  return decode(body.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function decode(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&'); // last, so "&amp;lt;" stays "&lt;
}

export function fingerprint(text) {
  return createHash('sha256').update(text).digest('hex');
}

// True unless robots.txt's "User-agent: *" group disallows the path.
export function robotsAllows(robots, path) {
  let applies = false;
  let inAgents = false;
  const disallow = [];
  const allow = [];
  for (const raw of robots.split('\n')) {
    const line = raw.replace(/#.*/, '').trim();
    const [key, ...rest] = line.split(':');
    const field = (key || '').trim().toLowerCase();
    const value = rest.join(':').trim();
    if (field === 'user-agent') {
      if (!inAgents) applies = false;
      inAgents = true;
      if (value === '*') applies = true;
    } else if (field === 'disallow' || field === 'allow') {
      inAgents = false;
      if (applies && value) (field === 'allow' ? allow : disallow).push(value);
    }
  }
  const longest = (rules) =>
    Math.max(
      -1,
      ...rules.filter((r) => path.startsWith(r)).map((r) => r.length),
    );
  return longest(allow) >= longest(disallow);
}

// Entries whose last human check is older than STALE_DAYS (or missing).
export function staleEntries(sources, today = new Date()) {
  return sources.filter((s) => {
    if (!s.verified) return true;
    const age = (today - new Date(s.verified)) / 86_400_000;
    return age > STALE_DAYS;
  });
}

async function get(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    redirect: 'follow',
    signal: AbortSignal.timeout(30_000),
  });
  return { status: res.status, text: await res.text() };
}

const robotsCache = new Map();
async function allowed(url) {
  const { origin, pathname } = new URL(url);
  if (!robotsCache.has(origin)) {
    try {
      const r = await get(`${origin}/robots.txt`);
      robotsCache.set(origin, r.status === 200 ? r.text : '');
    } catch {
      robotsCache.set(origin, '');
    }
  }
  return robotsAllows(robotsCache.get(origin), pathname);
}

async function check(source) {
  // "fingerprint": false marks a page whose text changes on every load (link check only).
  if (source.fingerprint === false) return ['ok', 'link check only'];
  try {
    if (!(await allowed(source.url)))
      return ['skipped', 'robots.txt disallows automated fetching'];
    const { status, text } = await get(source.url);
    if (status >= 400) return ['error', `HTTP ${status}`];
    if (!/html/i.test(text.slice(0, 2000)))
      return ['skipped', 'not an HTML page'];
    source._new = fingerprint(mainText(text));
    if (!source.fingerprint) return ['changed', 'no stored fingerprint yet'];
    return source._new === source.fingerprint
      ? ['ok', 'unchanged']
      : ['changed', 'main text changed since the last review'];
  } catch (err) {
    return ['error', `${err.name}: ${err.message}`];
  }
}

async function main(argv) {
  const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  const sources = manifest.sources;

  if (argv.includes('--stale')) {
    const stale = staleEntries(sources);
    for (const s of stale)
      console.log(
        `::warning file=src/content/sources.json::${s.id} last verified ${s.verified || 'never'} (over ${STALE_DAYS} days): ${s.url}`,
      );
    console.log(
      `${stale.length} of ${sources.length} sources need a re-check.`,
    );
    return 0; // a warning, not a failure
  }

  const rows = [];
  for (const s of sources) {
    const [status, detail] = await check(s);
    rows.push([s, status, detail]);
    console.log(
      `${status.toUpperCase().padEnd(8)} ${s.id.padEnd(32)} ${detail}`,
    );
  }
  const changed = rows.filter((r) => r[1] === 'changed');

  const mdIndex = argv.indexOf('--markdown');
  if (mdIndex !== -1) {
    const lines = [
      'Cited sources changed since they were last reviewed, or could not be checked.',
      '',
      '| Source | Supports | Status |',
      '| --- | --- | --- |',
      ...rows
        .filter((r) => r[1] !== 'ok')
        .map(
          ([s, status, detail]) =>
            `| [${s.id}](${s.url}) | ${s.claim} | ${status}: ${detail} |`,
        ),
      '',
      '**To resolve:** read each changed page, update the site where the advice changed,',
      'then run `node scripts/check-sources.mjs --update` and set `verified` (and `changed`,',
      'if you know when the source itself last changed) in `src/content/sources.json`.',
    ];
    writeFileSync(argv[mdIndex + 1], lines.join('\n') + '\n');
  }

  if (argv.includes('--update')) {
    for (const [s, status] of rows) {
      if (s._new && status !== 'error' && s.fingerprint !== false)
        s.fingerprint = s._new;
      delete s._new;
    }
    writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
    console.log('Updated src/content/sources.json');
    return 0;
  }
  return changed.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main(process.argv.slice(2));
}
