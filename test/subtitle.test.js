import { describe, it, expect } from 'vitest';
import { subtitleAfterTitle } from '../src/lib/subtitle.ts';

describe('subtitleAfterTitle', () => {
  it('turns the h3 right after the h1 into a subtitle paragraph', () => {
    const html =
      '<h1>Playbook</h1>\n<h3 id="x">Budget to No-Limit</h3>\n<h2>Part</h2>';
    expect(subtitleAfterTitle(html)).toBe(
      '<h1>Playbook</h1>\n<p class="doc-subtitle">Budget to No-Limit</p>\n<h2>Part</h2>',
    );
  });

  it('leaves later h3 headings alone', () => {
    const html = '<h1>T</h1><p>Intro</p><h3>Runbook A</h3>';
    expect(subtitleAfterTitle(html)).toBe(html);
  });

  it('only changes the first match', () => {
    const html = '<h1>T</h1><h3>Sub</h3><h2>A</h2><h3>B</h3>';
    expect(subtitleAfterTitle(html)).toBe(
      '<h1>T</h1><p class="doc-subtitle">Sub</p><h2>A</h2><h3>B</h3>',
    );
  });
});
