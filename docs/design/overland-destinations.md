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
| 5 | Scope | About 12 Malaysian coach-network places (Johor Bahru, Desaru, Muar, Malacca, Port Dickson, Mersing, KL, Genting, Ipoh, Cameron Highlands, Penang, Kuantan). Picked "Malaysia coach network". Not picked: Johor and the south only, and Malaysia plus Hat Yai. | "I want to include weather data for land crossing from Singapore such as popular bus routes from Singapore such as johor bahru, cameron highlands etc." |
| 6 | Places reachable by air and road | One place showing both options. Ranking and the trip-length guide use the faster way. Not picked: separate "(overland)" entries. | Picked "One place, both options". |
| 7 | Map | Land-only places are always shown with their own outline and a "🚌 Overland from Singapore" legend chip. Not picked: an optional layer pill. | Picked "Always shown, own outline". |
| 8 | Trip analysis | A "Getting there overland" section, or "Or overland" beside Flights. No invented bus fares. A typed destination within 25 km of an overland place counts as overland. | Agreed with the spec: "Looks good, research the routes and build overland destinations per the spec." |
| 9 | Congestion alert | "Causeway congestion likely" from Singapore and local holiday data, in the summary and Crowds & celebrations. Not picked: no warning. "Weekend crossing" (out Fri/Sat, back Sun/Mon) was Claude's addition. | Picked "Yes, from holiday data". |
| 10 | Sunny picks, seeding and library | The filter becomes "Direct, ferry or overland". The four land-only places are seeded early like ferries. The library gets a 🚌 tag and an "Overland from Singapore" filter. | Agreed with the spec. |

## Pending

1. **RTS Link, February 2027.** The JB–Singapore RTS Link was pushed to February 2027 (announced 2 Oct 2026). Once it opens, update the Johor Bahru entry (modes, times, notes).
2. Bus times come from aggregators and blogs. Re-check them whenever the file is touched.
