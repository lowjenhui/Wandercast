import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { DAY_TRIP_KM, siteKm, sitesNear, siteUrl, type Elsewhere, type SiteHit, type SitesNear, type UnescoSite } from '../lib/unesco';
import { flagOf } from '../lib/regions';
import { getLibrary, requestDownload, type LibraryPlace } from '../services/library';
import { useUnesco } from '../services/unesco';

/** In-city sites shown in full before the rest are listed by name. */
const FULL = 2;

const km = (n: number) => `${n < 1 ? '<1' : Math.round(n)} km`;
const meta = (s: UnescoSite) => [s.category, s.year].filter(Boolean).join(' · ');

export function HeritageCredit() {
  return (
    <p className="heritage-credit">
      Site data:{' '}
      <a href="https://data.unesco.org/explore/dataset/whc001/" target="_blank" rel="noreferrer">
        UNESCO World Heritage Centre
      </a>
      , CC BY-SA 4.0
    </p>
  );
}

/** One site: name, category, year and distance, a 3-line description with More, and its UNESCO page. */
function SiteEntry({ hit }: { hit: SiteHit }) {
  const [more, setMore] = useState(false);
  // "More" only when the 3-line clamp actually cuts the description off.
  const [clipped, setClipped] = useState(false);
  const desc = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const el = desc.current;
    if (el && !more) setClipped(el.scrollHeight > el.clientHeight + 1);
  }, [more, hit.site.description]);
  const s = hit.site;
  return (
    <div className="heritage-site">
      <div>
        <strong>{s.name}</strong>{' '}
        <span className="small muted">
          · {meta(s)} · {km(hit.km)}
        </span>
        {s.danger && (
          <>
            {' '}
            <span className="badge tone-critical lib-badge" title="On UNESCO's List of World Heritage in Danger">
              In danger
            </span>
          </>
        )}
      </div>
      {s.description && (
        <p ref={desc} className={`heritage-desc${more ? ' open' : ''}`}>
          {s.description}
        </p>
      )}
      <div className="small">
        {(clipped || more) && (
          <>
            <button type="button" className="link-button small" aria-expanded={more} onClick={() => setMore(!more)}>
              {more ? 'Less' : 'More'}
            </button>
            <span className="muted"> · </span>
          </>
        )}
        <a href={siteUrl(s)} target="_blank" rel="noreferrer">
          UNESCO page ↗
        </a>
      </div>
    </div>
  );
}

/** The sites in a place (the first few in full, the rest by name) and its day trips. */
export function HeritageList({ name, near }: { name: string; near: SitesNear }) {
  const [opened, setOpened] = useState<number[]>([]);
  const full = near.inCity.filter((h, i) => i < FULL || opened.includes(h.site.id));
  const rest = near.inCity.filter((h) => !full.includes(h));
  return (
    <div className="heritage">
      {near.inCity.length > 0 && (
        <>
          <h4 className="heritage-h">
            🏛 In {name}{' '}
            <span className="heritage-sub">
              · {near.inCity.length} World Heritage site{near.inCity.length === 1 ? '' : 's'}
            </span>
          </h4>
          {full.map((h) => (
            <SiteEntry key={h.site.id} hit={h} />
          ))}
          {rest.length > 0 && (
            <p className="heritage-site small secondary">
              Also:{' '}
              {rest.map((h, i) => (
                <span key={h.site.id}>
                  {i > 0 && ' · '}
                  <button type="button" className="link-button small" onClick={() => setOpened([...opened, h.site.id])}>
                    {h.site.name}
                  </button>{' '}
                  {km(h.km)}
                </span>
              ))}
            </p>
          )}
        </>
      )}
      {near.dayTrips.length > 0 && (
        <>
          <h4 className={`heritage-h${near.inCity.length ? ' trips' : ''}`}>
            🚌 Day trips <span className="heritage-sub">· not counted</span>
          </h4>
          {near.dayTrips.map((h) => (
            <SiteEntry key={h.site.id} hit={h} />
          ))}
        </>
      )}
      <HeritageCredit />
    </div>
  );
}

