import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const read = (file) =>
  readFileSync(new URL(`../public/pages/${file}`, import.meta.url), 'utf8');

describe('home page broker count', () => {
  it('matches the number of sites in the Broker Removal Tracker', () => {
    const list = read('broker-removal-tracker.js').match(
      /^const BROKERS = \[[\s\S]*?^\];/m,
    )[0];
    const sites = list.match(/^ {4}id: '/gm).length;
    const count = Number(read('home.js').match(/BROKER_COUNT = (\d+);/)[1]);
    expect(count).toBe(sites);
  });
});
