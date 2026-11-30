import { describe, expect, it } from 'vitest';
import type { CityPoint } from '../services/currentWeather';
import type { Destination, DirectCity, FerryDestination } from '../services/destinations';
import { buildMapCities } from './mapData';

const city = (id: string, name: string, lat: number, lon: number): CityPoint => ({ id, name, cc: 'XX', lat, lon, population: 1e6, weight: 1e6 });

describe('map city markers', () => {
  it('lists reachable places first, gives flight cities their overland option and drops duplicate plain cities', () => {
    const direct = [{ code: 'KUL', name: 'Kuala Lumpur', cc: 'MY', country: 'Malaysia', lat: 3.14, lon: 101.69, airports: ['KUL'], airlines: ['SQ'] }] as DirectCity[];
    const ferries = [{ code: 'BTH', name: 'Batam', cc: 'ID', country: 'Indonesia', lat: 1.13, lon: 104.05 }] as FerryDestination[];
    const dests = [
      { name: 'Kuala Lumpur', cc: 'MY', code: 'KUL', lat: 3.14, lon: 101.69, land: {} },
      { name: 'Muar', cc: 'MY', code: 'LAND-MUAR', lat: 2.04, lon: 102.57, land: {} },
      { name: 'Hoi An', cc: 'VN', code: 'DAD', lat: 15.88, lon: 108.33, via: {} },
    ] as Destination[];
    const plain = [city('g1', 'Kuala Lumpur', 3.15, 101.7), city('g2', 'Hội An town', 15.9, 108.33), city('g3', 'Lima', -12.05, -77.04)];

    const out = buildMapCities(plain, dests, direct, ferries);
    expect(out.map((c) => c.via?.name ?? c.id)).toEqual(['fc:BTH', 'lc:LAND-MUAR', 'dc:KUL', 'Hoi An', 'g2', 'g3']);
    expect(out.find((c) => c.id === 'dc:KUL')?.land?.name).toBe('Kuala Lumpur'); // also reached by coach
    expect(out.find((c) => c.id === 'g2')?.nearVia).toBe(true);
    expect(out.some((c) => c.id === 'g1')).toBe(false); // duplicate of the direct-flight marker
  });
});
