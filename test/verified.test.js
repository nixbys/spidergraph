import { describe, it, expect } from 'vitest';
import { annotateVerified } from '../src/lib/verified.ts';

const sources = {
  sources: [
    { url: 'https://a.example/', verified: '2026-12-01' },
    { url: 'https://b.example/', verified: '2026-08-07' },
  ],
};

describe('annotateVerified', () => {
  it('adds the oldest verified date under each citing section', () => {
    const md =
      '# Title\n\n## One\n\nSee [a](https://a.example/) and [b](https://b.example/).\n\n## Two\n\nNo links.\n';
    const out = annotateVerified(md, sources);
    expect(out).toContain(
      '## One\n\n<p class="verified-line">Sources last checked: 2026-08-07 (oldest of 2)</p>',
    );
    expect(out).toContain('## Two\n\nNo links.');
    expect(out.startsWith('# Title')).toBe(true);
  });

  it('works at another heading level', () => {
    const out = annotateVerified(
      '## Intro\n### K\n[a](https://a.example/)\n',
      sources,
      '### ',
    );
    expect(out).toContain('### K\n\n<p class="verified-line">');
  });

  it('reads html links too', () => {
    const out = annotateVerified(
      '## S\n<a href="https://a.example/">a</a>\n',
      sources,
    );
    expect(out).toContain('2026-12-01');
  });
});
