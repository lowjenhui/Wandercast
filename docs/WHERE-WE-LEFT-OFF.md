# Where we left off

Updated 2026-12-01 (fixes 1–12 from the verified 30 Nov audits; every feature's decisions are in `docs/design/`; next milestone: deploy and share with friends).. Update this in place at the end of every round of work.

## State right now

- **Repo:** `~/Wandercast/wandercast`, branch `main`, level with `origin/main` (github.com/lowjenhui/Wandercast, private). `docs/GPT-OSS worker/` and `.DS_Store` files are untracked on purpose: the GPT-OSS audit output, superseded by the verified list below.
- **Tests:** 240 passing in 36 files (`npm test`, 2026-12-01). `npm run build` passes, with only the chunk-size warning (the 10m country outlines are 3.6 MB).
- **Running app:** checked 2026-12-01 on the no-seed server (port 5180) after the fixes: home, Weather library (513 places) and Ipoh's Sunny windows load; `//` gets 400; a second library load takes 3 ms instead of 3.5 s; the delete button is red again.
- **Weather DB** (`data/weather.db`, git-ignored): `era5_daily` has 1.87 M Copernicus rows up to 2026-10-12, 176 k older Open-Meteo archive rows and 45 k forecast rows up to 2026-11-20. No import is running, and the 21 Oct full Copernicus run is no longer in progress.
- **No deploy.** This is a local app only.

## Recently shipped

Each feature's decisions are in its design doc (see **Design docs** below).

- **Fixes 1–12, 1 Dec** (from the verified audit list under **Audit, 30 Nov**): Sunny windows no longer crashes when no window has enough data (`BestTime.tsx`); the planner map keeps its pan and zoom (`focus` memoised in `App.tsx`); delete buttons are red again, not coral; skeleton shimmer respects reduced motion; rain with a dry weather code says "Light rain"; the map's range label follows the picked daydream date; a malformed request URL gets 400 instead of an unhandled error (`rejectBadUrl` in `server/plugin.ts`); the library's scans are cached until the stored weather changes (`server/sunnyWindows.ts`); historical windows keep the trip length across 29 Feb (`src/lib/dates.ts`, `tripOdds.ts`, `server/savedPrefetch.ts`); "United States" and "Vatican City" advisories count as country-wide; 6 dead CSS rules and 151 needless `export`s removed. 8 new tests. Fixes 5 and 6 (contrast) left as is by choice: `product-core.md` #18–19.

- **Knowledge round, 30 Nov–1 Dec (docs only, no code):** moved every design decision out of local memory and old sessions into git.
  - 27 design docs and 7 specs in `docs/design/` and `docs/specs/`, indexed below. 13 were drafted by Sonnet from condensed session transcripts and checked against the user's 57 recorded answers to Claude's questions; all 300 quotes were matched against the transcripts.
  - The "Wandercast app requirements" session reviewed its 8 docs. 5 rows had recorded Claude's suggestions as the user's decisions; they now say "Claude's recommendation, accepted via …".
  - `CLAUDE.md` moved into the repo with a "Where knowledge lives" section; memory notes are now one-line pointers to the design docs.
  - The runbook gained about 15 gotchas (API costs, SerpApi, test data, data rebuilds).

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

## Design docs

Each feature's decisions, rejected options and the user's words live in its design doc; read it before changing that feature. Specs say what it does; features without one are described in the README.

| Feature | Design | Spec | Status |
|---|---|---|---|
| **Product core** (purpose, method, brand, Puff, planner) | [design](design/product-core.md) | README | Built 18–20 Oct; start here |
| World map and Sunny picks suggestions | [design](design/world-map-and-suggestions.md) | README | Built Oct |
| Map popover and planner layout | [design](design/map-popover-and-planner-layout.md) | README | Built Oct |
| Monsoon map | [design](design/monsoon-map.md) | README | Built Oct |
| Weather data and API budget | [design](design/weather-data-and-api-budget.md) | README | Built Oct |
| Weather rating caps (cold, heat, cool) | [design](design/weather-rating-caps.md) | README | Built Oct |
| Trip odds and El Niño / La Niña | [design](design/trip-odds-and-enso.md) | README | Built Oct |
| How it feels (feels-like, daylight, cold nights) | [design](design/how-it-feels.md) | README | Built Oct |
| Holidays and events | [design](design/holidays-and-events.md) | README | Built Oct |
| Fares and flights (SGD, flight rules, baggage) | [design](design/fares-and-flights.md) | README | Built Oct |
| Direct flight routes | [design](design/direct-flight-routes.md) | README | Built Oct |
| Saved compare and trip length | [design](design/saved-compare-and-trip-length.md) | README | Built Oct |
| Sunny windows, first version | [design](design/sunny-windows-origin.md) | README | Built 20 Oct; redesigned in sunny-windows.md |
| Weather library (bucket list, 🎈 wander list) | [design](design/weather-library.md) | [spec](specs/weather-library.md) | Built 22–23 Oct |
| UNESCO World Heritage | [design](design/unesco-heritage.md) | [spec](specs/unesco-heritage.md) | Built 23 Oct; flat list agreed, not built |
| Daydream dates and past trips | [design](design/daydream-dates-and-past-trips.md) | [spec](specs/daydream-dates-and-past-trips.md) | Built 21 Oct |
| Layout polish (fares, Lookout header, map key, alerts strip) | [design](design/layout-polish-oct-2026.md) | [spec](specs/layout-polish-oct-2026.md) | Built 21–22 Oct |
| Puff's Lookout (booked trips) | [design](design/puffs-lookout.md) | README | Built 21 Oct; strip and chip visuals to revisit |
| Sunny windows, Through the year, currency | [design](design/sunny-windows.md) | README | Built 22 Oct |
| Recent rain signal and trip-odds wording | [design](design/recent-rain.md) | [spec](specs/recent-rain.md) | Built 21 Oct; GloFAS phase 2 pending |
| Travel advisories and FWD cover | [design](design/travel-advisories.md) | README | Built 21 Oct |
| Unrest alerts | [design](design/unrest-alerts.md) | README | Built 21 Oct |
| Map city finder | [design](design/map-city-finder.md) | README | Built 21 Oct |
| Overland destinations | [design](design/overland-destinations.md) | README | Built Oct; RTS Link update Feb 2027 |
| Climate zones and rainfall (split monsoons, China, Japan, Hokkaido) | [design](design/climate-zones-and-rainfall.md) | README | Built 22 Oct |
| Weather history (Copernicus ERA5) and weather story speed | [design](design/weather-history-copernicus.md) | [spec](specs/weather-history-copernicus.md) | Built Oct |
| Air quality layer | [design](design/air-quality.md) | [spec](specs/air-quality.md) | **Not built; build not agreed** |

## Decisions across features

| Topic | Decision | Reason (the user's words where recorded) |
|---|---|---|
| Process | Design and mockups are agreed first; nothing is built until "build it" | They ask to "discuss the design before implementation" |
| Model roles | Opus plans, Sonnet executes, Haiku researches (`CLAUDE.md`) | Set 2026-11-30 |
| Colour | Fewer colours; add a new one only when it carries meaning. Coral is decoration only, never an alert | UNESCO teal was "too noisy"; coral alerts clashed with the theme |
| Mascot | One Puff per page. On Lookout the header Puff is the only one; elsewhere the weather story keeps Puff with a verdict mood | "At most 1 puff in the whole page"; "Let's keep to a single puff for now" |
| Desktop first | Mockups and checks at desktop width (1280 px) before phone | "this is the primary device choice" |
| Audit fixes | Every audit fix gets one test that fails without it | "Fix findings 1, 2 and 3, with a test for each" |
| Audit scope | All ten findings fixed, including the lean ones | "Fix 4-10" |
| Map component | Data loading, per-view requests and ratings live in hooks; drawing, zoom and popovers stay in `WorldWeatherMap.tsx`. Check the map in the browser after such changes | "Split the map's per-view request and rating code into hooks too, and check the map in the browser after" |
| Map forecast range | Map and suggestions use the forecast only up to today + 14, so a trip starting on day 15 shows typical weather. Trip analysis keeps 16 days | Made in fix 3, not discussed; nobody objected |
| "Is this trip over?" | Local date everywhere a trip's dates are compared; Open-Meteo budget and ERA5 settle stay UTC | Made in fix 6, not discussed |
| Local API | Cross-site requests to `/api/*` are refused (403) | Fix 2 |
| Knowledge | Decisions go into `docs/design/<feature>.md` in the same change; memory files only point there | Set 2026-11-30 so decisions survive outside any one session |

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
- **Decisions:** record them in `docs/design/<feature>.md` in the same change, including options turned down. Mark what the user only accepted from Claude as "Claude's recommendation, accepted via …".
- **Old sessions:** don't wake them to harvest decisions or ask "quick" questions; each reloads its whole context in Opus. Condense the transcript and use a Sonnet subagent instead (memory note `harvest-sessions-cheaply`).
- Embassy feeds send over 16 KB of headers, so use `node:https`, not fetch.
- whc.unesco.org sits behind Cloudflare. Only link to it; don't fetch from it.

## Audit, 30 Nov (GPT-OSS 120B, verified 1 Dec)

Another tool ran a code audit and a design audit with GPT-OSS 120B (output in `docs/GPT-OSS worker/`, untracked, and `~/.gemini/antigravity/brain/`). Sonnet checked every claim against the code on 1 Dec. Don't reuse its findings without checking.
- **Code audit:** of about 30 "High" findings, 8 were false (wrong line numbers, already handled) and most others real but low value for a local single-user app. Two real bugs (now fixes 1 and 2).
- **Design audit:** about half false (e.g. "unlabelled" inputs that are labelled, "unrendered" components that render, 232 "dead" exports with none unused). Its "Phase 1 done" never compared docs with code. The Phase 0–3 plan is dropped; only its live desktop-width check (T6) is worth doing someday.
- **Verified list (numbers fixed):** 1 Sunny windows crash, 2 map snaps back, 3 coral delete button, 4 shimmer and reduced motion, 5 white-on-blue contrast (kept), 6 coral small text (kept), 7 "Clear sky" when it rained, 8 stale map label, 9 `//` crash, 10 library stall, 11 leap-year windows and US/Vatican advisories, 12 dead CSS and exports. All handled 1 Dec.
- **Low value now, real once deployed:** cross-site guard only checks `Sec-Fetch-Site`; SerpApi quota check can overshoot under concurrent searches; request bodies count characters not bytes; alert feeds have no size cap; a Lookout check finishing after delete leaves orphan rows. Re-review for the deploy milestone.

## Next

0. **Open items from the 21–23 Oct rounds** (none blocks anything):
   - The first library load after a server start still takes about 3.5 s (scans block the server once); later loads reuse the cache until the weather data changes.
   - Not checked in the browser:
     - the 🎈 balloon size (12 px) on the map;
     - country colours with the wander filter on (the "Right now" data wasn't loaded);
     - the Lookout's Spotted list when there are changes (none were logged yet);
     - download progress at the new 2-minute pace.
   - Not checked after the 23 Oct audit fixes: "Right now" map colours and the "Loaded …" time with real data (pressing Reload spends API budget; the DB had no stored hours). Unverified idea: the Lookout's forecast request may also ask for a day western places don't have yet (same cause as audit 3); worth one check before changing it.
   - Two small audit items were left unfixed:
     - if two quick 🎈 taps both fail to save, the client and server lists can differ until a reload;
     - a Lookout check finishing after "Change plans" can leave a harmless stale state row.

1. **Milestone: deploy live and share with friends.** Idea (not designed yet, needs a design-first review): share daydream dates and places through a URL with query parameters; a friend can save them. Sessions stay local in the browser, with API calls to a central datastore. Questions to settle in the review:
   - hosting and the server: today the API runs inside the Vite dev server with SQLite on this Mac;
   - API budgets once several people use it: Open-Meteo free tier is non-commercial and shared per server (10,000 units a day), SerpApi is 250 searches a month, and keys must stay server-side;
   - what's shared vs. private (wander list, booked trips, fares), and how a shared link maps to a friend's own saved dates;
   - the "low value now" audit items above, and basic abuse limits.
2. **UNESCO flat list:** agreed 23 Oct, not built; waiting on "build it". The exact layout is in `docs/specs/unesco-heritage.md` (items marked "agreed, not built"). The change is in `Heritage.tsx` (`HeritageList`, `ElsewhereList`) and the `.heritage*` CSS. The library row's cell should start in the Place column. Open questions to settle first:
   - "More in <country>" lists can get long (China, Italy). Switch only that list to one line per site, with the description on click?
   - Make the map's teal site dots grey?
   - Should the map popover description get a "More"?
   - "Add to library" from the map hasn't been tried end to end.
3. **Unconfirmed items from the docs' Pending sections.** Worth a glance when touching each feature: the "On Puff's lookout" strip name (approved only through a mockup), the proposed direct-flight rebuild schedule, and Claude-chosen numbers in `fares-and-flights.md` (flexible-date 15% / S$50, long-haul 10 h). Skim `docs/design/product-core.md` once for anything that reads wrong.
4. **Air quality layer:** decide whether to build the ACAG-rescaled version, then design the trip card build.
5. **Rain lately phase 2:** GloFAS river flow (needs its own design pass).
6. **Puff's Lookout:** revisit the booked strip and chip visuals.
7. **Deferred:** "elsewhere is drier" hint on trip analysis; monsoon areas for found places.
8. **Feb 2027:** RTS Link opens. Update Johor Bahru in `public/land-destinations.json`.
