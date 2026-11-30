# Spec: UNESCO World Heritage

Design and the user's decisions: [`docs/design/unesco-heritage.md`](../design/unesco-heritage.md).
Items marked **(agreed, not built)** describe the flat-list layout. Everything else is built.

## Data

- **Source:** `https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/exports/json`, UNESCO World Heritage Centre, CC BY-SA 4.0.
- **Server:** `server/unesco.ts`, `UnescoStore`, wired into `server/plugin.ts`.
  - **Storage:** the `unesco_sites` SQLite table (`id`, `data` JSON) plus `seed_state.unesco_fetched_at`.
  - **Refresh:** at most every 30 days. The whole list is replaced, so delisted sites go too.
  - **Sanity check:** an export with fewer than 1,000 valid sites is rejected.
  - **Failure:** if a refresh fails, the stored copy keeps being served. The request fails only when nothing is stored.
- **Endpoint:** `GET /api/unesco` returns `{ fetchedAt, source: { name, url, licence }, sites: UnescoSite[] }`, or 502 when there's no stored copy.
- **Parsing (`parseWhcRow`):**
  - A row is skipped when it has no numeric `id_no`, no name, or no coordinates.
  - Component coordinates are rounded to 4 decimal places.
  - A site with no components falls back to `geo_point_2d`.
  - An unknown category counts as Cultural.
  - On 23 Oct the export gave 1,271 usable sites; 2 had no coordinates.
- **Client:** `src/services/unesco.ts`.
  - `loadUnesco()` is shared by all callers, and a failure isn't cached.
  - `useUnesco(enabled)` returns null while loading or until it's enabled.
- **Links:** each site links to `https://whc.unesco.org/en/list/{id}`. The app never fetches from that site.

## Matching (`src/lib/unesco.ts`)

- **Distance:** a place's distance to a site is the distance to the site's **nearest component** (haversine). This lets serial sites match a city that holds one of their parts.
- **In the city:** within `IN_CITY_KM` = 25 km. These sites are counted on the chip.
- **Day trips:** within `DAY_TRIP_KM` = 100 km (and over 25 km). They're listed but not counted.
- **Order:** both lists run nearest first, then by name.
- **Elsewhere (`sitesElsewhere`):**
  - A country's sites that are more than 100 km from **every** library place in that country, with the nearest of those places.
  - A site that crosses borders counts for each of its countries.
  - A country with no library places lists all its sites, with no nearest place.
- **Tests:** `src/lib/unesco.test.ts` (matching) and `server/unesco.test.ts` (parsing, store, fallback).

## Weather library (`WeatherLibrary.tsx`)

- **Chip:** a neutral chip (`.heritage-chip`) in the Place cell.
  - It reads "🏛 N" when the place has sites in the city, or "🚌 N day trips" when it only has day trips. A place with neither gets no chip.
  - It's a button that opens and closes the expanded row. Its `aria-label` says, for example, "4 UNESCO World Heritage sites in Seoul".
  - Open rows aren't remembered between visits.
- **Expanded row, built today:** a grey panel holding:
  - the "🏛 In <place>" heading;
  - the first 2 sites in full, with a 3-line description, "More" only when the text is cut off, and "UNESCO page ↗";
  - "Also:" followed by the remaining site names (click a name to open it);
  - a "🚌 Day trips" section;
  - the credit line.
- **Expanded row (agreed, not built):**
  - **No panel or heading:** no grey panel and no heading box. The row starts in the Place column, aligned with the place name.
  - **Every in-city site the same way:** a title line (name · category · year · km · "UNESCO ↗", plus a red "In danger" badge where it applies), then a 2-line description with "More" only when the text is cut off.
  - **Dividers:** a hairline between sites.
  - **Day trips:** one line, "🚌 Day trips: Name 33 km · Name 53 km". Clicking a name opens its description under that line.
  - **Credit:** at the end of the day-trips line, or on its own small line when there are no day trips.
  - **Spacing:** a little space above the list, more below, then the row's normal divider.
- **Filter:** "UNESCO: Any / 🏛 Has UNESCO sites" in the Filters panel. When it's on, it shows as a ✕ chip. It's saved in `wandercast.library.v2` as `unesco`, and keeps only places with at least one site in the city.
- **Sort:** "🏛 Most UNESCO sites" orders by in-city count, then nearest, then name.
- **Group by Country:**
  - The heading gets a "🏛 N more in <country> ›" link on the right, in grey. It opens a row with that country's elsewhere list.
  - Each entry shows the site's name, its category and year, "N km from <place>", and "🗺 Show on map".
  - **(agreed, not built)** The list uses the same flat layout: title line, 2-line description and dividers.

## Map (`WorldWeatherMap.tsx`)

- **Toggle:** a "🏛 UNESCO" button beside the 🎈 Wander list toggle. It's off by default and remembered in `wandercast.mapUnesco`. The site list loads the first time the layer is turned on.
- **Markers:**
  - Sites on screen show as a small teal dot below 3× zoom and as a 🏛 glyph from 3× zoom.
  - They're hidden in rainfall mode.
  - A pinned site stays pinned across view changes.
- **Hover:** the site's name with "UNESCO World Heritage · click for details".
- **Popover** (`SiteDetails` in `Heritage.tsx`) shows:
  - the countries' flags, the country name, category and year, and "In danger" where it applies;
  - a 3-line description and "UNESCO page ↗";
  - "Nearest library place: X, N km";
  - the credit line.
- **Add to library:**
  - Shown when no library place is within 100 km.
  - The new place is named after the nearest map city within 40 km, or the site's short name.
  - It queues the site's coordinates through `POST /api/library/download`.
  - Once queued, it reads "✓ <name> is queued: find it in the Weather library".
- **Show on map:** the library's "Show on map" goes back to the planner and passes a site request to the map. The map turns the layer on, centres on the site at 6× zoom or more, and pins it.

## Sunny windows (`BestTime.tsx`)

- **Card:** `HeritageCard` sits directly under the weather story card, titled "🏛 World Heritage around <place>".
  - Two neutral chips show "N in the city" and "🚌 N day trips".
  - The list underneath is the same as in the library.
  - The card isn't shown when there's nothing within 100 km.

## Not in scope

- Ranking or ratings never use UNESCO data.
- No site photos.
- No other languages: English only.
