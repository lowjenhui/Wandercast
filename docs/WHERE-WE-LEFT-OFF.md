# Where we left off

Updated 2026-11-30 (UNESCO design doc and spec added). Update this in place at the end of every round of work.

## State right now

- **Repo:** `~/Wandercast/wandercast`, branch `main`, level with `origin/main` (github.com/lowjenhui/Wandercast, private). The October work was committed as `b8d2ad4` on 2026-11-30. Nothing is uncommitted.
- **Tests:** 232 passing in 36 files (`npm test`, 2026-11-30). `npm run build` passes, with only the chunk-size warning (the 10m country outlines are 3.6 MB).
- **Running app:** checked 2026-11-30 on the no-seed server (port 5180). The home page and Weather library load, with 513 places in the library and 512 ready for Sunny windows. No console or server errors.
- **Weather DB** (`data/weather.db`, git-ignored): `era5_daily` has 1.87 M Copernicus rows up to 2026-10-12, 176 k older Open-Meteo archive rows and 45 k forecast rows up to 2026-11-20. No import is running, and the 21 Oct full Copernicus run is no longer in progress.
- **No deploy.** This is a local app only.

## Recently shipped

Feature notes live in the README; full decisions are in project memory (one file per feature). Features with their own write-up have a design doc in `docs/design/` and a spec in `docs/specs/`.

- UNESCO World Heritage: neutral 🏛 chip and expanding rows, filter and sort, "more in <country>" lists, map layer with "Add to library", Sunny windows card. Files: `server/unesco.ts`, `src/lib/unesco.ts`, `src/components/Heritage.tsx`. Docs: `docs/design/unesco-heritage.md`, `docs/specs/unesco-heritage.md`. Built 23 Oct.
- Weather library as a bucket list: 🎈 wander list, best-months strip, regions, collapsed filters. Files: `WeatherLibrary.tsx`, `src/lib/monthRatings.ts`. Built 22 Oct.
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
| Mascot | One Puff per page | A second Puff looked cluttered |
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
| Flooding | ReliefWeb dropped (needs an approved appname) | — |

## How to work here

- Commands, ports and API budget: `~/.claude/runbooks/wandercast.md`.
- The session folder is `~/Wandercast`; git lives one level down (`git -C wandercast …`).
- For UI work, use the `wandercast-noseed` preview (port 5180). It doesn't spend Open-Meteo budget.
- Changes under `server/` need a dev-server restart.
- Embassy feeds send over 16 KB of headers, so use `node:https`, not fetch.
- whc.unesco.org sits behind Cloudflare. Only link to it; don't fetch from it.

## Next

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
