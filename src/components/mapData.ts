// Static data for the world map: country outlines and points, the city markers (direct-flight,
// ferry, via and overland places, then GeoNames cities), climate zones and live hazards.

import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { useEffect, useState } from 'react';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { loadClimateZones, type ClimateZones } from '../lib/climateZones';
import { haversineKm } from '../lib/geo';
import { services } from '../services';
import { loadCities, loadCountryPoints, type CityPoint, type CountryPoint } from '../services/currentWeather';
import { destinationId, landOnly, loadDestinations, loadDirectCities, loadFerryDestinations, type Destination, type DirectCity, type FerryDestination } from '../services/destinations';
import type { Hazard } from '../services/hazards';

export const DIRECT_DEDUPE_KM = 25;

/** A city on the live map; direct-flight cities from SIN come first and are always eligible. */
export type MapCity = CityPoint & { direct?: DirectCity; ferry?: FerryDestination; via?: Destination; /** Overland from Singapore: the place itself when land-only, or the overland option of a flight, ferry or via place. */ land?: Destination; /** A plain city within 10 km of a gateway place (shown only when gateways are hidden). */ nearVia?: boolean };

export interface StaticData {
  shapes: Feature<Geometry, { name: string }>[];
  countries: CountryPoint[];
  /** Direct-flight cities first, then GeoNames cities by weight (minus duplicates of direct ones). */
  cities: MapCity[];
  destinations: Destination[];
  directSource: string;
}

/** The map's city markers: ferry, overland, direct-flight and via places first, then other cities. */
export function buildMapCities(cities: CityPoint[], destinations: Destination[], direct: DirectCity[], ferries: FerryDestination[]): MapCity[] {
  const always = { population: 0, weight: Number.POSITIVE_INFINITY };
  const directCities: MapCity[] = direct.map((c) => ({ id: `dc:${c.code}`, name: c.name, cc: c.cc, lat: c.lat, lon: c.lon, ...always, direct: c }));
  // Ferry destinations (Batam, Bintan, Desaru…) are always shown like direct-flight cities.
  const ferryCities: MapCity[] = ferries.map((f) => ({ id: `fc:${f.code}`, name: f.name, cc: f.cc, lat: f.lat, lon: f.lon, ...always, ferry: f }));
  // Places reached via a direct-flight city (Hoi An via Da Nang…) are also always shown;
  // they give way to the gateway when zoomed out and separate as you zoom in.
  const viaCities: MapCity[] = destinations.filter((d) => d.via).map((d) => ({ id: destinationId(d), name: d.name, cc: d.cc, lat: d.lat, lon: d.lon, ...always, via: d }));
  // Overland places with no flight or ferry of their own (Johor Bahru, Muar…) are always
  // shown too; places that also have a flight keep their marker and gain the overland option.
  const landDests = destinations.filter((d) => d.land);
  const landCities: MapCity[] = landDests.filter(landOnly).map((d) => ({ id: `lc:${d.code}`, name: d.name, cc: d.cc, lat: d.lat, lon: d.lon, ...always, land: d }));
  const withLand = (c: MapCity): MapCity => {
    const d = landDests.find((x) => !landOnly(x) && haversineKm(x.lat, x.lon, c.lat, c.lon) < 25);
    return d ? { ...c, land: d } : c;
  };
  const reachable = [...direct, ...ferries, ...landCities];
  const others: MapCity[] = cities
    .filter((c) => !reachable.some((d) => haversineKm(d.lat, d.lon, c.lat, c.lon) < DIRECT_DEDUPE_KM))
    .map((c) => (viaCities.some((d) => haversineKm(d.lat, d.lon, c.lat, c.lon) < 10) ? { ...c, nearVia: true } : c));
  return [...ferryCities.map(withLand), ...landCities, ...directCities.map(withLand), ...viaCities.map(withLand), ...others];
}

/** Loads the map's static data once; each part reports its own error. */
export function useMapData() {
  const [stat, setStat] = useState<StaticData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [hazards, setHazards] = useState<Hazard[]>([]);
  const [hazardError, setHazardError] = useState<string | null>(null);
  // Climate zones (Sri Lanka's two monsoon sides…); without them countries are coloured whole.
  const [climate, setClimate] = useState<ClimateZones | null>(null);
  useEffect(() => {
    let alive = true;
    Promise.all([import('world-atlas/countries-110m.json'), loadCountryPoints(), loadCities(), loadDestinations(), loadDirectCities(), loadFerryDestinations()])
      .then(([topoModule, countries, cities, destinations, direct, ferries]) => {
        const topo = topoModule.default as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
        const shapes = (feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>).features;
        if (alive) setStat({ shapes, countries, cities: buildMapCities(cities, destinations, direct.cities, ferries.destinations), destinations, directSource: direct.source });
      })
      .catch((e: Error) => alive && setLoadError(e.message));
    loadClimateZones().then((z) => alive && setClimate(z), () => undefined);
    services.hazards
      .getActive()
      .then((h) => alive && setHazards(h))
      .catch((e: Error) => alive && setHazardError(e.message));
    return () => {
      alive = false;
    };
  }, []);
  return { stat, loadError, hazards, hazardError, climate };
}
