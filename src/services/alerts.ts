// Unrest and security alerts (US embassies, UK FCDO) from the local server. Informational only:
// nothing here feeds MFA levels, insurer cover, ratings or filtering.

import { useEffect, useState } from 'react';
import type { AlertFeed, TravelAlert } from '../lib/alerts';
import { getJson } from './http';

let cached: Promise<AlertFeed> | null = null;

/** Shared across callers; a failure is not cached, so the next caller retries. */
export function loadAlerts(): Promise<AlertFeed> {
  cached ??= getJson<AlertFeed>('/api/alerts').catch((e) => {
    cached = null;
    throw e;
  });
  return cached;
}

/** Active alerts once loaded (empty while loading or if the server couldn't be reached). */
export function useAlerts(): TravelAlert[] {
  const [alerts, setAlerts] = useState<TravelAlert[]>([]);
  useEffect(() => {
    let live = true;
    loadAlerts().then(
      (f) => live && setAlerts(f.alerts),
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, []);
  return alerts;
}