/** A group heading's "more in <country>" list: sites that aren't near any library place. */
export function ElsewhereList({ country, items, onShowOnMap }: { country: string; items: Elsewhere[]; onShowOnMap?: (s: UnescoSite) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="heritage heritage-elsewhere">
      <h4 className="heritage-h">
        🏛 Elsewhere in {country} <span className="heritage-sub">· more than {DAY_TRIP_KM} km from your places</span>
      </h4>
      <div className="heritage-grid">
        {items.map(({ site, nearest }) => (
          <div key={site.id} className="heritage-row">
            <button type="button" className="link-button heritage-name" aria-expanded={open === site.id} onClick={() => setOpen(open === site.id ? null : site.id)}>
              {site.name}
            </button>
            <span className="small muted">
              {meta(site)}
              {nearest ? ` · ${km(nearest.km)} from ${nearest.name}` : ''}
            </span>
            {onShowOnMap ? (
              <button type="button" className="link-button small" onClick={() => onShowOnMap(site)}>
                🗺 Show on map
              </button>
            ) : (
              <span />
            )}
            {open === site.id && (
              <div className="heritage-row-open">
                <SiteEntry hit={{ site, km: nearest?.km ?? 0 }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <HeritageCredit />
    </div>
  );
}

/** Sunny windows: World Heritage around a place (nothing when there's none within day-trip reach). */
export function HeritageCard({ name, lat, lon }: { name: string; lat: number; lon: number }) {
  const sites = useUnesco();
  const near = useMemo(() => (sites ? sitesNear(sites, lat, lon) : null), [sites, lat, lon]);
  if (!near || (!near.inCity.length && !near.dayTrips.length)) return null;
  return (
    <section className="card" aria-labelledby="heritage-h">
      <div className="card-head">
        <h2 id="heritage-h">🏛 World Heritage around {name}</h2>
        <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {near.inCity.length > 0 && <span className="badge heritage-chip">{near.inCity.length} in the city</span>}
          {near.dayTrips.length > 0 && (
            <span className="badge heritage-chip">
              🚌 {near.dayTrips.length} day trip{near.dayTrips.length === 1 ? '' : 's'}
            </span>
          )}
        </span>
      </div>
      <HeritageList name={name} near={near} />
    </section>
  );
}

/** A short place name for a site: its name up to the first comma, dash or bracket. */
const shortName = (s: UnescoSite) => s.name.split(/,| - | – |\(|:/)[0].trim();

/**
 * Map popover (or hover tooltip, compact) for a site: what it is, its UNESCO page, the nearest
 * library place and, when that's beyond day-trip reach, "Add to library" (queues weather history
 * for the site, named after the nearest map town within 40 km).
 */
export function SiteDetails({ site, compact, town, countryName }: { site: UnescoSite; compact: boolean; town: string | null; countryName?: string }) {
  const [places, setPlaces] = useState<LibraryPlace[] | null>(null);
  const [state, setState] = useState<'idle' | 'adding' | 'added' | string>('idle');
  useEffect(() => {
    if (compact) return;
    let live = true;
    getLibrary().then(
      (l) => live && setPlaces(l.places),
      () => live && setPlaces([]),
    );
    return () => {
      live = false;
    };
  }, [compact, site.id]);
  const nearest = useMemo(() => {
    let best: { name: string; km: number } | null = null;
    for (const p of places ?? []) {
      const km = siteKm(site, p.lat, p.lon);
      if (!best || km < best.km) best = { name: p.name, km };
    }
    return best;
  }, [places, site]);
  const name = town ?? shortName(site);
  const add = async () => {
    setState('adding');
    try {
      await requestDownload({ name, country: countryName ?? '', cc: site.ccs[0] ?? '', lat: site.lat, lon: site.lon, code: null });
      setState('added');
    } catch (e) {
      setState((e as Error).message);
    }
  };
  return (
    <div className="heritage-pop">
      <div className="small muted">
        {site.ccs.map(flagOf).join(' ')} {countryName ? `${countryName} · ` : ''}
        {meta(site)}
        {site.danger && ' · In danger'}
      </div>
      {compact ? (
        <div className="small muted">UNESCO World Heritage · click for details</div>
      ) : (
        <>
          {site.description && <p className="heritage-desc">{site.description}</p>}
          <a className="small" href={siteUrl(site)} target="_blank" rel="noreferrer">
            UNESCO page ↗
          </a>
          {nearest && (
            <p className="small secondary" style={{ margin: '6px 0 0' }}>
              Nearest library place: <strong>{nearest.name}</strong>, {km(nearest.km)}
            </p>
          )}
          {places && (!nearest || nearest.km > DAY_TRIP_KM) && site.ccs.length > 0 && (
            <div style={{ marginTop: 8 }}>
              {state === 'added' ? (
                <span className="small">✓ {name} is queued: find it in the Weather library.</span>
              ) : (
                <button type="button" className="small primary" disabled={state === 'adding'} onClick={() => void add()}>
                  {state === 'adding' ? 'Adding…' : `+ Add ${name} to library`}
                </button>
              )}
              {state !== 'idle' && state !== 'adding' && state !== 'added' && <p className="small error-text">{name} couldn't be added: {state}</p>}
            </div>
          )}
          <HeritageCredit />
        </>
      )}
    </div>
  );
}
