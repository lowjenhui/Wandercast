# Spec: Recent rain vs normal, and trip-odds wording

Design and the user's decisions: [`docs/design/recent-rain.md`](../design/recent-rain.md). Everything here is built.

## Data

- **Recent days** (`server/recentRain.ts`, `RecentRainStore.daily`): ERA5 (`era5_daily`) where stored, then `forecast_daily` for the days after it. Both snap to the nearest stored place with `WeatherCache.resolve`.
- **Forecast past days** (`server/weatherCache.ts`): each forecast fetch sends `past_days=FORECAST_PAST_DAYS` (12). 12 + 16 days is still 2 units. `pruneExpired` keeps forecast days for `FORECAST_KEEP_DAYS` (35) instead of 2.
- **Normal:** the same calendar days in each of the past 10 years of ERA5 (`shiftYears`). A year counts only when ≥27 of its 30 days are stored, and at least 5 years are needed.
- **A place is left out** (null) when fewer than 27 of the last 30 days are stored, or there are fewer than 5 usable years.
- **Partial windows** are scaled to full length: a 7-day sum with 6 days stored is multiplied by 7/6.

## Levels (`src/lib/recentRain.ts`)

- `recentRainLevel`: `'usual' | 'wetter' | 'much-wetter'`.
  - `usual` whenever `normal30 < MIN_NORMAL_30_MM` (30 mm).
  - The 7-day ratio counts only when `mm7 ≥ MIN_RAIN_7_MM` (30 mm).
  - `much-wetter`: 30-day ratio ≥2 or 7-day ratio ≥3. `wetter`: ≥1.5 or ≥2.
- `timesNormal(mm, normal)` formats "1.6×" (one decimal below 10×), or null when the normal is 0.
- Labels: About usual, Wetter than usual, Much wetter than usual.

## Endpoint

- `GET /api/recent-rain`: `{ end, places: RecentRain[] }` for every place with ERA5 stored in the last 40 days. Cached in memory for 1 hour, per `end` date.
- `GET /api/recent-rain?lat=&lon=`: one `RecentRain` with `weeks` (12 weeks, oldest first; a week's `mm` is null with fewer than 4 days stored), or null. 400 when lat or lon isn't a number.
- `end` is yesterday (UTC). Stored data only; never calls Open-Meteo.
- **Client** (`src/services/recentRain.ts`): `getRecentRainAll()` (cached 30 min, failure not cached), `getRecentRain(lat, lon, signal)`, and `nearestRecentRain(list, lat, lon)`, which matches a map point to a stored place within 15 km.

## Map (`WorldWeatherMap.tsx`)

- Right now view only. The list loads when that view opens and again on Reload.
- A flagged city gets a ring (`data-wet`) in `--info-ink`, 2.5 px out and 1.5 px wide for wetter, 3.5 px out and 2.5 px wide for much wetter.
- Legend chip "Wet lately", with a tooltip giving the thresholds.
- `RecentRainLine` in city and country popovers, both with and without current weather loaded.

## Card (`RainLately.tsx`)

- Shown when `rainLatelyDue(start, end)`: the trip hasn't ended and starts within `RAIN_LATELY_DAYS` (30).
  - **Trip analysis** (`App.tsx`): after the weather story, not for past trips.
  - **Puff's Lookout** (`Lookout.tsx`): before the weather story, one tab per stop that has data.
- Hidden when no place has data.
- Contents: the badge, tiles for the last 7 days, last 30 days and wet days, 12 weekly bars (`.rain-weeks`; darker when above normal, a line at normal, a tooltip per week), and the closing line.

## Trip-odds wording (`WeatherSection.tsx`, `SavedCompare.tsx`)

- Tile labels: Chance of a dry trip, Chance of rain most days, Chance of a downpour, Chance of a hot day.
- `oddsVerdict(p)` under each percentage: rare <0.05, unlikely <0.35, possible <0.65, likely <0.95, else near-certain.
- Dry-trip subtitle: `at least ${tripDays − dryMaxWetDays} of ${tripDays} days dry`.
- `dryMaxWetDays(tripDays)` (`src/lib/tripOdds.ts`) = `max(1, round(tripDays × 0.2))`, shared by the odds and the compare table's "Dry trip" tooltip.

## Tests

- `server/recentRain.test.ts`: levels and thresholds, ERA5 joined with forecast days, and places left out when too little is stored.
