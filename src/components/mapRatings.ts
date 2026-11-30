// What the world map asks for and how it rates each country and climate zone, per view:
// "Right now" (current weather from services.current) and "Your dates" (the trip outlook).

import { useEffect, useMemo } from 'react';
import { classifyCurrent, type Classified, type ConditionClass } from '../lib/currentConditions';
import { rateOutlook, RATING_CLASS } from '../lib/outlook';
import type { Suitability } from '../lib/weatherAnalysis';
import { services } from '../services';
import type { CityPoint, CountryPoint } from '../services/currentWeather';
import { destinationId, type Destination } from '../services/destinations';
import type { Hazard } from '../services/hazards';
import type { OutlookPlan, TripOutlook } from '../services/tripOutlook';
import type { PointData, PointRequest, PointStore } from '../services/weatherStore';
import type { Place, SeasonalRisk } from '../types';
import type { MapCity, StaticData } from './mapData';

export const countryId = (p: CountryPoint) => `c:${p.ccn3}`;

/** Each climate zone's city, as a destination (dates view) and as a map city ("Right now"). */
export type ZonePoints = Map<string, { dest: Destination; city: CityPoint }>;

export interface Evaluated {
  data: PointData;
  cls: Classified;
}

export interface DatesEval {
  outlook: TripOutlook | null | undefined;
  /** Set while the place's history isn't stored yet. */
  pending?: TripOutlook;
  suitability: Suitability | null;
  cls: ConditionClass | null;
  risks: SeasonalRisk[];
}

export function evaluate(data: PointData | null | undefined, hazards: Hazard[], lat: number, lon: number): Evaluated | null {
  if (!data?.weather) return null;
  return { data, cls: classifyCurrent(data.weather, data.aq, hazards, { lat, lon }) };
}

export function evaluateDates(raw: TripOutlook | null | undefined, cc: string, lat: number, lon: number, months: number[]): DatesEval {
  const risks = services.risks.risksFor({ countryCode: cc, latitude: lat, longitude: lon } as Place, months);
  // Not stored yet (fewer than 3 of 5 years): shown as "no data" until the background fills it.
  const o = raw?.pending ? null : raw;
  const suitability = o ? rateOutlook(o, risks) : null;
  return { outlook: o, pending: raw?.pending ? raw : undefined, suitability, cls: suitability ? RATING_CLASS[suitability.rating] : null, risks };
}

type NowStore = typeof services.current;

/** "Right now": each country's and zone's rating, and when the data shown was loaded. */
export function useNowRatings(store: NowStore, version: number, stat: StaticData | null, zonePoints: ZonePoints, hazards: Hazard[]) {
  const nowEval = useMemo(() => {
    const m = new Map<string, Evaluated | null>();
    stat?.countries.forEach((c) => m.set(c.ccn3, evaluate(store.get(countryId(c)), hazards, c.lat, c.lon)));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stat, version, hazards]);

  const nowZoneEval = useMemo(() => {
    const m = new Map<string, Evaluated | null>();
    zonePoints.forEach(({ city }, id) => m.set(id, evaluate(store.get(city.id), hazards, city.lat, city.lon)));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zonePoints, version, hazards]);

  // When the "Right now" data shown was loaded (newest and oldest across countries).
  const loaded = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    let snapshot = false;
    stat?.countries.forEach((c) => {
      const w = store.get(countryId(c))?.weather;
      if (!w?.loadedAt) return;
      min = Math.min(min, w.loadedAt);
      max = Math.max(max, w.loadedAt);
      snapshot ||= Boolean(w.snapshot);
    });
    return max > 0 ? { min, max, snapshot } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stat, version]);

  return { nowEval, nowZoneEval, loaded };
}

/** "Your dates": each country's and zone's rating for the trip (empty while the view is off). */
export function useDatesRatings(oStore: PointStore<TripOutlook>, oVersion: number, dates: boolean, stat: StaticData | null, zonePoints: ZonePoints, tripMonths: number[]) {
  const datesEval = useMemo(() => {
    const m = new Map<string, DatesEval>();
    if (dates) stat?.countries.forEach((c) => m.set(c.ccn3, evaluateDates(oStore.get(countryId(c)), c.cc, c.lat, c.lon, tripMonths)));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stat, oVersion, dates, oStore, tripMonths]);

  const datesZoneEval = useMemo(() => {
    const m = new Map<string, DatesEval>();
    if (dates) zonePoints.forEach(({ dest }, id) => m.set(id, evaluateDates(oStore.get(destinationId(dest)), dest.cc, dest.lat, dest.lon, tripMonths)));
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zonePoints, oVersion, dates, oStore, tripMonths]);

  return { datesEval, datesZoneEval };
}

/**
 * Asks the active view's store for what's on screen (debounced 350 ms). "Right now" also loads
 * every country in the background; "Your dates" history costs a call per year per place, so it
 * only asks for what's visible. Climate-zone cities colour whole regions, so they always load.
 */
export function useOnScreenRequests(o: {
  stat: StaticData | null;
  /** Off in the rainfall map, which needs no weather. */
  enabled: boolean;
  dates: boolean;
  plan: OutlookPlan | undefined;
  store: NowStore;
  oStore: PointStore<TripOutlook>;
  zonePoints: ZonePoints;
  visibleCities: { city: MapCity }[];
  visibleDests: { dest: Destination }[];
  /** Whether a point is on screen now (changes with every pan and zoom). */
  visibleAt: (lat: number, lon: number) => boolean;
  /** Bumped by Reload, to ask again. */
  reloadKey: number;
}) {
  const { stat, enabled, dates, plan, store, oStore, zonePoints, visibleCities, visibleDests, visibleAt, reloadKey } = o;
  useEffect(() => {
    if (!stat || !enabled) return;
    const id = window.setTimeout(() => {
      const pt = (id: string, p: { lat: number; lon: number }): PointRequest => ({ id, lat: p.lat, lon: p.lon });
      const vis = stat.countries.filter((c) => visibleAt(c.lat, c.lon)).map((c) => pt(countryId(c), c));
      const zonePts = [...zonePoints.values()];
      if (dates) {
        if (plan?.basis === 'none') return;
        oStore.request([...visibleDests.map(({ dest }) => pt(destinationId(dest), dest)), ...vis, ...zonePts.map(({ dest }) => pt(destinationId(dest), dest))]);
      } else {
        store.request([...stat.countries.map((c) => pt(countryId(c), c)), ...zonePts.map(({ city }) => pt(city.id, city))]);
        store.request([...visibleCities.map(({ city }) => pt(city.id, city)), ...vis]);
      }
    }, 350);
    return () => window.clearTimeout(id);
  }, [stat, visibleAt, visibleCities, visibleDests, store, oStore, dates, plan, reloadKey, enabled, zonePoints]);
}
