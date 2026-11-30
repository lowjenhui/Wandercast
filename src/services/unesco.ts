// UNESCO World Heritage sites from the local server (stored in SQLite, refreshed monthly).

import { useEffect, useState } from 'react';
import type { UnescoSite } from '../lib/unesco';
import { getJson } from './http';

export interface UnescoData {
  fetchedAt: number;
  source: { name: string; url: string; licence: string };
  sites: UnescoSite[];
}

let cached: Promise<UnescoData> | null = null;

/** Shared across callers; a failure is not cached, so the next caller retries. */
export function loadUnesco(): Promise<UnescoData> {
  cached ??= getJson<UnescoData>('/api/unesco', {}, 90_000).catch((e) => {
    cached = null;
    throw e;
  });
  return cached;
}

/** Every site once loaded (null while loading, if the server couldn't be reached or until enabled). */
export function useUnesco(enabled = true): UnescoSite[] | null {
  const [sites, setSites] = useState<UnescoSite[] | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    loadUnesco().then(
      (d) => live && setSites(d.sites),
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, [enabled]);
  return sites;
}
