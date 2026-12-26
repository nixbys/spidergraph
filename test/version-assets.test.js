import { describe, it, expect } from 'vitest';
import { versionAssets } from '../scripts/version-assets.mjs';

const run = (html, content = 'a') =>
  versionAssets(html, '/spidergraph', () => content);

describe('versionAssets', () => {
  it('adds a version to shared and page scripts and styles', () => {
    expect(run('<script src="/spidergraph/shared/nav.js"></script>')).toMatch(
      /src="\/spidergraph\/shared\/nav\.js\?v=[0-9a-f]{10}"/,
    );
    expect(run('<link href="/spidergraph/pages/home.css">')).toMatch(
      /href="\/spidergraph\/pages\/home\.css\?v=[0-9a-f]{10}"/,
    );
  });

  it('changes the version only when the file changes', () => {
    const html = '<script src="/spidergraph/shared/nav.js"></script>';
    expect(run(html, 'a')).toBe(run(html, 'a'));
    expect(run(html, 'a')).not.toBe(run(html, 'b'));
  });

  it('leaves pages, other files and other sites alone', () => {
    const html =
      '<a href="/spidergraph/playbook/#6-communications">x</a>' +
      '<link href="/spidergraph/favicon.svg">' +
      '<a href="https://example.com/shared/nav.js">y</a>';
    expect(run(html)).toBe(html);
  });
});
