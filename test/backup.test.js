import { describe, it, expect, beforeEach } from 'vitest';
import { loadClassicScript } from './helpers/load-classic-script.js';

// A Map-backed stand-in for the browser's localStorage, with the same methods
// backup.js uses.
function fakeStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    get length() {
      return store.size;
    },
    key: (i) => [...store.keys()][i] ?? null,
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    dump: () => Object.fromEntries(store),
  };
}

// spidergraphImport only calls file.text(), so a file is just that.
const file = (text) => ({ text: () => Promise.resolve(text) });
const backup = (data) => JSON.stringify({ spidergraphBackup: 1, data });

let storage;
let api;
beforeEach(() => {
  storage = fakeStorage({
    'spidergraph-opsec': '{"a":1}',
    'other-site-key': 'x',
    'spidergraph-broker': '[]',
  });
  api = loadClassicScript('../../public/shared/backup.js', {
    localStorage: storage,
  });
});

describe('backup keys', () => {
  it('finds only spidergraph- keys, sorted', () => {
    expect([...api.spidergraphBackupKeys()]).toEqual([
      'spidergraph-broker',
      'spidergraph-opsec',
    ]);
  });
});

describe('restore', () => {
  it('writes spidergraph- string values and skips everything else', async () => {
    const n = await api.spidergraphImport(
      file(
        backup({
          'spidergraph-breach': '{"checked":2}',
          'spidergraph-opsec': '{"a":2}',
          'evil-key': 'injected',
          'spidergraph-not-a-string': { nested: true },
        }),
      ),
    );
    expect(n).toBe(2);
    const after = storage.dump();
    expect(after['spidergraph-breach']).toBe('{"checked":2}');
    expect(after['spidergraph-opsec']).toBe('{"a":2}');
    expect(after['evil-key']).toBeUndefined();
    expect(after['spidergraph-not-a-string']).toBeUndefined();
    // Keys the file doesn't mention are left alone.
    expect(after['spidergraph-broker']).toBe('[]');
    expect(after['other-site-key']).toBe('x');
  });

  it('rejects a file that is not JSON', async () => {
    await expect(api.spidergraphImport(file('not json'))).rejects.toThrow(
      "isn't valid JSON",
    );
  });

  it('rejects JSON that is not a backup', async () => {
    await expect(
      api.spidergraphImport(file('{"hello":"world"}')),
    ).rejects.toThrow("doesn't look like a Spidergraph backup");
  });

  it('rejects a backup with nothing to restore', async () => {
    await expect(
      api.spidergraphImport(file(backup({ 'other-key': 'x' }))),
    ).rejects.toThrow("didn't contain any Spidergraph data");
  });
});
