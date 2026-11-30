import { describe, expect, it } from 'vitest';
import type { TripOutlook } from '../services/tripOutlook';
import { evaluateDates } from './mapRatings';

const outlook: TripOutlook = { basis: 'typical', tripDays: 5, sampleDays: 25, years: 5, wetDays: 0.4, totalRainMm: 3, heavyDays: 0, tMaxC: 27, tMinC: 19, rhPct: 60 };

describe('dates view ratings', () => {
  it('rates a stored outlook and shows a place still waiting for history as no data', () => {
    const rated = evaluateDates(outlook, 'JP', 35.68, 139.69, [11]);
    expect(rated.suitability).not.toBeNull();
    expect(rated.cls).not.toBeNull();
    const waiting = evaluateDates({ ...outlook, pending: true }, 'JP', 35.68, 139.69, [11]);
    expect(waiting).toMatchObject({ outlook: null, suitability: null, cls: null });
    expect(waiting.pending?.pending).toBe(true);
  });
});
