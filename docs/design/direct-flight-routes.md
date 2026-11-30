# Design: Direct-flight routes with start dates

Status: **built 20 Oct 2026.** README "Direct flights from SIN" row describes the behaviour.
Code and data: `scripts/build-direct.mjs`, `scripts/direct-overrides.json`, `public/direct-cities.json`.

## Goal

Show new airline routes (first case: Scoot to Guiyang, starting 26 Oct 2026) before their first flight, but count them as direct only for trips on or after the start date.

The user first asked: "Has the scoot destination map been populated as wandercast destinations ?" Result on 20 Oct: all 85 destinations on Scoot's map (read off an image, since the page has no data feed) were already Wandercast destinations. Guiyang was in the data but without a Scoot tag.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Routes Wikipedia marks "begins / resumes / ends <date>" | Keep them with their date. A route counts as direct only for trips departing within its dates. Before the start the map tooltip says e.g. "Scoot from 26 Oct". Routes that have already ended are dropped, and a start date already passed is cleared. | "Yes: keep 'begins' routes with a start date, use them only for trip dates on or after it, and add a manual overrides file starting with Scoot to Guiyang from 26 Oct 2026." Before this the build threw those routes away. Rejected (Claude's framing, not the user's): waiting until the route's first flight. |
| 2 | Manual overrides file | `scripts/direct-overrides.json` holds routes announced before Wikipedia lists them: airline, airport code, optional start and end dates, source, date added. The build says when an entry can be deleted. | Part of the "Yes" in 1. |
| 3 | Guiyang override | Removed, because Wikipedia already lists the route. | "Yes, remove the Scoot/Guiyang entry from direct-overrides.json since Wikipedia already has it." |
| 4 | Where dates apply | The "direct flights only" filter and Sunny picks labels, the saved-dates compare (rows, ideas, search box) and the map (outline and tooltip in the trip-dates view). | Part of the "Yes" in 1 (trip dates only). |
| 5 | Rebuild schedule (proposed by Claude, not confirmed) | Monthly, plus after the late-March and late-October airline schedule changes, plus the same day when an announcement is spotted. | Proposed by Claude in the same message; the user's "Yes" names only the three items in decision 1. Not separately confirmed. |

## Pending

1. The "Right now" map still gives the bold direct outline to a city whose only route has not started. Its tooltip shows the start date. No current city is affected.
2. The server-side background weather download treats every listed airline as direct, including upcoming ones. It only affects download order.
3. Duplicate-key warnings in the flight-time exceptions picker (`p:CMB`, `p:OSA`) existed before this change and were not touched.
