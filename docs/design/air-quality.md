# Design: Air quality

Status: **design partly agreed, build not agreed.** The map layer and trip card were agreed in mockups on 21 Oct 2026. The data-import design (decision 12) was drafted on 23 Oct and is waiting on "build it". No app code has been written. Only a check script, `scripts/validate-cams.py`, exists.
Spec: [`docs/specs/air-quality.md`](../specs/air-quality.md).

## Goal

Add a third map type, **Air quality**, beside Weather ratings and Rainfall & monsoons, plus an **Air quality** card in the trip analysis. Together they answer: how clean is the air where and when I'm travelling, how likely is a bad-air day, what causes it, and is it getting better.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | What to show | Combine three things: typical air by month, current conditions, and the year-by-year trend. Each has its own place, so the map doesn't get cluttered. | "Can we fold in both the monthly averages and the current phenomenon and trends?" |
| 2 | Scale | The main number everywhere is **AQICN's AQI**, which uses the **US EPA 2016** breakpoints and AQICN's six band colours. Singapore **PSI** is shown only as a small "PSI ≈ n" hint. | "Let's baseline to what is shown in AQICN", then "Use the AQICN (US EPA 2016) scale as the main number everywhere, with PSI shown as a small hint." Rejected: PSI as the main scale, raw µg/m³, and the 2024 EPA revision. Note that PM2.5 of 40 µg/m³ is AQI 112 but PSI 83, so the two scales don't agree. |
| 3 | Map colour | Colour shows the typical daily AQI for the month. | Agreed in the mockup. Rejected: bad-air-day chance as the colour on its own. |
| 4 | Bad-air risk | Dots are drawn over the colour where at least **20%** of days reach AQI 101+, getting denser up to about 60%. | Recommendation accepted. Rejected: 10% (South Asia would be dotted all year) and 33% (misses Singapore's haze in normal years). |
| 5 | Tabs | **Your travel months**, **Month by month** and **Right now**, the same pattern as the rainfall map. | Agreed in the mockup. |
| 6 | Right now | Places only, with **no colour layer**. Each place uses the nearest AQICN station within about 25 km, found with one map-bounds call per view. Otherwise it falls back to Open-Meteo CAMS, cached for 30 minutes. | Recommendation accepted. Rejected: a global colour layer (hundreds of API calls per view), and AQICN map tiles (they don't line up with the app's map projection). |
| 7 | Wording | A "**bad-air day**" means AQI 101+. Headlines name the cause: smoke haze, smog or dust. | Recommendation accepted. Rejected: "hazy day", which is wrong for smog, dust and ozone. |
| 8 | Hover panel | Typical AQI and band, PSI hint, bad-air-day chance, cause, 12 monthly bars, the selected month year by year with El Niño years circled, and advice for sensitive travellers. | Agreed in the mockup. |
| 9 | Season labels | Curated pollution seasons are labelled on the map, like the monsoon labels, each with a source. The haze label links to the existing `sea-haze` seasonal risk, so the trip analysis shows one warning, not two. | "Draft the season labels list for review." The list is in the spec, marked (proposed). |
| 10 | Trip analysis | An **Air quality** card showing typical AQI, the chance of 1+ bad-air day, the same chance in El Niño years, a ±30-day chart, a 5-day forecast once the trip is near, and advice for the main cause. | "Trip analysis should get an air quality card." |
| 11 | Data source | **ACAG satellite PM2.5** gives the monthly level and the trend. **CAMS reanalysis** gives the daily ups and downs, rescaled per cell and per month to match ACAG. The cause comes from the season labels, not from CAMS. | "The results are good enough." Rejected: CAMS reanalysis alone and the CAMS forecast archive (see below), station history only (a dots-only map with gaps), CAMS corrected with station data (guesswork between stations), and relative risk only (no AQI number). |
| 12 | Import | One resumable script, `scripts/import-air-quality.py`, covering 2014–2023. It writes two bundled map files and an `air_daily` table for known places. | Drafted 23 Oct, **not agreed yet**. See the spec. |

## How each data source did

Checked with `scripts/validate-cams.py` against 16 known episodes and clean months, 21–22 Oct 2026. Figures are median daily PM2.5 in µg/m³ unless marked. The "reported" levels come from memory of published monthly figures and weren't checked against station data.

| Case | CAMS reanalysis | CAMS forecast archive | ACAG monthly mean | Roughly reported |
|---|---|---|---|---|
| Singapore Sep 2022 (no haze) | 36 | 19 | 13.6 | ~15 |
| Singapore Sep 2019 (haze) | 57 | 29 | 33.7 | — |
| Seoul Mar 2021 | 175 | 36 | 34.2 | ~30–40 |
| Beijing Dec 2016 | 309 | 39 | 134 | ~100–150 |
| Beijing Dec 2024 (ACAG: Dec 2023) | 212 | 110 | 63 | ~35–40 |
| Delhi Nov 2024 (ACAG: Nov 2023) | 494 | 114 | 260 | ~250 |
| Bali Sep 2019 (clean) | 14 | — | 12.7 | — |

- **CAMS reanalysis (EAC4):**
  - It gets the **timing** of episodes right: the haze years, bad burning years, and Beijing's 16–21 Dec 2016 episode.
  - Its levels are 2–5× too high in Asia.
  - It misses China's clean-up: Beijing only falls about 30% from 2016 to 2024.
  - Its smoke/smog/dust test calls almost everything smoke.
  - Each request takes about a minute.
- **CAMS forecast archive:**
  - It reads too low in older years and too high in recent ones, so its trend runs backwards. The model is upgraded every year.
  - Each request takes hours, because the data is stored on tape.
  - Ruled out.
- **Dust:** neither CAMS product shows Seoul's dust storm of 29 Mar 2021, even using the PM10-to-PM2.5 ratio. So dust comes from the season labels.
- **ACAG V6.GL.02.04:**
  - Its levels are realistic and it shows the Beijing clean-up.
  - The CAMS-to-ACAG ratio runs from 0.20 (Seoul) to 1.14 (KL), so rescaling has to be per cell and per month.
  - After rescaling, Singapore's bad-air days come out as 0% (2022), 10% (2023) and 40% (2019), in line with no haze, mild haze and bad haze.
  - Two figures may be off: KL Sep 2019 (106, possibly high) and Chiang Mai Mar 2023 (69, possibly low).
  - The data ends in 2023.

## Pending

1. **Agree the import design** (decision 12), including its four open points: the 2014–2023 period, the 0.75° map grid, how rough the El Niño figures are, and how places added later get daily data.
2. **Review the season labels.** The draft was in `src/data/airSeasons.ts`, but that file is **no longer in the repo**, so the list now lives only in the spec. Open questions: whether to merge Korea's fine-dust and yellow-dust labels (they overlap in March), and whether to add Jakarta's dry season (no reliable official source found).
3. **AQICN token.** Needed for the Right now tab and the trip forecast. The user was getting one; it isn't confirmed in the project yet.
4. **Possibly high live readings.** The app's existing haze and "hazy air" checks use Open-Meteo's live CAMS feed. That feed may read high in Asia too. Not checked.
5. **Station check (optional).** Comparing KL and Chiang Mai against AQICN historical CSVs would settle the two doubtful ACAG figures. The user chose not to do this before planning the import.
6. **Copernicus request size.** A request for a whole-globe month is untested. If it's refused, split each month into two latitude bands.
