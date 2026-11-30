// UNESCO World Heritage sites near a place: "in the city" (counted) and day trips (listed only).
// Distances are to a site's nearest component, so serial sites (Le Corbusier's works, the Royal
// Tombs of the Joseon Dynasty…) match the city holding one of their parts.

import { haversineKm } from './geo';

export const IN_CITY_KM = 25;
export const DAY_TRIP_KM = 100;

export interface UnescoSite {
  /** UNESCO's id_no: the page is whc.unesco.org/en/list/{id}. */
  id: number;
  name: string;
  category: 'Cultural' | 'Natural' | 'Mixed';
  year: number | null;
  danger: boolean;
  /** ISO 3166-1 alpha-2, upper case (several for transboundary sites). */
  ccs: string[];
  description: string;
  lat: number;
  lon: number;
  /** [lat, lon] of each component (at least one). */
  points: [number, number][];
}

export interface SiteHit {
  site: UnescoSite;
  km: number;
}

export interface SitesNear {
  inCity: SiteHit[];
  dayTrips: SiteHit[];
}

export const siteUrl = (s: Pick<UnescoSite, 'id'>) => `https://whc.unesco.org/en/list/${s.id}`;

/** Distance from a point to a site's nearest component, or Infinity when clearly beyond `maxKm`. */
export function siteKm(s: UnescoSite, lat: number, lon: number, maxKm = Infinity): number {
  // 1° of latitude is about 111 km: skip components that can't be within reach.
  const latSlack = maxKm / 111 + 0.01;
  let best = Infinity;
  for (const [a, b] of s.points) {
    if (Math.abs(a - lat) > latSlack) continue;
    const km = haversineKm(lat, lon, a, b);
    if (km < best) best = km;
  }
  return best;
}

/** Sites within IN_CITY_KM (in the city) and DAY_TRIP_KM (day trips) of a place, nearest first. */
export function sitesNear(sites: UnescoSite[], lat: number, lon: number): SitesNear {
  const inCity: SiteHit[] = [];
  const dayTrips: SiteHit[] = [];
  for (const site of sites) {
    const km = siteKm(site, lat, lon, DAY_TRIP_KM);
    if (km <= IN_CITY_KM) inCity.push({ site, km });
    else if (km <= DAY_TRIP_KM) dayTrips.push({ site, km });
  }
  const byKm = (a: SiteHit, b: SiteHit) => a.km - b.km || a.site.name.localeCompare(b.site.name);
  return { inCity: inCity.sort(byKm), dayTrips: dayTrips.sort(byKm) };
}

export interface Elsewhere {
  site: UnescoSite;
  /** The nearest of the given places, and how far it is. */
  nearest: { name: string; km: number } | null;
}

/**
 * A country's sites more than DAY_TRIP_KM from every given place (so not listed under any of
 * them), nearest-to-a-place first. Transboundary sites count for each of their countries.
 */
export function sitesElsewhere(sites: UnescoSite[], cc: string, places: { name: string; lat: number; lon: number }[]): Elsewhere[] {
  const out: Elsewhere[] = [];
  for (const site of sites) {
    if (!site.ccs.includes(cc)) continue;
    let nearest: Elsewhere['nearest'] = null;
    for (const p of places) {
      const km = siteKm(site, p.lat, p.lon);
      if (!nearest || km < nearest.km) nearest = { name: p.name, km };
    }
    if (!nearest || nearest.km > DAY_TRIP_KM) out.push({ site, nearest });
  }
  return out.sort((a, b) => (a.nearest?.km ?? Infinity) - (b.nearest?.km ?? Infinity) || a.site.name.localeCompare(b.site.name));
}
