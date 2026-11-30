# Design: "How it feels" (feels-like, daylight, nights and cold)

Status: **built 21 Oct 2026.** Feels-like and daylight were later added to the shared Through the year block: see [`sunny-windows.md`](sunny-windows.md) #13 and #17.

## Goal

Turn the weather numbers into what a traveller's days will be like. The user asked what the analysis was missing; Claude listed eight gaps and the user picked three.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Feels-like temperature | Included. | "Include: 3. Feel like temperature" |
| 2 | Daylight hours | Included. | "5. Daylight hours" |
| 3 | Nights and cold | Included (overnight lows, frost nights, snow). | "8. Nights and cold" |

## Not picked

Left out of the pick, so not built: when in the day it rains (hourly rain), sunshine and cloud cover, wind and sea conditions, UV, a day-by-day trip strip, and activity fit or packing advice. Not rejected for good; the user just didn't pick them.

## Pending

1. Nothing open. Any of the unpicked gaps would go through design first.
