# Design: Find a city on the world map

Status: **built 21 Oct 2026.**
Code: `src/components/MapFinder.tsx`, `src/lib/placeSearch.ts`, `WorldWeatherMap` 'place' target.

## Goal

The user wants to look up a city's current conditions and then its rainfall and monsoon picture without re-searching.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Entry point | A finder on the map (`WorldWeatherMap`). The top SearchForm bar stays for trip analysis only. | — |
| 2 | Button | A 🔍 button at the top of the zoom stack (+ / − / SG) opens a search field over the map's top-right corner, with results below it. | — |
| 3 | Coverage | Local lists first (`cities.json`, destinations including via and ferry, countries), then Open-Meteo geocoding as a fallback. | — |
| 4 | Places with no data | Rainfall views are free for any place. In "Right now", a place with no saved data shows "Load current weather" (about 2 units) instead of fetching automatically. | — |
| 5 | On select | Zoom, pin, and open the current view's details panel. | — |
| 6 | Pin | The pin stays across Right now, Your dates, travel months and Month by month. Today views clear the pin. | — |

## Pending

1. Monsoon regimes have only label anchors (no areas), so a found place's rainfall popover shows its 12-month rainfall but no named monsoon. Not done. (Later zone work is in [`climate-zones-and-rainfall.md`](climate-zones-and-rainfall.md).)
2. Treat these choices as settled. Further UI changes follow the design-first rule.
