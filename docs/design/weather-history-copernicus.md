# Design: Weather history from Copernicus, and a faster weather story

Status: **built 21–23 Oct 2026.** The import has been run for every place the app knows (524).
Spec: [`docs/specs/weather-history-copernicus.md`](../specs/weather-history-copernicus.md).

## Goal

- Get past the Open-Meteo free tier (9,500 units a day) for ERA5 history.
- Download the Sunny windows history in a sensible order.
- Make "The weather story" load from the database without waiting on the API.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Sunny windows download order | First the places on daydream dates, soonest trip first. Then places the user clicked Download on, oldest first. Then popular destinations from Singapore, nearest (shortest flight) first. The library's default sort is "Download order". | "1. Cities in daydream dates (Chronologically) 2. Popular destinations from Singapore, starting with cities nearer to Singapore and require short flight times." Library downloads were put second so a deliberate click doesn't wait behind 113 automatic places; this wasn't challenged. |
| 2 | Popular places and the budget | Popular-place downloads run after the daydream-dates map download, so they never hold up the user's own dates. | They share the 4,500-unit daily allowance for daydream dates. |
| 3 | Getting more data than the free tier gives | Download ERA5 history from Copernicus (free account and key). | Picked option 3. Rejected: a paid Open-Meteo plan, running Open-Meteo yourself, and sharing databases (still possible). Using other IP addresses was advised against, because Open-Meteo's free-tier terms forbid getting around its limits. |
| 4 | Which Copernicus data | ERA5 at 0.25°, the same reanalysis and grid that Open-Meteo serves (`models=era5`). Each place is requested at the grid point Open-Meteo chose for it. | Rejected: overwriting with Open-Meteo later "with better granularity". The two are the same grid, so it would spend credits for no gain. Rejected: ERA5-Land at 0.1°, which covers land only, has fewer variables, and would mean downloading everything again. |
| 5 | Mixing two sources | Every row is marked with its source (`source = 'cds'` or 'om'). No stored value is ever changed. Open-Meteo only fills what Copernicus lacks, which is snowfall. | "Build the Copernicus import with ERA5, mark rows by source, and only use Open-Meteo to fill variables Copernicus can't provide. No overwriting." |
| 6 | Matching Open-Meteo's numbers | Each place gets a height correction, measured as the median difference on days both sources have (KL +1.6 °C, Sapa −2.9 °C). Rain is moved back one hour; sunshine is not. Places with fewer than 30 Open-Meteo days get a 2-month Open-Meteo fetch first (about 5 units). | Found by validating against 10 years of stored days. Result: temperatures within 0.1 °C, rain within 0.25 mm a day. Moving sunshine too made the feels-like highs 0.35 °C low. |
| 7 | Daydream progress bar | The bar counts what's actually stored, no more than once a minute per trip. | "make the daydream progress recount itself so it reflects the Copernicus import." It had stuck at 29% while the import filled data. |
| 8 | Weather story speed | **A.** Don't wait for budget that can't free up in time. **B.** Copernicus fills blank feels-like on older Open-Meteo days. **C.** Missing snowfall never holds up a page; it is queued for the background. **D.** The analysis stops at settled ERA5 days, 10 days ago. | "Discuss why it was behaving slowly … before implementing", then "Go ahead with A, B, C and D." Hanoi went from 15.5 s to 0.04 s. Rejected: loading Lookout stops in parallel, and merging the 26 requests (each takes milliseconds once the waits are gone). |
| 9 | B and "no overwriting" | Copernicus may fill a **blank** value on an Open-Meteo row. It never changes a value, and the row keeps its source. | Raised as a small exception to decision 5 and approved together with A–D. |
| 10 | Snowfall shortcut | Not built: treating snowfall as zero when the day's low stays above about 3 °C. | Offered as an option. It's an assumption, not data. |
| 11 | Import re-runs | By default the import stops at the end of the last full month of settled days. Running it again within a month downloads nothing. | "Fix the import." Before this, every re-run downloaded all ~500 places to add one new day each. |

## Pending

1. **Snowfall backlog.** About 1.8 million Copernicus days have no snowfall. Days the user views are queued for Open-Meteo. The rest fill at the lowest background priority, which takes a long time on the free tier.
2. **Daylight saving.** The import uses each place's current UTC offset all year. For places with daylight saving (London, Helsinki), a few hours around the clock change can land on the neighbouring day. This has not been measured.
3. **The Finland daydream stop** is saved at the middle of the country (64°N, 26°E), not a city. I asked whether a city such as Rovaniemi or Helsinki was meant; no answer yet.
