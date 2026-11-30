# Spec: Air quality

Design and the user's decisions: [`docs/design/air-quality.md`](../design/air-quality.md).
Nothing in the app is built. Items are marked **(agreed, not built)** or **(proposed)**. The only built piece is the check script under "Validation tooling".

## Scale (agreed, not built)

- **AQI** is the US EPA 2016 PM2.5 (24-hour) index, as AQICN uses it.
  - Breakpoints in µg/m³: 0–12 → 0–50, 12.1–35.4 → 51–100, 35.5–55.4 → 101–150, 55.5–150.4 → 151–200, 150.5–250.4 → 201–300, 250.5–350.4 → 301–400, 350.5–500.4 → 401–500.
  - PM2.5 is truncated to 0.1 before converting.
- **Bands and colours (AQICN):**
  - Good #009966
  - Moderate #ffde33
  - Unhealthy for sensitive groups #ff9933
  - Unhealthy #cc0033
  - Very unhealthy #660099
  - Hazardous #7e0023
- **PSI hint:** NEA's PM2.5 sub-index. Breakpoints in µg/m³: 0–12 → 0–50, 12.1–55 → 51–100, 55.1–150 → 101–200, 150.1–250 → 201–300, 250.1–350 → 301–400, 350.1–500 → 401–500. Shown as "PSI ≈ n", small.
- **Bad-air day:** a day whose mean PM2.5 is 35.5 µg/m³ or more (AQI 101+).
- The Python versions are `aqi_pm25` and `psi_pm25` in `scripts/validate-cams.py`. The app needs a TypeScript copy of the same breakpoints.

## Map layer (agreed, not built)

- **Switch:** a third map type, "Air quality", beside Weather ratings and Rainfall & monsoons.
- **Tabs:**
  - **Your travel months:** the trip's months, weighted by trip days in each month (as `tripMonthWeights` does for rainfall).
  - **Month by month:** a month slider with a play button, opening on the travel month.
  - **Right now:** live readings at places.
- **Colour:** the typical daily AQI for each cell and month, in AQICN colours.
- **Dots:** stippling where the share of bad-air days is 20% or more, getting denser up to about 60%.
- **Legend:** the six bands, plus "Dots: 1 in 5+ days unhealthy for sensitive groups".
- **Hover and pin panel:**
  - typical AQI and its band, plus the PSI hint
  - the bad-air-day percentage
  - the cause (from the season labels)
  - 12 monthly bars
  - the selected month year by year, with El Niño years circled, the worst year, and an "Improving / Roughly steady" line
  - advice for sensitive travellers
  - the caveat "Regional air over areas about 80 km across. City centres and rush hours are often worse. Not a forecast."
- **Season labels:** shown for the months they're active, like `MonsoonLabels`.
- **Right now:**
  - A coloured dot showing the current AQI at each place. A dark ring means it's worse than the usual for this month. Fire hotspot markers come from GDACS.
  - Each place's reading comes from the nearest AQICN station within about 25 km, found with one AQICN map-bounds call per view.
  - Otherwise it falls back to Open-Meteo CAMS (`us_aqi` / `pm2_5`).
  - Readings are cached for 30 minutes.
  - The panel shows the AQI, main pollutant, PSI hint, "usual for <month>", a 5-day forecast and the source ("AQICN station: X" or "CAMS model").
  - AQICN must be credited.
- **Reuse:** the raster, month controls and legend from `RainLayer.tsx`.

## Trip analysis card (agreed, not built)

- **Headline:** the band and the cause, e.g. "Moderate, with a chance of smoke haze".
- **Tiles:**
  - typical AQI with the PSI hint
  - chance of 1+ bad-air day during the trip
  - the same chance in El Niño years (only for seasons marked `elNinoWorse`)
  - main cause
- **Chart:** typical AQI for ±30 days around the trip, with the middle half of years shaded and a dashed line for El Niño years.
- **Forecast:** when the trip starts within 5 days, the 5 days ahead from CAMS, plus "now" from the AQICN station.
- **Advice by cause and band:** N95 masks for smoke and dust; morning outings for ozone; extra care for asthma, pregnancy and children; hotels with air purifiers; possible flight delays from haze.
- **Data:** `GET /api/air/daily?lat&lon&start&end` from the `air_daily` table. The odds reuse `oddsWindows` / `computeOdds` from `tripOdds.ts` and `ensoWeight` from `enso.ts`. Places with no rows fall back to the monthly figures from the map grid.
- **The `sea-haze` seasonal risk:** shown once, linked from the haze label (`riskId`).

## Season labels (proposed)

The draft file `src/data/airSeasons.ts` is no longer in the repo. Its shape was `{ id, name, months, peakMonths?, lat, lon, cause: 'smoke' | 'smog' | 'dust', elNinoWorse?, riskId?, description, source }`, with `activeAirSeasons(months)`.

