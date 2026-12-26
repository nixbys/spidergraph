import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const css = readFileSync(
  new URL('../public/shared/tokens.css', import.meta.url),
  'utf8',
);

describe('tokens.css', () => {
  // A custom property that refers to itself is invalid, and browsers drop it silently.
  it('has no token defined as itself', () => {
    const loops = [...css.matchAll(/(--[\w-]+)\s*:([^;]*);/g)]
      .filter(([, name, value]) =>
        new RegExp(`var\\(\\s*${name}(?![\\w-])`).test(value),
      )
      .map(([, name]) => name);
    expect(loops).toEqual([]);
  });
});
