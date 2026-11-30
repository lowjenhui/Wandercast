# Design: Recent rain vs normal, and trip-odds wording

Status: **built 21 Oct 2026.** River flow (phase 2) is not designed yet (see "Pending").
Spec: [`docs/specs/recent-rain.md`](../specs/recent-rain.md).

## Goal

Two things came up in one session:

- **Flood signal.** The Sep–Oct 2026 Bangkok floods weren't on the map: GDACS, the app's only hazard feed, listed just three Green floods (Italy, France, Ukraine) on 21 Oct. The user asked where flood data could come from.
- **Odds wording.** On Da Nang (4–8 Dec), "Mostly dry trip 8%" and "Rain on most days 82%" read as a contradiction. The 8% was a low chance of a dry trip, but the label read as a verdict.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Odds tile labels | Labels say they are chances: **Chance of a dry trip**, **Chance of rain most days**, **Chance of a downpour**, **Chance of a hot day**. | "reword the odds tiles so they read as chances (e.g. 'Chance of a dry trip')" |
| 2 | Verdict under each chance | One word under the number: rare (<5%), unlikely (<35%), possible (<65%), likely (<95%), near-certain. The colour still says whether the outcome is good or bad. | "add a one-word verdict to the 8%". Applied to all four tiles for consistency. |
| 3 | Dry-trip subtitle | Said in dry days: "at least 4 of 5 days dry", following trip length. Previously "at most 1 wet day of 5". | "flip it for dry as it is confusing for the user to do the mental gymnastics". Rejected: keeping the wet-day wording. |
| 4 | Where the dry wording applies | The analysis tile, the compare table's "Dry trip" column tooltip, and the README. | Picked "Tile + compare table". Rejected: the tile only. |
| 5 | Dry-day threshold in the subtitle | Not shown; the page footer already defines a wet day as ≥1 mm. | Picked "No, keep it short". Rejected: "(under 1 mm)" in the subtitle. |
| 6 | Flood data sources | **Recent rain vs normal first**, river flow (GloFAS) as phase 2, **ReliefWeb dropped**. | "Mock up the recent rain vs normal signal first (map + destination card), with river flow as phase 2. Drop ReliefWeb for now." The user first picked all three; testing then showed ReliefWeb needs an approved app name (403 without one) and its feed had no Thailand flood entry. Rejected: Thai-only sources (TMD warnings, GISTDA maps), because there's no common global feed. |
| 7 | Levels | **Wetter than usual:** ≥1.5× normal over 30 days or ≥2× over 7 days. **Much wetter:** ≥2× or ≥3×. Places with under 30 mm of normal rain in 30 days are never flagged. | Picked "1.5× and 2×". Rejected: adding a "drier than usual" flag. |
| 8 | 7-day minimum | The 7-day trigger also needs ≥30 mm of rain. | Added while building, so one shower in a dry week can't read as 2× normal. |
| 9 | Map marker | A blue ring around the rating dot, thicker for Much wetter, in the Right now view only. "Wet lately" legend chip. | Picked "Blue ring on the dot". Rejected: a droplet icon beside the dot (more clutter). |
| 10 | Map popover | "Last 30 days: N mm, N× normal (N mm) · rain on N of 30 days, usual N", with a badge when flagged. Shown even when current weather isn't loaded. | From the agreed mockup. The no-current-data case was a fix during checks. |
| 11 | When the "Rain lately" card shows | On the trip analysis and Puff's Lookout, from 30 days before the trip until it ends. Hidden when too little is stored. | Picked "Trip within 30 days". Rejected: only when unusual, and always. |
| 12 | Card contents | 7-day, 30-day and wet-day tiles, 12 weekly bars against a normal line, and a caution to check local flood news when flagged. When not flagged it says "Nothing unusually wet lately." | From the agreed mockup. "About normal" was replaced because Malacca was 0.7× normal, which isn't normal. |
| 13 | Data cost | No new API calls. Each forecast fetch also asks for the past 12 days (still 2 units) and keeps 35 days of them, to bridge the ~10 days before ERA5 settles. | Kept within the free tier. |
| 14 | Hoi An on the map | Unchanged: behind the Via places toggle, and findable with the 🔍 finder. | Picked "Leave as is". Rejected: an always-on list of about 10 top via places (my recommendation), and remembering the toggle across page loads. |

## Data source choice

- **GDACS** (already used) misses rain-driven and regional floods like Bangkok's.
- **Recent rain vs normal** works anywhere from data the app already stores. Bangkok had 432 mm in the 30 days to 20 Oct against about 265 mm normal (1.6×, Wetter than usual). That's only moderate, because much of the water came from rivers upstream.
- **GloFAS river flow** (Open-Meteo Flood API) explains the Bangkok flood: about 3,775 m³/s on the Chao Phraya at 13.70, 100.50. But the city's own grid cell reads 4 m³/s because it misses the river.
- **ReliefWeb** needs an approved app name, and Thailand handles most floods without an international appeal, so it isn't listed.

## Pending

1. **River flow (phase 2).** Needs its own design pass: picking the river's grid cell rather than the city's, and comparing flow with past years. For chosen destinations, not every map dot.
2. **Coverage.** On build day only 12 places had a full 30 days (Bangkok didn't), because past forecast days are only stored from the first forecast refresh after this change. Coverage after that hasn't been re-checked.
3. **Duplicate ERA5 points.** Some cities have two stored grid points (e.g. Da Nang and Bangkok, 0.01° apart), which doubles rows for those years. It doesn't change any result, but it was noticed and not looked into.
