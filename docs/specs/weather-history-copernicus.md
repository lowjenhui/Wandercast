# Spec: Weather history from Copernicus, and a faster weather story

Design and decisions: [`docs/design/weather-history-copernicus.md`](../design/weather-history-copernicus.md).

## Sunny windows download queue (`server/sunnyWindows.ts`)

- **Order:** places on daydream dates whose end date hasn't passed, ordered by range start, then range end, then id. Then `sunny_requests` (library downloads), oldest first. Then seed tier 1 places, sorted by great-circle distance from `SIN_AIRPORT` (`src/lib/geo.ts`). Duplicates within 10 km are dropped.
- **Two steps:** `step()` handles daydream places and library downloads. `step({ popular: true })` handles popular places. In `server/seeder.ts` the popular step runs after `SavedPrefetcher.step()`. Both use the `saved` budget lane.
- **Library position:** `GET /api/library` gives each place a `priority` (1 = first; null when not queued). The library's "Download order" sort uses it and is the default.

## Copernicus import (`scripts/import-era5-cds.py`)

- **Source:** the CDS dataset `reanalysis-era5-single-levels-timeseries`, as CSV. Variables: 2 m temperature, 2 m dew point, total precipitation, 10 m wind (u and v), and surface solar radiation downwards. The point is `point_meta.grid_lat/grid_lon` for the place.
- **Converting hours to days:** each day is a local day using `point_meta.utc_offset`, and only days with all 24 hours are kept.
  - precip: the sum of the hours, after moving rain stamps back one hour.
  - tmax / tmin: the hourly temperature plus the height correction.
  - rh: the mean of the hourly humidity (Magnus formula), worked out from the **uncorrected** temperature.
  - atmax / atmin: from Open-Meteo's Steadman formula, using the corrected temperature, humidity, wind at 2 m (0.75 × the 10 m wind) and the radiation as stamped.
  - snow: left NULL.
- **Height correction:** the median of (Open-Meteo minus Copernicus) over tmax and tmin on days both sources have. A place needs at least 30 such days (60 values), otherwise it is skipped.
- **Writing:** `INSERT … source='cds' ON CONFLICT DO UPDATE SET col = COALESCE(existing, new)`. This only ever fills NULLs, on any row.
- **Which places:** every `point_meta` place of kind era5, in the library's download order when the app is running. A place is skipped when every day in the range already has every Copernicus value.
- **Range:** the default runs from 1 January ten years ago to the end of the last full month before today − 10 days. `--start`, `--end` and `--limit` override this. `--validate N` compares N places with the stored Open-Meteo days and writes nothing.
- **Tests:** `python3 scripts/test_import_era5_cds.py`.

## Storage (`server/db.ts`, `server/weatherCache.ts`)

- **`era5_daily.source`:** 'cds', 'om', or NULL for Open-Meteo rows stored before the column existed.
- **Open-Meteo upserts:** on a 'cds' row Open-Meteo only fills NULLs and the row stays 'cds'. Any other row it replaces and marks 'om'.
- **Blank checks:** `storedCond(vars)` counts a 'cds' row as missing when any requested variable is NULL.
- **Background blank filling:** `CDS_BLANK` and the partial index `era5_cds_blank` let the seeder's last step (`cdsBlank` / `cdsBlankDone`) fill blanks on 'cds' rows from Open-Meteo, one place-year at a time and once per server run.
- **Waiting on a busy database:** `PRAGMA busy_timeout = 5000`, so the import or a second dev server makes the app wait instead of crashing with "database is locked".

## Weather story speed

- **A (`server/upstream.ts`):** `fetchJson` stops waiting as soon as `retryAfterSec(units)` passes the deadline, for example when the daily allowance is used up, and throws a 429 at once.
- **C (`server/handler.ts`, `server/wanted.ts`):** for the archive route, `snowfall_sum` is left out of the variables that trigger a fetch or a gap. When snowfall is the only gap, the place is added to `wanted_era5` with `snowfall = 1`, and that row is fetched with all `DAILY_VARS`. After one try the flag is cleared, so a place Open-Meteo can't fill doesn't stay queued.
- **D (`src/lib/dates.ts` `ERA5_SETTLED_DAYS = 10`):** used by `tripFetchPlan` (the historical windows and the main range end) and by `oddsWindows`. The browser and the background prefetch for daydream destinations ask for the same days.

## Daydream progress (`server/savedPrefetch.ts`)

`progress()` recounts what's stored when the last count is more than `RESCAN_MS` (60 s) old.
