# Design: Weather library as a bucket list

Status: **built 22 Oct 2026**, with the map's 🎈 filter added 23 Oct. UNESCO additions are in [`unesco-heritage.md`](unesco-heritage.md).
Spec: [`docs/specs/weather-library.md`](../specs/weather-library.md).

## Goal

Turn the library from a technical download list into a planning bucket list: where you'd like to go, how you'd get there, and when it's good.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Columns | Place · Getting there · Best months · Next good spell · ☀ Sunny windows. The years bar, range and Ready badge are gone. | "the bar to indicate year progress is not required … condensed the technical data". Picked Best months, Getting there and Next good spell. "For your dates" was offered and not picked. |
| 2 | Readiness | Shown only when a place isn't ready: "Gathering history · 6 of 11 years". | Picked "Only when not ready" over a small icon. |
| 3 | Best months colours | The same palette as Sunny windows, including Generally pleasant (light green) and no-data grey. | "Ensure the best months colour palette is consistent to that in sunny windows" |
| 4 | Colour key | Behind an ⓘ on the Best months header, not a visible line. | Picked the ⓘ to reduce clutter. |
| 5 | Header alignment | Each column header sits over its data, all left-aligned. Only the action is right-aligned. | "Align columns headers to the data in each row" |
| 6 | Regions | Region chips filter the table. With All, the table is grouped into region sections with a heading and count. Southeast Asia is separate from the rest of Asia. | Picked "Region chips + grouped rows". Rejected: two groups only, and a dropdown only. |
| 7 | Region styling | Display-font heading, a region emoji, count pills and a dotted sky-blue underline. | Asked if it was "consistent with Wanderlast visual design". The first grey uppercase band wasn't. |
| 8 | Collapsing | Click a heading to fold it (▾/▸). A folded heading keeps its count and 🎈 count. Collapse all / Expand all. | Picked "Click heading + Expand/Collapse all". |
| 9 | Filters | Behind one ⚙ Filters button. Only active filters show, as ✕ chips. | "the filters can be collapsed to reduce clutter. Hide chips when not filtered." |
| 10 | Filter set | Region, Getting there, Travel time, Good in a month, MFA advice, Recent alerts. | Picked all four extra filters offered. |
| 11 | MFA filter | Three toggle chips. "Defer all travel" is hidden by default and shown as a quiet note, not a chip. Each place uses its own MFA area, not its country's level. | Picked "Three toggle chips" over one switch. |
| 12 | Group by | Region (default), Country, Getting there or Flight time, or none. | Picked Country, Getting there and Flight time. |
| 13 | Sort | Nearest first (default), 🎈 Wander list first, Driest in a month, Download order, Most years, Name. | Picked Nearest first, Wander list first and Driest in a month. "Best for my dates" was not picked. |
| 14 | Wander list symbol | 🎈 hot-air balloon, toggled per place (cities, not countries). The ★ "on your saved dates" marker stays. | Picked the balloon over 🧭 and a Puff cloud. |
| 15 | Wander list reach | A Show option in the library, a tag in Sunny picks, and a line in map popovers. It never changes ranking. | Picked all three. |
| 16 | Wander list on the map | A "🎈 Wander list" pill with Via places and Advisories, off by default. On, it shows only wander-list places with balloons. Remembered per browser. | "the map is getting cluttered. I want to be able to toggle wander list balloons as a filter." Picked "Show only wander list" over balloons on/off only. |
| 17 | Row action | "☀ Sunny windows", a light outlined button. The place name also opens it. | Picked over keeping "Open". |
| 18 | Original page (20 Oct; superseded in part by #1, #2 and #17) | A list of every place with stored history, on its own page opened from "📚 Weather library" in the top bar. Not picked: a section in the planner side panel, or inside "About this map & data". | "I want to be able to view a list of all the cities that have sufficient weather API downloaded into the DB." Picked "Own page from the header". |
| 19 | Original columns and status (superseded by #1 and #2) | Place, years stored (e.g. 11/11), year range and a status: Ready (at least 10 of 11 years), Partial, Queued or Downloading. Saved destinations marked ★ and always listed. | — |
| 20 | Original actions (superseded by #17 for "Open") | Search, a Ready / Partial / Saved filter, sort by name or years. **Open** for ready places; **Download** queues a place that isn't ready, on the background lane. | — |

## Rejected or not picked

- A visible colour-key line under the search row (decision 4).
- "For your dates" and "Best for my dates" (decisions 1 and 13).
- Balloons always drawn on the map (decision 16): they cluttered it.

## Known limits

- **Month vs window.** Each month is rated on its average, so a month can differ slightly from Sunny windows' 4-day cells. Both use the same scoring.
- **First load.** The first library load after a server start takes about 4 s while monthly ratings are worked out (the scan blocks the server). Later loads reuse cached scans until the stored weather changes (since 1 Dec; it was a fixed 2-minute cache, which re-froze the server every 2 minutes while the library was open).
