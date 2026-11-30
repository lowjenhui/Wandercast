# Design: Sunny windows, the first version (was "When to go")

Status: **built 20–21 Oct 2026** as "When to go", renamed "Sunny windows" the same day. The page layout was redesigned on 22 Oct: see [`sunny-windows.md`](sunny-windows.md), which overrides this doc where they differ.
Map, popover and planner-layout decisions from the same sessions are in [`map-popover-and-planner-layout.md`](map-popover-and-planner-layout.md).

## Goal

A reverse destination search: pick a city and see the best time to visit it, based on weather.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | What it is | A reverse search from a city to its best dates. | "I want to build a reverse destination search. This will inform the user when is the best time to visit a particular city based on the weather." |
| 2 | Result | The 3 best start dates (at least 14 days apart) plus a 12-month strip coloured by score, with the worst stretch marked "Avoid" and its reason. Rejected: a month-by-month table, a week-by-week heatmap. | "Looks good, build "When to go" per the spec." |
| 3 | Scoring | Reuse the existing suitability score, so "Pleasant" means the same everywhere. Rejected: trip-type presets (beach, city, hiking, snow). | Same approval as #2. |
| 4 | Crowds and holidays | Shown as ● markers on the strip, not part of the score. Rejected: weather only, and penalising crowded periods. | Same approval as #2. |
| 5 | History not stored yet | Fetch it live on the search lane and store it. Rejected: show "Not stored yet" and queue it. | Same approval as #2. |
| 6 | Spec defaults | Rolling 12 months from today. Trip length 2–30 days, default 7. Weather only: no fares and no forecast. | Claude's defaults, approved with the spec. |
| 7 | Where it opens | A button in the map popover, in the selected Sunny picks card, and on the trip analysis. The search bar's separate "When to go?" button is removed. | "Include the button in the map pop-over … Include the button in the selected card for the destination." |
| 8 | Search bar | A **Fixed / Flexible** switch inside the dates group. Flexible swaps the dates for a trip-length stepper and the button becomes "Find best dates". Rejected: a split submit button, and a small link under the dates. | "Improve the styling for when to go as it looks delinked and becomes quite confusing … perhaps it can be grouped together?" |
| 9 | Name (supersedes the "When to go" and "Flexible" names in #7–8) | **Sunny windows.** Search bar: **My dates │ Sunny window**, button "Find sunny windows", page "Sunny windows: Bangkok", buttons "☀ Sunny windows". Rejected: "Sunny picks" (already the name of the destination list), "Sunniest dates", keeping "When to go". | "Instead of flexible, label it Sunny picks / or something similar to make it more in theme and tailoring it to the product name" |
| 10 | Saved destinations | Each destination on saved Daydream dates gets its full Sunny windows history in the background, after its trip-analysis history, one year per request, on the saved-dates budget. | "For the cities that have been saved in the daydream dates, queue the weather API to retrieve second level analysis of when to go." |
| 11 | Compare-table badge | A small badge under each saved destination's name: ☀ ready, ☀ n/11 downloading, or queued. Asked for a mockup first. | "Where is this compare table? Mock it up to show me how it looks." |
| 12 | Weekend mode | An **Any days │ Weekends** switch by Trip length. Weekend lengths are Sat–Sun (2D1N), Fri–Sun (3D2N), Fri–Mon (4D3N). Only Friday or Saturday starts are scored. The strip shows 52 weekends; Singapore long weekends are highlighted. It opens on Weekends when the place is 3 hours or less away. Rejected: always opening on Any days. May be superseded by [`sunny-windows.md`](sunny-windows.md) #10. | "Able to toggle trip length to weekend dates only especially for nearby trips with short travel/fly time such as johor bahru, desaru, batam, bintan, KL, Penang." |
| 13 | More cards on the page | Reuse four trip-analysis cards: Safety & insurance (as if booking today), Through the year, Seasonal weather (with the months each covers), and Crowds & celebrations (replaces the hidden list). Picked all four. Later reworked in [`sunny-windows.md`](sunny-windows.md) #5, #6 and #11. | "Broaden analysis by reusing cards from the second level analysis to include travel advisory, weather story relevant information to view rainfall through the year, seasonal weather information, crowds and celebrations." |

## Pending

1. Should a "ready" badge in the compare table open Sunny windows when clicked? Asked 21 Oct; no answer.
2. Johor Bahru's seasonal list includes the "Northeast monsoon (Malaysia east coast & Borneo)" risk because the curated area reaches that far south. It may be worth tightening. Not raised with the user.
