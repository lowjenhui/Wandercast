# Design: Fares, live flights and flight rules

Status: **built 20 Oct 2026.** Not checked live: a weekend trip and a Japan connecting route (tests cover both). Later sessions may have changed details.

## Goal

Show airfare value for trips from Singapore with real data: cached Travelpayouts fares, live Google Flights prices via SerpApi, always in SGD, with rules that pick flights fitting a working week.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Fares survive empty tokens | Every fare response is saved in the database. Fresh saves (6 h) are used without a call; if the API fails or has no token, the last save is shown with a "saved on …" note. Past departures are hidden; a save is deleted when all its departures have passed. Fares for destinations under saved dates are prefetched in the background. | "Ensure that the flights read I saved into the database so that the user does not see empty information when the API tokens have run out". Answers: "Cache-first + fallback", "Show with 'saved' note", "Viewed + saved-dates prefetch", "Until departure passes". Rejected: fallback only, silent display, only-what's-viewed, forever and fixed-age retention. |
| 2 | Live prices | Add SerpApi (Google Flights): live round-trip options for exact dates, with Google's price rating and a link to Google Flights. The cheapest live price drives the value verdict; the user's own entered fare still wins. | "Lets add SerpApi" |
| 3 | Search budget | Monthly counter, default 250. Background searches stop at 60% (later 150 used) to leave searches for the user. Repeats within 6 h are free. | Claude's defaults, not discussed. |
| 4 | Currency | Prices come back in SGD from one setting (`FARE_CURRENCY`, default SGD). A "Prices in SGD (S$)" badge sits on the Flights section titles ("Up, up and away", "All aboard!"). | "Set the configuration to return prices in SGD. Include a label on the app somewhere." Answers: "Make it a setting", "Flight section title", "Prices in SGD (S$)". Rejected: hard-code, header pill, footer, "SGD" alone, spelled-out wording. |
| 5 | Outbound, weekday | Leave at **18:00 or later**, fixed. | "Either find flights departing 6pm or later (with no check-in baggage), so they are work friendly and not require more leave". Then "Keep it fixed at 6pm." |
| 6 | Outbound, weekend, holiday or no evening flight | Look for flights landing at the destination **06:00–09:00** local, for daylight there. Fallback: the earliest arrival after 09:00. | "early-morning flights to optimise reaching the destination 06:00–09:00 to enable sufficient daylight hours to explore at the destination." |
| 7 | Return | The trip's end date is the day you **land in Singapore**. If it is a workday, land by **06:00**. Otherwise leave the destination at 22:00 or later. A 1–3am landing before work is fine. | "Day landing in Singapore will be the most accurate". "I would like it to return by 6am so I can make it to work the next day". The first draft said 7am and "10pm or later". Late landing: "Yes". |
| 8 | Non-stop | Prefer non-stop, especially on short trips (4 days or fewer). Connections must be short: 60 min to 2.5 h layover, no overnight, no airport change, at most 3 h longer than non-stop. On short trips a connection shows only if at least 20% cheaper. Ranked lower, not hidden. | "Prioritise flights that are non-stop. Especially for short travel dates." "(they need to be short. No long layovers)". Limits: "Recommend what is better." |
| 9 | Japan exception | A one-stop flight counts as good when the price is reasonable and the times fit the rules. | "My preference for flights to Japan is when they are both reasonably priced and only incur a short layover." |
| 10 | Ranking | Flights that meet the time rules first, then most hours at the destination, then price. Hours compare in 2-hour steps so price decides near-ties. Each row shows hours at the destination. | "Hours at destination will be great". The 2-hour step is Claude's choice, flagged for the user to change. |
| 11 | Flexible dates | Suggest dates ±1 day only when at least 15% and S$50 cheaper, screened with cached Travelpayouts fares and confirmed with at most one live search. Show the change in leave days. | "If there are flights +-1 day of the travel duration that are significantly cheaper;. Include those in the suggestion." The thresholds and the screen are Claude's defaults; the user did not answer that question. |
| 12 | Baggage | A label per carrier showing the assumed checked-bag fee each way, plus the carry-on allowance for the flight. Not added to the total. | First: "Estimate baggage prices based on similar flights for ease of calculating the total flight costs". Then: "No need to add to total cost outright." and "Indicate the luggage allowance for the carry-on based on the flight". The second overrides the first. |
| 13 | Red-eye | A 🌙 Red-eye badge on any flight in the air between 01:00 and 05:00 departure-city time, flagged per leg. Flag only, no lower rank. | "When there is a red-eye flag, indicate it accordingly". "Flag only. No need to rank lower." |
| 14 | Middle East toggle | On/off filter hiding **connections** through Gulf and Levant airports, plus Iran, Iraq, Yemen. On by default. Turkey and Egypt are allowed. Non-stops are never hidden. | "Build a toggle to filter flights (on-off) that transit through the middle east". Turkey/Egypt: "No". On by default: "Yes". |
| 15 | Long haul | Fastest flight 10 h or more counts as long haul. Prefer non-stop to maximise time there. A non-stop that is very expensive (40% or S$400 more than the best connection, whichever is less) stays listed, ranked after connections, with the extra cost noted. On a workday long-haul return, rank by latest departure and label "plan a leave day". | "For long haul flights around 12hrs (e.g. flying to london), prioritise direct flights unless they are very expensive. I want to maximise the time at the destination." "Show the option, deprioritised for further contemplation". Returns: "(a)". The 10 h and 40%/S$400 numbers are Claude's; the user did not object. |
| 16 | Long-haul pricing | Add a round-trip search. Show connections Google lists as top picks even with long layovers, badged "Google pick", priced as one ticket. | "Add round trip search". "Show what google api recommends as I believe the long haul price should account for the transit where displayed" |
| 17 | Airline logos | Show each airline's logo from Google (20 px, name on hover, code badge if it fails). | "Include an icon for flights with airflights loaded from the API for easy visual identification" |
| 18 | Rules are editable | Rules, airline baggage table and the toggle live in a "Flight rules" editor, saved in the database. Prices are two one-way tickets added together (3 searches per trip, 4 on long haul). | Claude's design; the user said go ahead. |

## Not picked

- **Other data sources:** Duffel (sandbox only), FlightPowers and FlightAPI.io (tiny free tiers), Amadeus and Kiwi (unclear or invite-only). AeroDataBox (real scheduled durations, route check) and Aviationstack were suggested for schedules; no decision.
- **If SerpApi stayed blocked:** SearchApi.io, Ignav, Bright Data, Apify, or leave it. The user got a key, so not needed.
- **Hide connections instead of ranking them lower:** not chosen.

## Pending

1. **Not checked live:** a weekend trip and a Japan connecting route.
2. **One-way sum vs return ticket.** A return ticket on one airline can be cheaper; each table links to Google Flights to check.
3. **Open numbers:** the 15% / S$50 flexible-date threshold and the long-haul 10 h and 40% / S$400 limits were proposed, not confirmed.
4. **Internal name** `priceSgd` stays if the currency changes.
5. **Schedule source** for real flight times: suggested, undecided.
