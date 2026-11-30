# Design: Overland destinations from Singapore

Status: **built Oct 2026** (agreed 21 Oct 2026).
Data: `public/land-destinations.json`.

## Goal

Add coach, bus and train trips from Singapore. The user wanted bus routes cohesive with the ferry and via patterns, the map and the weather library.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Data file | `public/land-destinations.json`, 12 Malaysian places, compiled Oct 2026. | — |
| 2 | Merging | Places within 25 km of an existing flight, ferry or via place merge into it: one place, both ways, the faster way ranks. | Reason: cohesion with the ferry and via patterns. |
| 3 | Land-only places | Johor Bahru, Muar, Port Dickson and Mersing are their own map places, with a dash-dot outline. | — |
| 4 | Causeway congestion alerts | Come from SG and local public-holiday breaks. School holidays aren't in the data. | — |

## Pending

1. **RTS Link, February 2027.** The JB–Singapore RTS Link was pushed to February 2027 (announced 2 Oct 2026). Once it opens, update the Johor Bahru entry (modes, times, notes).
2. Bus times come from aggregators and blogs. Re-check them whenever the file is touched.
