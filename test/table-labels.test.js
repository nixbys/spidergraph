import { describe, it, expect } from 'vitest';
import { marked } from 'marked';
import { labelTableCells } from '../src/lib/table-labels';

describe('labelTableCells', () => {
  it('copies header text onto each body cell', () => {
    const html = labelTableCells(
      marked.parse(
        '| Area | **Budget** | Mid |\n| --- | --- | --- |\n| VPN | Free | Paid |\n',
      ),
    );
    expect(html).toContain('<td data-label="Area">VPN</td>');
    expect(html).toContain('<td data-label="Budget">Free</td>');
    expect(html).toContain('<td data-label="Mid">Paid</td>');
  });

  it('leaves cells under an empty header unlabelled and keeps alignment attributes', () => {
    const html = labelTableCells(
      marked.parse('|  | Mid |\n| --- | :-: |\n| Messaging | Signal |\n'),
    );
    expect(html).toMatch(/<td>Messaging<\/td>/);
    expect(html).toMatch(/<td align="center" data-label="Mid">Signal<\/td>/);
  });

  it('escapes quotes in labels and ignores tables without a header', () => {
    expect(
      labelTableCells(
        '<table><thead><tr><th>Say "hi"</th></tr></thead><tbody><tr><td>x</td></tr></tbody></table>',
      ),
    ).toContain('data-label="Say &quot;hi&quot;"');
    expect(
      labelTableCells(
        '<table><thead><tr><th>A &amp; B <scr<b></b>ipt>x</th></tr></thead><tbody><tr><td>y</td></tr></tbody></table>',
      ),
    ).toContain('data-label="A &amp; B x"');
    const bare = '<table><tr><td>x</td></tr></table>';
    expect(labelTableCells(bare)).toBe(bare);
  });
});
