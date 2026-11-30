import { describe, expect, it } from 'vitest';
import { openDb } from './db';
import { parseWhcRow, UnescoStore } from './unesco';

// Shaped like the data.unesco.org whc001 JSON export (nested fields arrive as strings or objects).
const row = (id: number, extra: Record<string, unknown> = {}) => ({
  id_no: String(id),
  name_en: `Site ${id}`,
  short_description_en: 'A short description.',
  category: 'Natural',
  date_inscribed: '1994',
  danger: 'False',
  iso_codes: '["vn"]',
  geo_point_2d: { lat: 20.9, lon: 107.1 },
  components_list: '[{"name": "Part", "latitude": 20.91234567, "longitude": 107.18765432}]',
  ...extra,
});

describe('parseWhcRow', () => {
  it('reads the export fields', () => {
    expect(parseWhcRow(row(672))).toEqual({
      id: 672,
      name: 'Site 672',
      category: 'Natural',
      year: 1994,
      danger: false,
      ccs: ['VN'],
      description: 'A short description.',
      lat: 20.9,
      lon: 107.1,
      points: [[20.9123, 107.1877]],
    });
  });
  it('falls back to the centre point and skips rows without coordinates', () => {
    expect(parseWhcRow(row(1, { components_list: '[]', danger: 'True', category: 'Something' }))).toMatchObject({ points: [[20.9, 107.1]], danger: true, category: 'Cultural' });
    expect(parseWhcRow(row(2, { components_list: null, geo_point_2d: null }))).toBeNull();
    expect(parseWhcRow(row(3, { id_no: 'None' }))).toBeNull();
  });
});

describe('UnescoStore', () => {
  it('stores the list and serves the stored copy when a refresh fails', async () => {
    const db = openDb(':memory:');
    let fail = false;
    const store = new UnescoStore(db, async () => {
      if (fail) throw new Error('down');
      return Array.from({ length: 1200 }, (_, i) => row(i + 1));
    });
    await store.ensure();
    expect(store.sites()).toHaveLength(1200);
    fail = true;
    db.prepare("UPDATE seed_state SET value = '0' WHERE key = 'unesco_fetched_at'").run();
    await store.ensure();
    expect(store.count()).toBe(1200);
  });
  it('rejects a suspiciously short export', async () => {
    const store = new UnescoStore(openDb(':memory:'), async () => [row(1)]);
    await expect(store.ensure()).rejects.toThrow(/Unexpected/);
  });
});
