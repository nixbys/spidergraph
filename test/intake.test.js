import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { loadClassicScript } from './helpers/load-classic-script.js';

let suggestFromIntake, intakeMarkdown, intakeIsOld, INTAKE_DOMAINS;

beforeAll(() => {
  const ctx = loadClassicScript('../../public/shared/intake.js');
  ({ suggestFromIntake, intakeMarkdown, intakeIsOld } = ctx);
  // Top-level const lives in the context's global scope, not on the object.
  INTAKE_DOMAINS = vm.runInContext('INTAKE_DOMAINS', ctx);
});

describe('suggestFromIntake', () => {
  it('maps each budget to its tier', () => {
    const base = { adversary: 'targeted', friction: 'high' };
    expect(suggestFromIntake({ ...base, budget: 'free' }).tier).toBe(1);
    expect(suggestFromIntake({ ...base, budget: 'some' }).tier).toBe(2);
    expect(suggestFromIntake({ ...base, budget: 'nolimit' }).tier).toBe(3);
  });

  it('caps at Mid for opportunistic threats or low friction tolerance', () => {
    expect(
      suggestFromIntake({ budget: 'nolimit', adversary: 'opportunistic' }).tier,
    ).toBe(2);
    expect(
      suggestFromIntake({
        budget: 'nolimit',
        adversary: 'state',
        friction: 'low',
      }).tier,
    ).toBe(2);
    expect(
      suggestFromIntake({
        budget: 'nolimit',
        adversary: 'state',
        friction: 'high',
      }).tier,
    ).toBe(3);
  });

  it('falls back to Mid and the Playbook defaults when everything is skipped', () => {
    const r = suggestFromIntake({});
    expect(r.tier).toBe(2);
    expect(r.domains).toEqual([
      'Identity & Accounts',
      'Authentication',
      'Digital Footprint',
    ]);
    expect(suggestFromIntake(undefined).tier).toBe(2);
    expect(suggestFromIntake({ adversary: 'bogus' }).summary).toMatch(
      /^Threats not specified/,
    );
  });

  it('weights high-cost picks and the adversary', () => {
    const r = suggestFromIntake({
      protect: ['location', 'financial'],
      cost: { location: 'high', financial: 'low' },
      adversary: 'targeted',
    });
    expect(r.domains[0]).toBe('Digital Footprint');
    expect(r.domains).toHaveLength(3);
    const state = suggestFromIntake({
      protect: ['source'],
      adversary: 'state',
    });
    expect(state.domains).toEqual(['Communications', 'Data', 'Endpoint']);
  });

  it('uses at most three picks and only known domains', () => {
    const r = suggestFromIntake({
      protect: ['identity', 'financial', 'location', 'reputation', 'bogus'],
    });
    for (const d of r.domains) expect(INTAKE_DOMAINS[d]).toBeTruthy();
  });

  it('writes a one-line summary', () => {
    expect(
      suggestFromIntake({
        protect: ['identity'],
        adversary: 'opportunistic',
        budget: 'some',
      }).summary,
    ).toBe(
      'Opportunistic threats, Mid tier: start with Identity & Accounts, Authentication',
    );
  });
});

describe('intakeMarkdown and age', () => {
  it('includes the date, answers and suggestion', () => {
    const answers = { protect: ['identity'], cost: { identity: 'high' } };
    const md = intakeMarkdown(
      answers,
      suggestFromIntake(answers),
      '2026-12-24T10:00:00Z',
      'https://example.org/playbook/',
    );
    expect(md).toContain('Taken on 2026-12-24');
    expect(md).toContain('Identity (cost of failure: High');
    expect(md).toContain('Who might target you (adversary)\n\nSkipped');
    expect(md).toContain(
      'https://example.org/playbook/#1-identity-account-foundation',
    );
  });

  it('flags answers older than six months', () => {
    expect(intakeIsOld('2026-01-01', new Date('2026-08-01'))).toBe(true);
    expect(intakeIsOld('2026-06-01', new Date('2026-08-01'))).toBe(false);
    expect(intakeIsOld(null)).toBe(false);
  });

  it('matches the stack builder domains', () => {
    const src = readFileSync(
      new URL('../public/pages/privacy-stack-builder.js', import.meta.url),
      'utf8',
    );
    const domains = new Set(
      [...src.matchAll(/domain: '([^']+)'/g)].map((m) => m[1]),
    );
    expect([...domains].sort()).toEqual(Object.keys(INTAKE_DOMAINS).sort());
  });
});
