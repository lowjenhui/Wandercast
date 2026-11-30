# Design: Monsoon tab (rainfall heat map)

Status: **built 19 Oct 2026.** The extra visualisations (decision 6) were mocked up, not built.

## Goal

Show how rain moves across the year on a map, so the user can see monsoon belts and choose a travel month, without any weather API calls.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Placement | A third map tab: Right now, Your dates, **Monsoon**. | "Include a general monsoon map in one of the tab to show a heat map of precipitation across the months." Answer: "Third tab on the main map". Rejected: a separate card. |
| 2 | Data | Bundled NOAA GPCP v2.3 1991–2020 monthly normals, land and sea, 2.5° grid, built into `public/rainfall-normals.bin` by `scripts/build-rainfall.py`. Zero API calls. | "Go ahead and build the monsoon map as planned." Answers: "Bundled climate normals", "GPCP 1991–2020, land + sea", "Smooth gridded heat map", "Total monthly rainfall (mm)". |
| 3 | Look | Smooth heat map of rainfall in mm per month. Month slider and play button. Opens on the travel month. "My travel months" limits the slider. Monsoon labels (17 regimes, each with a weather-service link). Hover anywhere shows the month's rainfall, 12 bars, yearly total, wettest and driest months. | Extras picked: "On my travel months create a toggle to view the rainfall as well,Month slider with play,Monsoon labels,Jump to my travel month,Hover details". |
| 4 | Your dates tab | A Ratings / Rainfall toggle. Rainfall shows the heat map for the trip's month, weighted by days if it spans two. A "My travel months" toggle in the Monsoon tab limits the slider and play. | Answer to "which do you mean?": "Both". |
| 5 | Caveat on screen | Says it shows typical climate, not a forecast; the grid is coarse. | — |
| 6 | Other ways to show a monsoon | Mocked up five for Southeast Asia, nothing built: A wet-season view (peak month, start month, wet months), B share of the year's rain, C rain belt by latitude, D twelve small maps, E city rain rings. Claude suggested A and E (a recommendation after the mockups, not a user decision; before them Claude had recommended a peak-month map plus an onset/withdrawal view in the Monsoon tab). | "What are other methods of visualising a monsoon on 2D?" then "Mock up how some of these visualisations can look like without changing wandercast". No pick made. |

## Not picked

- **Data:** WorldClim (land only), ERA5 normals (needs a Copernicus key), stored ERA5 history (patchy).
- **Style:** colour by country or city, or both.
- **Metric:** share of the year's rain, wet days per month.
- **Placement:** a separate card below the map.

## Pending

1. **Mockups A–E:** no decision on whether to build any.
2. **Not checked:** dark mode.
3. Later docs ([`climate-zones-and-rainfall.md`](climate-zones-and-rainfall.md)) changed the rainfall map footprints and added finer data.
