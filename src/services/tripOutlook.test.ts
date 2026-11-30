import { afterEach, describe, expect, it, vi } from 'vitest';
import { getOutlookStore } from './tripOutlook';

describe('outlook caches in localStorage', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps only the date ranges used this visit', () => {
    const data = new Map<string, string>([
      ['wandercast.outlook.v3.2026-01-01|2026-01-05|typical', '[]'],
      ['wandercast.outlook.v2.old', '[]'],
      ['wandercast.libraryPrefs', '{}'],
    ]);
    vi.stubGlobal('localStorage', {
      get length() {
        return data.size;
      },
      key: (i: number) => [...data.keys()][i] ?? null,
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => void data.set(k, v),
      removeItem: (k: string) => void data.delete(k),
    });
    data.set('wandercast.outlook.v3.2027-03-01|2027-03-05|typical', '[]');
    getOutlookStore('2027-03-01', '2027-03-05');
    expect([...data.keys()].sort()).toEqual(['wandercast.libraryPrefs', 'wandercast.outlook.v3.2027-03-01|2027-03-05|typical']);
  });
});
