// UNESCO World Heritage sites, stored in SQLite.
//
// Source: UNESCO's open-data portal (dataset whc001, CC BY-SA 4.0): every site with its short
// description, category, year inscribed and the coordinates of each component. The list only
// changes once a year (July), so it is fetched at most monthly and served from the database.
// whc.unesco.org itself sits behind a bot challenge: the app only links to it.
//
//   GET /api/unesco   → { fetchedAt, source, sites: UnescoSite[] }

import type { IncomingMessage, ServerResponse } from 'node:http';
import { tx, type DB } from './db';
import type { UnescoSite } from '../src/lib/unesco';

export const WHC_EXPORT = 'https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/exports/json';
const REFRESH_MS = 30 * 24 * 3600_000;
const SOURCE = { name: 'UNESCO World Heritage Centre', url: 'https://data.unesco.org/explore/dataset/whc001/', licence: 'CC BY-SA 4.0' };

const json = (v: unknown): unknown => {
  if (typeof v !== 'string') return v;
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
};
const round = (n: number) => Math.round(n * 1e4) / 1e4;

/** One export row as a site, or null when it has no id, name or coordinates. */
export function parseWhcRow(r: Record<string, unknown>): UnescoSite | null {
  const id = Number(r.id_no);
  const name = typeof r.name_en === 'string' ? r.name_en.trim() : '';
  const g = json(r.geo_point_2d) as { lat?: number; lon?: number } | null;
  const parts = (json(r.components_list) as { latitude?: number; longitude?: number }[] | null) ?? [];
  const points: [number, number][] = [];
  for (const c of Array.isArray(parts) ? parts : []) {
    if (typeof c?.latitude === 'number' && typeof c?.longitude === 'number') points.push([round(c.latitude), round(c.longitude)]);
  }
  const lat = typeof g?.lat === 'number' ? g.lat : points[0]?.[0];
  const lon = typeof g?.lon === 'number' ? g.lon : points[0]?.[1];
  if (!Number.isInteger(id) || id <= 0 || !name || typeof lat !== 'number' || typeof lon !== 'number') return null;
  const category = r.category === 'Natural' || r.category === 'Mixed' ? r.category : 'Cultural';
  const ccs = json(r.iso_codes);
  return {
    id,
    name,
    category,
    year: Number(r.date_inscribed) || null,
    danger: r.danger === true || r.danger === 'True',
    ccs: Array.isArray(ccs) ? ccs.filter((c): c is string => typeof c === 'string').map((c) => c.toUpperCase()) : [],
    description: typeof r.short_description_en === 'string' ? r.short_description_en.trim() : '',
    lat: round(lat),
    lon: round(lon),
    points: points.length ? points : [[round(lat), round(lon)]],
  };
}

export class UnescoStore {
  private inflight: Promise<void> | null = null;

  constructor(
    private db: DB,
    private fetchJson: (url: string) => Promise<unknown> = async (url) => {
      const res = await fetch(url, { headers: { 'User-Agent': 'Wandercast/0.1 (local app)' }, signal: AbortSignal.timeout(60_000) });
      if (!res.ok) throw new Error(`UNESCO HTTP ${res.status}`);
      return res.json();
    },
  ) {
    db.exec('CREATE TABLE IF NOT EXISTS unesco_sites (id INTEGER PRIMARY KEY, data TEXT NOT NULL)');
  }

  fetchedAt(): number {
    const row = this.db.prepare("SELECT value FROM seed_state WHERE key = 'unesco_fetched_at'").get() as { value: string } | undefined;
    return row ? Number(row.value) : 0;
  }

  count(): number {
    return (this.db.prepare('SELECT COUNT(*) AS n FROM unesco_sites').get() as { n: number }).n;
  }

  /** Refresh if the stored list is over a month old (deduplicated). */
  ensure(): Promise<void> {
    if (Date.now() - this.fetchedAt() < REFRESH_MS && this.count() > 0) return Promise.resolve();
    this.inflight ??= this.refresh().finally(() => (this.inflight = null));
    return this.inflight;
  }

  private async refresh() {
    try {
      const rows = await this.fetchJson(WHC_EXPORT);
      const sites = (Array.isArray(rows) ? rows : []).map((r) => parseWhcRow(r as Record<string, unknown>)).filter((s): s is UnescoSite => s !== null);
      if (sites.length < 1000) throw new Error(`Unexpected UNESCO export (${sites.length} sites)`);
      const ins = this.db.prepare('INSERT INTO unesco_sites (id, data) VALUES (?, ?)');
      tx(this.db, () => {
        // Replace the whole list: delisted sites go too.
        this.db.exec('DELETE FROM unesco_sites');
        for (const s of sites) ins.run(s.id, JSON.stringify(s));
        this.db.prepare("INSERT OR REPLACE INTO seed_state (key, value) VALUES ('unesco_fetched_at', ?)").run(String(Date.now()));
      });
    } catch (e) {
      // Keep serving the stored copy; only fail when there is nothing stored at all.
      console.warn(`[unesco] ${(e as Error).message}`);
      if (this.count() === 0) throw e;
    }
  }

  sites(): UnescoSite[] {
    return (this.db.prepare('SELECT data FROM unesco_sites ORDER BY id').all() as { data: string }[]).map((r) => JSON.parse(r.data) as UnescoSite);
  }

  handler() {
    return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
      if (new URL(req.url ?? '/', 'http://local').pathname !== '/api/unesco') return next();
      try {
        await this.ensure();
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify({ fetchedAt: this.fetchedAt(), source: SOURCE, sites: this.sites() }));
      } catch (e) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: true, reason: `UNESCO sites unavailable: ${(e as Error).message}` }));
      }
    };
  }
}
