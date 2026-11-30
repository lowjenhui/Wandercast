# Spec: Weather library as a bucket list

Design and the user's decisions: [`docs/design/weather-library.md`](../design/weather-library.md). UNESCO parts: [`unesco-heritage.md`](unesco-heritage.md).

## Data

- **`GET /api/library`** (`server/sunnyWindows.ts`, `libraryList`) returns every place with stored history.
  - Each place has `months`: 12 ratings (January first) or null, from `monthRatings` in `src/lib/monthRatings.ts`.
  - **Rating:** each calendar month is scored with `scoreSuitability` plus curated seasonal risks, the same scoring as Sunny windows. It uses complete months only, and at least 3 years (`MONTH_MIN_YEARS`).
  - **Aggregates:** one SQL pass over `era5_daily` groups by place and year-month. It and the per-year count scan are cached until the data changes: the cache key is SQLite's `PRAGMA data_version` (writes from other connections, e.g. the Copernicus import) plus `total_changes()` (this process's writes). Any write on the shared connection, such as a forecast refresh, also triggers a rescan.
  - **Whole response:** cached for 2 minutes (`LIBRARY_TTL_MS`). Queuing a download clears the cache. A finished download year doesn't, so the poll doesn't rescan.
  - **Duplicates:** places with the same name and country within 30 km are merged (`dedupeByName`), keeping the saved one, then more years, then download order.
- **Wander list:** `GET` / `PUT /api/settings/wander` (`server/savedRanges.ts`), stored in `app_settings.wander_list`.
  - Up to 500 places, each `{ name, country, cc, lat, lon }`. A place without a name or with bad coordinates is a 400.
  - **Client:** `src/services/wander.ts`. One shared copy for all components (`useWanderList`). `toggleWander` updates at once and undoes the change if saving fails.
  - **Matching:** a point is on the list within 15 km (`onWanderList`).
- **Regions:** `src/lib/regions.ts`. A country code maps to one of 9 regions; unknown codes go under "Other places". `flagOf` gives the flag emoji.
- **Getting there:** `gettingThere` in `src/services/travelOptions.ts` returns the kind (direct, connection, via, ferry, overland), door-to-door hours and a label.

## Library page (`src/components/WeatherLibrary.tsx`)

- **Columns:** 🎈 · Place (★ saved, country, MFA badge, ⚠ Recent alert, 🏛 UNESCO chip) · Getting there · Best months · Next good spell · action.
- **Best months:** 12 cells in the `--bt-*` palette, with this month outlined. Below them, "Best Dec–Feb" (Pleasant months, else Generally pleasant ones), "No standout month", or the readiness note.
- **Colour key:** in an ⓘ popover on the header, shown on hover or focus.
- **Next good spell:** "Good now", "From Nov" (the next Pleasant or Generally pleasant month), or "—".
- **Action:** "☀ Sunny windows" for ready places; otherwise "Download", unless the place is already queued.
- **Controls:**
  - **Show:** All · 🎈 Wander list · Ready · Partial · Saved and queued.
  - **Group:** Region · Country · Getting there · Flight time · none.
  - **Sort:** Nearest first · 🎈 Wander list first · 🏛 Most UNESCO sites · Driest in a month (with a month picker) · Download order · Most years · Name.
- **Filters panel:** Region, Getting there, Travel time (≤2, 2–4, 4–7, 7 h+), Good in a month, MFA advice, Recent alerts.
  - Active filters show as ✕ chips; the button shows their count.
  - "Defer all travel" is hidden by default and noted as "… are hidden (N) · Show".
- **Groups:** fold with the heading button, or Collapse all / Expand all. A folded heading keeps its place count and 🎈 count.
- **Remembered** in localStorage (`wandercast.library.v2`): show, group, sort and month, filters, folded groups and whether the panel is open.
- **Paging:** 50 rows, then "Show more".
- **Phone:** the Getting there column is hidden under 760 px.

## Elsewhere

- **Map** (`src/components/WorldWeatherMap.tsx`):
  - **Pill:** "🎈 Wander list" in the map controls, shown in every view, off by default, remembered in `wandercast.mapWanderOnly`.
  - **On:** only wander-list cities and destinations are drawn, each with a 🎈. If the list is empty, a line points to the library.
  - **Popovers:** "🎈 On your wander list" shows whether or not the filter is on.
- **Sunny picks** (`src/components/Suggestions.tsx`): a "🎈 Wander list" tag. Ranking is unchanged.

## Tests

- `src/lib/monthRatings.test.ts`: complete months only, best-month labels across the new year, next good month, regions.
- `server/sunnyWindows.test.ts`: `dedupeByName`.
- `server/tripArchive.test.ts`: wander list store and validation.
