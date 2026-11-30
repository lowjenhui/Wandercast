# Design: Holidays, events and China break check

Status: **built 18 Oct 2026.** China dates from 2027 are provisional.

## Goal

Warn about crowds and price spikes from public holidays and big local events, in the destination preview and in the trip analysis.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Analysis section | A "Holidays & events" section (now "Crowds & celebrations") between Weather and Flights. Lists public holidays and local events, weekend or long-weekend effect, and why prices rise. | "include public holidays and local events during weekends (especially huge events that will jack up the prices such as - kenting music festival)." |
| 2 | China holiday banner | When dates are set, say if they overlap a China public holiday break, and show breaks just before or after. | "indicate if the travel dates coincide with any china public holidays" |
| 3 | Destination preview | When a destination is chosen, list its holidays and crowd events for the dates. | "when the country is populated, show a list of public holidays and local events which leads to crowds as well." |
| 4 | Stored in the database | Holidays and events are written to SQLite for fast lookup; each country is fetched once and refreshed every 30 days. | "Write the country public holiday and event data to a database for fast retrieval" |
| 5 | Sources | Google public holiday calendars, with Nager.Date as a fallback (it misses Thailand, Malaysia, Taiwan, India). 36 curated recurring events, each labelled by how its date is worked out. | Claude's choices. |
| 6 | Spring Scream | Dates unconfirmed for 2026 and 2027; tied to Taiwan's early-April long weekend and labelled "typical timing, confirm locally". | The user named the Kenting festival. |
| 7 | Singapore long weekends | Shown too, since flights out of Changi fill up. | Claude's addition. |

## Pending

1. China dates from 2027 are provisional until the State Council publishes (usually November).
2. Spring Scream dates not confirmed.
3. Later docs (`layout-polish-oct-2026.md`, `puffs-lookout.md`) changed the chips and added departure-side alerts.
