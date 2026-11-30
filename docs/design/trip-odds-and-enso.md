# Design: Trip odds, wider history and El Niño / La Niña

Status: **built 19 Oct 2026**, tested on the 4–8 Dec saved dates. Steps 3–5 of the improvement plan were not started.

## Goal

Make the weather answer more reliable than "the same dates over 5–10 years": show odds, use more years, and account for El Niño and La Niña.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Rain around the trip | Full analysis shows rainfall before, during and after the trip over a window of at least 30 days, centred on the trip (a 7-day trip gets about 12 days before and 11 after). Daily charts, and a note if a drier stretch is nearby. | "include the rainfall analysis for duration of before and after the trip dates. Show a minimum 30day range." Picked "Auto, centred, ≥30 days". Rejected: fixed ±15 days, adjustable default 30. |
| 2 | Improve accuracy: steps 1 and 2 only | Build the wider window and more years with odds, then El Niño-weighted years. | "I'm thinking that historical data based on my travel date range may not be sufficient." Then: "Let's start with 1 & 2." |
| 3 | Wider window and years | Slide the trip ±7 days across up to 25 past years; weight recent years and nearer dates. Show odds: mostly dry trip, rain on most days, at least one 20 mm downpour or hot day, likely range of wet days and rain. | Claude's design for step 1. |
| 4 | El Niño / La Niña | NOAA's ONI index stored in the database, refreshed weekly. The current phase is assumed to continue (full strength to 4 months ahead, half at 5–7, none beyond). Same-phase years count 3×, opposite 0.3×. Also checks the place's own record. | Claude's design for step 2. |
| 5 | Save every fetch | All new external data is written to the database. Older years are small padded windows (about 2 units each). If budget is busy, wait at most 20 s for older years, then leave them out and say so. | "When API calls need to be made, write the data to the database to save API budget" |
| 6 | Map and suggestions | Use the ENSO weighting, on the exact dates. The planned ±3-day widening was **reverted**: it would have made stored data count as incomplete (about 11,000 units to refetch). | Made by Claude; the user did not weigh in. |
| 7 | Test with saved dates | Test with the 4–8 Dec saved range, not a trip starting today. | "Prioritise testing for the 4-8 december trip. For testing purposes use saved dates instead of a trip happening today." |

## Not started (the improvement plan)

3. Ensemble forecasts for trips within 2 weeks.
4. Extended-range and seasonal outlooks for trips weeks to months out.
5. An accuracy check comparing past predictions with what happened.

## Pending

1. Run Da Nang 4–8 Dec again after the budget resets to fetch the remaining 13 years.
2. Station records (Meteostat/NOAA) to correct ERA5's light-rain bias: suggested, undecided.
