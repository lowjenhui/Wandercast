import { describe, expect, it } from 'vitest';
import { sitesElsewhere, sitesNear, siteUrl, type UnescoSite } from './unesco';

const site = (id: number, name: string, points: [number, number][], ccs = ['KR']): UnescoSite => ({
  id,
  name,
  category: 'Cultural',
  year: 1997,
  danger: false,
  ccs,
  description: '',
  lat: points[0][0],
  lon: points[0][1],
  points,
});

const SEOUL = { name: 'Seoul', lat: 37.57, lon: 126.98 };
const palace = site(816, 'Changdeokgung Palace Complex', [[37.5794, 126.991]]);
const hwaseong = site(817, 'Hwaseong Fortress', [[37.2871, 127.0119]]); // ~32 km
// Serial site: one far component, one in the city.
const tombs = site(1319, 'Royal Tombs of the Joseon Dynasty', [[35.0, 129.0], [37.6, 127.0]]);
const jeju = site(1264, 'Jeju Volcanic Island and Lava Tubes', [[33.46, 126.94]]); // ~460 km

describe('sitesNear', () => {
  it('splits sites into in the city and day trips, by nearest component', () => {
    const r = sitesNear([hwaseong, jeju, palace, tombs], SEOUL.lat, SEOUL.lon);
    expect(r.inCity.map((h) => h.site.id)).toEqual([816, 1319]);
    expect(r.dayTrips.map((h) => h.site.id)).toEqual([817]);
    expect(r.dayTrips[0].km).toBeGreaterThan(25);
    expect(r.dayTrips[0].km).toBeLessThan(40);
  });
});

describe('sitesElsewhere', () => {
  it('lists a country’s sites beyond day-trip reach of every place, with the nearest place', () => {
    const r = sitesElsewhere([palace, hwaseong, jeju, site(1, 'Elsewhere', [[0, 0]], ['FR'])], 'KR', [SEOUL]);
    expect(r.map((e) => e.site.id)).toEqual([1264]);
    expect(r[0].nearest?.name).toBe('Seoul');
    expect(r[0].nearest!.km).toBeGreaterThan(400);
  });
  it('lists every site when the country has no places', () => {
    expect(sitesElsewhere([palace, jeju], 'KR', []).map((e) => e.nearest)).toEqual([null, null]);
  });
});

it('links to the UNESCO page', () => expect(siteUrl(palace)).toBe('https://whc.unesco.org/en/list/816'));
