# Design: Compare destinations under a daydream date, and flight-time guide

Status: **built 20 Oct 2026.**

## Goal

Under a saved date range, keep a short list of probable destinations to compare, and suggest places whose travel time suits the trip length.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Probable destinations | Each saved range holds up to 8 destinations. A compact table per range: weather rating, dry-trip odds, likely rain, high, flight or ferry time, a ● for crowd or price alerts. Click a row for the full analysis. | "allow user to add probable destinations like danang, hcmc, etc. for the user to quickly reference the location information for comparison". Picked "Side-by-side comparison table". |
| 2 | Where to add | Only from a search box in the saved-dates card. | Picked "In the saved-dates card" only. Not picked: from the trip analysis, from suggestions and the map. |
| 3 | Prefetch | Adding a destination prefetches its full weather in the background (about 300 units the first time), ahead of the map-wide prefetch. | Picked "Prefetch and store when added".
| 4 | Ideas by trip length | Under the table: "Ideas for N days" with the top 5 places that fit, each with "+ Add". Uses stored weather only. | "Suggest destinations based on the travel duration and corresponding travel time to the destination." |
| 5 | Flight-time guide (Balanced) | Max one-way direct flight: day trip 1.5 h; 2D1N 3 h; 3D2N 5 h; 4–5 days 6 h; 6–9 days 8 h; 10–14 days 13 h; 15+ any. Ferries always fit. | The user's example: "a 3D2N trip should have a flight time of <8hrs". Asked "What are reasonable travel times for trip locations. Help to suggest." Answer: "I liked the balanced time duration, but we have made exceptions for Japan (Tokyo)." Not a plain pick of "Balanced"; the exceptions list (#6) came from a second question. |
| 6 | Exceptions | Japan is allowed from 3D2N by default. The user can add or remove a country or city with a minimum trip length in an editable list. | Picked "Editable exceptions list" over all Japan, Tokyo only, and Japan from 4–5 days. |
| 7 | Compare runs at 95% stored | A row's comparison runs once 95% of its history is stored; the last few days come from the interactive budget. | Claude's choice, made after the saved-dates lane capped out during testing; not discussed. |

## Not picked

- **Relaxed** (3D2N ≤8 h, as the user's example) and **Strict** limits.
- **Mini cards** or **tabs** instead of a table.
- **Ideas in the main suggestions panel only, or in both places.** Picked: in the saved-dates card.

## Pending

1. Adding from the trip analysis or suggestion cards: easy to do later, not asked for.
2. Sunny picks does not use the trip-length limit by default.
