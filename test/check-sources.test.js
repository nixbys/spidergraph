import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  mainText,
  robotsAllows,
  staleEntries,
  STALE_DAYS,
} from '../scripts/check-sources.mjs';

const manifest = JSON.parse(
  readFileSync(new URL('../src/content/sources.json', import.meta.url), 'utf8'),
);
const content = [
  'personal-security-playbook.md',
  'incident-response-runbooks.md',
  'recommendations-report.md',
  'glossary.md',
]
  .map((f) =>
    readFileSync(new URL(`../src/content/${f}`, import.meta.url), 'utf8'),
  )
  .join('\n');

describe('source check', () => {
  it('lists every URL the content cites, once', () => {
    const cited = new Set(
      [
        ...content.matchAll(
          /\]\((https?:\/\/[^)\s]+)\)|href="(https?:\/\/[^"]+)"/g,
        ),
      ].map((m) => m[1] || m[2]),
    );
    const listed = manifest.sources.map((s) => s.url);
    expect(new Set(listed).size).toBe(listed.length);
    expect([...cited].filter((u) => !listed.includes(u))).toEqual([]);
  });

  it('reads the main text and skips navigation', () => {
    const body = 'word '.repeat(60);
    const html = `<html><body><nav>Menu</nav><main><p>${body}</p><script>x()</script></main><footer>F</footer></body></html>`;
    expect(mainText(html)).toBe(body.trim());
  });

  it('honours robots.txt for all user agents', () => {
    const robots = 'User-agent: *\nDisallow: /private\nAllow: /private/ok\n';
    expect(robotsAllows(robots, '/private/page')).toBe(false);
    expect(robotsAllows(robots, '/private/ok/page')).toBe(true);
    expect(robotsAllows(robots, '/public')).toBe(true);
    expect(robotsAllows('User-agent: SomeBot\nDisallow: /\n', '/x')).toBe(true);
    expect(robotsAllows('', '/x')).toBe(true);
  });

  it('flags entries not verified within the window', () => {
    const today = new Date('2027-06-01');
    const old = new Date(today - (STALE_DAYS + 1) * 86_400_000)
      .toISOString()
      .slice(0, 10);
    const stale = staleEntries(
      [
        { id: 'a', verified: '2027-05-01' },
        { id: 'b', verified: old },
        { id: 'c' },
      ],
      today,
    );
    expect(stale.map((s) => s.id)).toEqual(['b', 'c']);
  });
});
