# Where we left off

Updated 2026-11-30 (design docs and specs added for the 21–23 Oct rounds; the 23 Oct whole-repo audit and its fixes written up below). Update this in place at the end of every round of work.

## State right now

- **Repo:** `~/Wandercast/wandercast`, branch `main`, level with `origin/main` (github.com/lowjenhui/Wandercast, private). The October work was committed as `b8d2ad4` on 2026-11-30. Nothing is uncommitted.
- **Tests:** 232 passing in 36 files (`npm test`, re-run 2026-11-30 after the audit write-up). `npm run build` passes, with only the chunk-size warning (the 10m country outlines are 3.6 MB).
- **Running app:** checked 2026-11-30 on the no-seed server (port 5180). The home page and Weather library load, with 513 places in the library and 512 ready for Sunny windows. No console or server errors.
- **Weather DB** (`data/weather.db`, git-ignored): `era5_daily` has 1.87 M Copernicus rows up to 2026-10-12, 176 k older Open-Meteo archive rows and 45 k forecast rows up to 2026-11-20. No import is running, and the 21 Oct full Copernicus run is no longer in progress.
- **No deploy.** This is a local app only.

## Recently shipped

Feature notes live in the README; full decisions are in project memory (one file per feature). Features with their own write-up have a design doc in `docs/design/` and a spec in `docs/specs/`:
- `unesco-heritage.md`: UNESCO sites.
- `weather-library.md`: the bucket-list library, 🎈 wander list and the map filter.
- `daydream-dates-and-past-trips.md`: next 5, Past trips and the archive.
- `layout-polish-oct-2026.md`: fares table, Lookout header, Map key, alert strip, one Puff, logo home.

- UNESCO World Heritage: neutral 🏛 chip and expanding rows, filter and sort, "more in <country>" lists, map layer with "Add to library", Sunny windows card. Files: `server/unesco.ts`, `src/lib/unesco.ts`, `src/components/Heritage.tsx`. Docs: `docs/design/unesco-heritage.md`, `docs/specs/unesco-heritage.md`. Built 23 Oct.
- Whole-repo audit (23 Oct) and fixes 1–10, all in `b8d2ad4`: see **Audit, 23 Oct** below.
- Audit fixes: the library cache lasts 2 minutes (it was rescanning 2 M rows every 30 s), one shared `todayUTC` in `src/lib/dates.ts`, and the map's wander check only measures on-screen cities. 23 Oct.
- Map 🎈 Wander list filter pill (off by default; on shows only wander-list places). File: `WorldWeatherMap.tsx`. 23 Oct.
- Weather library as a bucket list: 🎈 wander list, best-months strip in the Sunny windows palette, regions and collapsible groups, group by and sort, collapsed filters, duplicate cities merged (513 → 500). Files: `WeatherLibrary.tsx`, `src/lib/monthRatings.ts`, `src/lib/regions.ts`, `src/services/wander.ts`. Built 22 Oct.
- Recent alerts strip under the summary row, with top-aligned summary cards (trip analysis, Lookout, Sunny windows). File: `SafetyCard.tsx` (`AlertStrip`). 22 Oct.
- Map key: one filter row, with the other symbols in a bottom-left corner overlay (a strip on phones). File: `WorldWeatherMap.tsx` (`MapKey`). 22 Oct.
- Puff's Lookout header card: white card with a sky band, What Puff spotted beside Your trip, Coming up when quiet, one Puff per page. File: `Lookout.tsx`. 22 Oct.
- Daydream dates show the next 5; past trips are archived read-only with their fares, snapshots and actual weather kept. Files: `SavedDates.tsx`, `server/tripArchive.ts`. 21 Oct.
- Live fares: compact expandable rows with a 🧳 hint, aligned columns, phone layout. Logo goes home. Regional-holiday chip and checkbox fixes. 21 Oct.
- Hokkaido rainfall: larger ERA5 grid, "Rain around here", 4 new via places. Files: `public/rainfall-asia.*`. Built 22 Oct.
- China (9) and Japan (5) climate zones. File: `src/data/climateZones.json`. Built 22 Oct.
- Split-monsoon zones on the ratings map and monsoon footprints. Built 22 Oct.
- Sunny windows redesign, shared Through the year block, SGD rate subtitles. Built 22 Oct.
- Puff's Lookout (booked trips, multi-city), Rain lately, unrest alerts, map city finder, MFA advisories and FWD cover. Built 21 Oct.

