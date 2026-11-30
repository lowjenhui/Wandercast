# Design: Sunny windows redesign, Through the year and currency subtitles

Status: **built 22 Oct 2026**, including the adjustments in decisions 10–19 (checked in the code 2026-11-30).

## Goal

Make Sunny windows match the trip analysis and Puff's Lookout, and share one "Through the year" block and one currency subtitle across the pages. Visual language follows [`puffs-lookout.md`](puffs-lookout.md): cream cards, outlined status pills, sky-blue "New", coral decorative only.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Header card | Like the Lookout's: a sky-blue top band, **one Puff** (searching while loading, then happy or sleepy by how good the best window is), the kicker "Sunny windows", the place, and the controls (Any days / Weekends, trip length). | — |
| 2 | Summary row | Same order as the other pages. Weather outlook shows the best period plus what to avoid. Air quality shows the AQI right now. Safety & insurance is judged as if booking today. | — |
| 3 | Typical air | Waits on the air quality layer design (owned by another session). | — |
| 4 | Recent alerts | A strip under the summary row, then the windows card (content unchanged). | — |
| 5 | The weather story card | Groups all the weather information like the analysis page: headline and badges; Through the year (chart and table, plus new feels-like high, humidity and daylight rows); two boxes (Seasonal weather, El Niño / La Niña); Rain lately. | The user's choice. The user asked to group these for consistency. |
| 6 | Crowds & celebrations | A full-width card: month groups in the analysis row style, plus China holidays and Singapore long-weekend boxes. | — |
| 7 | Rain lately placement | The last section of the weather story on the trip analysis, the Lookout and Sunny windows. It keeps each page's timing rule (`rainLatelyDue`). Sunny windows always shows it. | Adopted 22 Oct 2026, for consistency. |
| 8 | Rain lately on the Lookout | Once the weather story folds (within 16 days), Rain lately shows at the end of The weather forecast card instead, so it isn't hidden. | — |
| 9 | Getting there | The grid of small cards goes. | Not chosen. |
| 10 | Header controls | The title and currency on top, then one labelled row: **Trip** [Any days / Weekends] and **Length**. Length is a stepper for any days, or 2D1N / 3D2N / 4D3N chips for weekends. | Agreed 22 Oct 2026. |
| 11 | Shared "Through the year" | One block on Sunny windows, the trip analysis and the Lookout. It replaces the analysis's plain "Rainfall through the year" chart. Sun times are local on the 15th of each month. The trip's months are highlighted on the analysis and the Lookout. | Agreed 22 Oct 2026. |
| 12 | Through the year rows | **Superseded by 17 for the row list.** First proposal: chart plus a table with rows for rain mm, wet days, high, low, feels-like high, humidity, daylight, sunrise and sunset. | — |
| 13 | Feels-like for every month | Request apparent temperature with the main history. Places already stored refetch once, on the background budget. | The user's choice over an estimate. |
| 14 | Currency display | Plain subtitle text, not a chip. The rate only, e.g. "S$1 = ฿25.9 today". | A chip looked bloated and can't be clicked. The user declined trends. |
| 15 | Large units | Flip when S$1 is worth over 100 units: "¥1,000 = S$8.80" or "₫100,000 = S$5.15". | — |
| 16 | Currency placement | Sunny windows: under the city, as "The next 12 months · S$1 = …". Lookout: its own quiet line under the dates (one per currency). Trip analysis: a subtitle under the title. Hidden for Singapore. | — |
| 17 | Through the year layout A | **No axis:** each bar carries its mm value, and the Rain mm row is dropped. **One grid for chart and table:** a label column of about 104px (empty beside the bars), then 12 equal month columns. Bars fill about 60% of a column. Trip months are tinted in both. Table rows in order: wet days, high, low, feels-like high, humidity, daylight hours, then sunrise · sunset as one row with both times stacked. On a phone, chart and table scroll sideways together with the label column pinned. | Chosen 22 Oct 2026. The user found a y-axis broke the alignment, and asked to keep feels-like, humidity and daylight explicitly. |
| 18 | Currency source | open.er-api.com with base SGD, one request a day, stored in SQLite. Currency from world-countries. Built in `server/fx.ts`. | — |
| 19 | "Not a forecast" note | Moves out of the header into The weather story's subtitle. | — |

## Pending

1. Typical air in the summary row waits on the air quality layer design.
2. Further changes go through design first.
