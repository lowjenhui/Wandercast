# Design: Find a city on the world map

Status: **built 21 Oct 2026.**
Code: `src/components/MapFinder.tsx`, `src/lib/placeSearch.ts`, `WorldWeatherMap` 'place' target.

## Goal

The user wants to look up a city's current conditions and then its rainfall and monsoon picture without re-searching.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Entry point | A finder on the map (`WorldWeatherMap`). The top SearchForm bar stays for trip analysis only. | Chose "On the map (Recommended)"; rejected "Top search bar" and "Both". The user asked: "I want to build a functionality that allows users to find a city on the map. I'm not sure which should be the entry point of this functionality. Whether it's the searchbar, but I'm thinking it should be for the map conditions right now, and allowing the user to see the rainfall & monsoons visualisation. Walk me through the design decisions before implementation." Approved: "Build it." |
| 2 | Button | A 🔍 button at the top of the zoom stack (+ / − / SG) opens a search field over the map's top-right corner, with results below it. | Chose "Icon in zoom stack (Recommended)"; rejected "Always-visible field". |
| 3 | Coverage | Local lists first (`cities.json`, destinations including via and ferry, countries), then Open-Meteo geocoding as a fallback. | Chose "Known + geocoding (Recommended)"; rejected "Known places only". |
| 4 | Places with no data | Rainfall views are free for any place. In "Right now", a place with no saved data shows "Load current weather" (about 2 units) instead of fetching automatically. | — |
| 5 | On select | Zoom, pin, and open the current view's details panel. | Chose "Zoom, pin, keep across views (Recommended)"; rejected "Zoom and pin, reset per view". |
| 6 | Pin | The pin stays across Right now, Your dates, travel months and Month by month, in the form each view uses (city, destination or country); rainfall keeps it as it is. It is cleared by clicking empty map in a ratings view, Esc (not while typing in the finder, where Esc only closes the finder), the panel's ✕, or a view where that place has no form. Checked against `WorldWeatherMap.tsx` 2026-12-01. | Chose "Zoom, pin, keep across views (Recommended)". The earlier text "Today views clear the pin" matches neither the code nor the transcript. |

## Pending

1. Monsoon regimes have only label anchors (no areas), so a found place's rainfall popover shows its 12-month rainfall but no named monsoon. Not done. (Later zone work is in [`climate-zones-and-rainfall.md`](climate-zones-and-rainfall.md).)
2. Treat these choices as settled. Further UI changes follow the design-first rule.