## The user's decisions

| Topic | Decision | Reason (the user's words where recorded) |
|---|---|---|
| Process | Design and mockups are agreed first; nothing is built until "build it" | They ask to "discuss the design before implementation" |
| Model roles | Opus plans, Sonnet executes, Haiku researches (`~/Wandercast/CLAUDE.md`) | Set 2026-11-30 |
| Colour | Fewer colours; add a new one only when it carries meaning. Coral is decoration only, never an alert | UNESCO teal was "too noisy"; coral alerts clashed with the theme |
| UNESCO: matching | Within 25 km of a site's nearest part counts as "in the city"; 25–100 km is listed as Day trips but not counted | Picked "≤25 km, plus day trips" over 25 km only and 50 km |
| UNESCO: sites far from places | Both a map layer with "Add to library" and a "more in <country>" list | "how do we include all the UNESCO sites?", then "Both" |
| UNESCO: library | A chip that opens an expanding row; a "Has UNESCO sites" filter, a "Most UNESCO sites" sort, and the same list on Sunny windows | Popover and a separate column were declined |
| UNESCO: chip | A plain neutral chip, no UNESCO colour; only "UNESCO page ↗" keeps the accent colour | "too many colours in the page … use a simple chip" |
| UNESCO: expanded rows | Flat list A with dividers: no grey panel, aligned with the place name, a title line and 2-line description per site, day trips on one line. Used everywhere | "too cluttered and becomes too deeply nested"; "A, with dividers between each heritage site"; "Yes, everywhere" |
| Mascot | One Puff per page. On Lookout the header Puff is the only one; elsewhere the weather story keeps Puff with a verdict mood | "At most 1 puff in the whole page"; "Let's keep to a single puff for now" |
| Desktop first | Mockups and checks at desktop width (1280 px) before phone | "this is the primary device choice" |
| Weather library | A planning bucket list: Getting there, Best months (Sunny windows palette, key behind ⓘ), Next good spell; readiness only when not ready; no year bar | "the bar to indicate year progress is not required" |
| Library filters | One ⚙ Filters button; only active filters show as chips; "Defer all travel" hidden by default as a quiet note; MFA filter uses each place's own area | "Hide chips when not filtered" |
| Library groups | Regions with Southeast Asia apart, in the display font with emoji; collapsible; group by Region, Country, Getting there or Flight time | Asked if the first grey band was "consistent with Wanderlast visual design" |
| Wander list | 🎈 per place, saved on the server; shown in Sunny picks and map popovers; never changes ranking. On the map it's a filter pill, off by default | "the map is getting cluttered … toggle wander list balloons as a filter" |
| Daydream dates | The next 5 upcoming, then "+N more"; past trips archived automatically, read-only, with no Restore | "drop restore and let it be read-only" |
| Past-trip data | Keep everything an external API returned: fares, analysis snapshot, actual weather. A past trip's analysis reads stored data only | "save data that required external API calls in the database so that the information can be reused" |
| Fares table | Compact rows with one expandable detail row at a time; no sideways scroll; price always visible; 🧳 hint | "price should always be visible" |
| Map legend | Filters row only; everything else in a Map key corner overlay (a strip on phones), closed by default | "too many legend labels"; asked to make it "more sleek" |
| Recent alerts | Strip under the summary row on all three pages; cards top-aligned; no extra numbers in the Weather card | The row "feels imbalanced" |
| Booked trips | Called "Puff's Lookout"; several places per trip; places not booked are deleted, but their API data is kept | Wanted whimsy over "Trip watch" |
| Lookout | No flight-path countdown; MFA checks stay daily (weekly was declined) | — |
| Insurance | FWD "defer non-essential" = likely not covered, with "confirm with FWD" | The user's choice |
| Advisories | MFA wording that doesn't match a pattern shows "Check MFA" and is never guessed; the Advisories map toggle is on by default | — |
| Unrest alerts | Informational only: they never change ratings, cover or filtering | — |
| Air quality | AQICN / US EPA 2016 scale, with PSI only as a hint. The build is **not agreed**: CAMS failed validation; ACAG rescaling was proposed | Numbers should match aqicn.org |
| Currency | Plain subtitle "S$1 = …", not a chip, with no trends | A chip "looked bloated" |
| Through the year | Layout A: no y-axis, values on the bars, one grid shared by the chart and table | A y-axis broke the alignment |
| Weather data | Stored values are never changed; Copernicus fills blanks; Open-Meteo only fills snowfall, in the background | Open-Meteo's free tier is the bottleneck |
| Japan | Takayama declined as a via place | — |
| Audit fixes | Every audit fix gets one test that fails without it | "Fix findings 1, 2 and 3, with a test for each" |
| Audit scope | All ten findings fixed, including the lean ones | "Fix 4-10" |
| Map component | Data loading, per-view requests and ratings live in hooks; drawing, zoom and popovers stay in `WorldWeatherMap.tsx`. Check the map in the browser after such changes | "Split the map's per-view request and rating code into hooks too, and check the map in the browser after" |
| Map forecast range | Map and suggestions use the forecast only up to today + 14, so a trip starting on day 15 shows typical weather. Trip analysis keeps 16 days | Made in fix 3, not discussed; nobody objected |
| "Is this trip over?" | Local date everywhere a trip's dates are compared; Open-Meteo budget and ERA5 settle stay UTC | Made in fix 6, not discussed |
| Local API | Cross-site requests to `/api/*` are refused (403) | Fix 2 |
| Flooding | ReliefWeb dropped (needs an approved appname) | — |

## Audit, 23 Oct

A whole-repo audit (ponytail-audit), assuming one person running the app locally. Numbers are fixed; all ten were fixed on 23 Oct and committed in `b8d2ad4`.

| # | Finding | What was done | Test |
|---|---|---|---|
| 1 | A failed write (e.g. "database is locked" while the Copernicus import runs) left a SQLite transaction open, so later saves were never committed and were lost on restart | `tx()` in `server/db.ts` rolls back on error; all 7 `BEGIN` sites use it | `server/db.test.ts` (fails without the fix) |
| 2 | Any website open in another tab could call `/api/*`: book or delete trips, or use up the 250 SerpApi searches with image tags | `blockCrossSite` in `server/plugin.ts` answers 403 to `Sec-Fetch-Site: cross-site` | `server/plugin.test.ts`; checked with curl on the running server |
| 3 | The map asked for forecast day 16 by Singapore's date; western places don't have it yet, so their stored forecast never looked fresh and was re-fetched on every view | Map and suggestions stop at today + 14 (`planOutlook` in `src/services/tripOutlook.ts`), the same limit `savedPrefetch` uses | `src/lib/analysis.test.ts` |
| 4 | Each date range's outlook cache (~1 MB) stayed in localStorage forever; after 4–5 ranges the quota filled and saved preferences silently stopped saving | `pruneOutlookStorage` keeps only ranges used this visit | `src/services/tripOutlook.test.ts` |
| 5 | `src/data/airSeasons.ts` (235 lines) and `useAlertsAt` were never used | Deleted | — |
| 6 | 8 copies of `addDays`, 5 distance formulas, and "today" meaning UTC in the prefetchers but local time for read-only trips, so a finished trip kept being fetched until 08:00 | One `addDays` (`src/lib/dates.ts`), one `haversineKm`/`kmBetween` (`src/lib/geo.ts`); trip-date checks use `isArchived`/`localToday` | `server/savedPrefetch.test.ts` |
| 7 | `WorldWeatherMap.tsx` was one 1,600-line function mixing data loading, requests, ratings, zoom and drawing | Moved out into `useMapData` (`mapData.ts`) and `useOnScreenRequests`, `useNowRatings`, `useDatesRatings` (`mapRatings.ts`) | `mapData.test.ts`, `mapRatings.test.ts`; dates view checked in the browser |
| 8 | Impossible dates (2026-02-31) were saved, rolled over to March | `isDate` in `server/savedRanges.ts` checks the date reads back unchanged | `server/savedDestinations.test.ts` |
| 9 | 6 copies of `send` and 3 body readers in the server routes | One `send` and `readJson` in `server/http.ts`. Side effects: an empty flight-rules PUT now resets to defaults (as `{}` already did); library downloads have a 4 KB body limit | — |
| 10 | Closing the dev server didn't stop the Lookout timer | The close handler calls the same stop function as a restart | — (one line) |

Found while doing 7: the "Loaded …" time was a `useMemo` after the map's early `return` for a load error, so a failed map load would have crashed React instead of showing the notice. Fixed by moving it into `useNowRatings`.

Not audited: the Python scripts (beyond how the import writes), `scripts/build-*.mjs`, most UI components other than the map, and `sunnyWindows`, `recentRain`, `calendar` and the MFA and alert parsers (read lightly).

## How to work here

- Commands, ports and API budget: `~/.claude/runbooks/wandercast.md`.
- The session folder is `~/Wandercast`; git lives one level down (`git -C wandercast …`).
- For UI work, use the `wandercast-noseed` preview (port 5180). It doesn't spend Open-Meteo budget.
- Changes under `server/` need a dev-server restart.
- Embassy feeds send over 16 KB of headers, so use `node:https`, not fetch.
- whc.unesco.org sits behind Cloudflare. Only link to it; don't fetch from it.

## Next

0. **Open items from the 21–23 Oct rounds** (none blocks anything):
   - The first library load after a server start takes about 4 s, and the monthly-ratings scan blocks the server meanwhile. Precomputing at startup would only move the freeze. Left as is until it bothers the user.
   - Not checked in the browser:
     - the 🎈 balloon size (12 px) on the map;
     - country colours with the wander filter on (the "Right now" data wasn't loaded);
     - the Lookout's Spotted list when there are changes (none were logged yet);
     - download progress at the new 2-minute pace.
   - Not checked after the 23 Oct audit fixes: "Right now" map colours and the "Loaded …" time with real data (pressing Reload spends API budget; the DB had no stored hours). Unverified idea: the Lookout's forecast request may also ask for a day western places don't have yet (same cause as audit 3); worth one check before changing it.
   - Two small audit items were left unfixed:
     - if two quick 🎈 taps both fail to save, the client and server lists can differ until a reload;
     - a Lookout check finishing after "Change plans" can leave a harmless stale state row.

1. **UNESCO flat list:** agreed 23 Oct, not built; waiting on "build it". The exact layout is in `docs/specs/unesco-heritage.md` (items marked "agreed, not built"). The change is in `Heritage.tsx` (`HeritageList`, `ElsewhereList`) and the `.heritage*` CSS. The library row's cell should start in the Place column. Open questions to settle first:
   - "More in <country>" lists can get long (China, Italy). Switch only that list to one line per site, with the description on click?
   - Make the map's teal site dots grey?
   - Should the map popover description get a "More"?
   - "Add to library" from the map hasn't been tried end to end.
2. **Air quality layer:** decide whether to build the ACAG-rescaled version, then design the trip card build.
3. **Rain lately phase 2:** GloFAS river flow (needs its own design pass).
4. **Puff's Lookout:** revisit the booked strip and chip visuals.
5. **Deferred:** "elsewhere is drier" hint on trip analysis; monsoon areas for found places.
6. **Feb 2027:** RTS Link opens. Update Johor Bahru in `public/land-destinations.json`.