| id | Name | Months (peak) | Cause | El Niño worse | Source |
|---|---|---|---|---|---|
| sea-haze | Sumatra and Kalimantan haze | Aug–Oct (Sep–Oct) | smoke | yes | ASMC (riskId `sea-haze`) |
| mekong-burning | Mekong burning season | Feb–Apr (Mar) | smoke | | ASMC |
| bkk-dry | Bangkok dry-season smog | Dec–Feb (Jan–Feb) | smog | | Thailand PCD (Air4Thai) |
| hanoi-winter | Hanoi winter smog | Nov–Mar (Dec–Jan) | smog | | Viet Nam CEM |
| igp-winter | North India winter smog | Oct–Jan (Nov–Dec) | smog | | CPCB India |
| kathmandu-dry | Kathmandu Valley dry-season smog | Dec–Apr (Mar–Apr) | smog | | Nepal Dept. of Environment |
| cn-north-winter | North China heating smog | Nov–Feb (Dec–Jan) | smog | | China MEE |
| kr-winter | Korea fine-dust season | Dec–Mar (Jan, Mar) | smog | | AirKorea |
| east-asia-dust | Yellow dust (Hwangsa / Kosa) | Mar–May (Mar–Apr) | dust | | KMA |
| gulf-dust | Gulf dust season (shamal) | Mar–Jul (Jun–Jul) | dust | | UAE NCM |
| harmattan | Harmattan dust | Nov–Mar (Dec–Feb) | dust | | WMO Barcelona Dust Regional Center |
| po-winter | Po Valley winter smog | Nov–Feb (Dec–Jan) | smog | | EEA |
| na-wildfire | Western North America wildfire smoke | Jul–Sep (Aug) | smoke | | AirNow Fire and Smoke Map |
| amazon-burning | Amazon burning season | Aug–Oct (Sep) | smoke | yes | INPE Queimadas |
| au-bushfire | South-east Australia bushfire smoke | Dec–Feb (Jan) | smoke | yes | NSW Government: air quality |

Left out: southern Europe's summer ozone, because the map colour comes from PM2.5 only. Also left out: Jakarta's dry season, because no reliable official source was found.

## Data import (proposed, not agreed)

- **Script:** `scripts/import-air-quality.py`, which resumes where it left off. Period: **2014–2023**, because ACAG ends in 2023.
- **Inputs:**
  - **CAMS EAC4** (`cams-global-reanalysis-eac4`, Copernicus Atmosphere Data Store, key in `~/.adsapirc`):
    - PM2.5 only, 3-hourly, every 0.75° cell from 70 °N to 60 °S.
    - One request per month, plus a day either side.
    - About 50 MB per request, about 6 GB in total, deleted after use.
  - **ACAG V6.GL.02.04** (Washington University in St. Louis, CC-BY 4.0):
    - 0.1° monthly files from the WashU Box share `s7eiaxytjr9w1z7glat45cesitcemprv`, under V6.GL.02.04-0p10 › GL › Monthly › year.
    - Files are named `V6GL02.04.CNNPM25.0p10.GL.YYYYMM-YYYYMM.nc`, variable `PM25`, about 5 MB each.
    - -999 means sea or missing.
- **Per month:**
  1. Compute daily mean PM2.5 for each cell in local time. Each cell's time zone is its longitude ÷ 15, rounded to 3 hours.
  2. Scale each cell's days by (ACAG mean over the cell ÷ the CAMS monthly mean). Cells with no ACAG data are left empty.
  3. Save the result to `data/air-build/YYYY-MM.npz` and delete the raw downloads. Months already saved are skipped.
- **Places:**
  - For each `point_meta` place (524 today), take its CAMS cell's daily values and rescale them with ACAG's 0.1° city cell.
  - Use the place's own `utc_offset`.
  - Write to `air_daily(lat, lon, date, pm25)` in `weather.db` (about 1.9 million rows).
- **Outputs:**
  - `public/air-normals.{bin,json}`, about 4 MB, 174 × 480 × 12, in the `rainfall-asia` layout. For each cell and calendar month:
    - median daily PM2.5
    - share of bad-air days
    - share of bad-air days in El Niño months (from `enso_oni`)
  - `public/air-trend.bin`, about 10 MB, loaded on first hover. ACAG's monthly mean for each year, one byte per value in steps of 2 µg/m³.
- **Self-check:** after building, rerun the 16 validation cases from the outputs and print them.
- **Tests:** `scripts/test_import_air_quality.py`.
- **Credits:** "Contains modified Copernicus Atmosphere Monitoring Service information", and ACAG (Shen et al. 2024, CC-BY). Both go in the README data table.
- **Later places:** a top-up run of about 10 small requests per place. Until then the card uses the monthly grid figures.

## Validation tooling (built)

- **`scripts/validate-cams.py`:** writes nothing to the app.
  - Downloads one month for each of 16 test cases and prints daily PM2.5, AQI, the PSI hint, a cause, and the bad-air-day share.
  - Options:
    - `--source forecast`: the CAMS forecast archive instead of the reanalysis
    - `--acag [DIR]`: compare with ACAG files and rescale CAMS to them
    - `--reference city=CSV`: compare with AQICN historical CSVs
    - `--days`: print every day
    - `--only`: run only the matching cases
  - Downloads are cached in `data/cams-validate/` (16 reanalysis and 6 `fc-` forecast files). The ACAG test files are in `data/acag-validate/` (11 files).
- **Tests:** `scripts/test_validate_cams.py`.
- **Setup:** `pip3 install cdsapi h5py`, a key in `~/.adsapirc`, and the CC-BY licence accepted on the EAC4 dataset page.

## Not in scope

- Ozone, PM10 or NO₂ on the map.
- Working out causes from CAMS's particle types.
- Data for 2024–2025 until ACAG publishes those years.
- Street-level or indoor air.
- Rankings and ratings don't use air quality.
