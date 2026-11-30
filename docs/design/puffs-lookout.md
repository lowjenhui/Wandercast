# Design: Booked trips and Puff's Lookout

Status: **built 21 Oct 2026** (round 1, header redesign, round 2). Visual details of the strip and chips are still to be revisited.
Code: `server/lookout.ts`, `src/components/Lookout.tsx`.

## Goal

After tickets are bought, keep watching weather, air quality and new city events for the trip. A saved range goes Daydream → Booked → On the trip → Past (the existing Past trips).

## Decisions

Round 1.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | What a booked trip is | The saved range plus **one** destination, picked from that range's saved places. | **Superseded by 17.** |
| 2 | Multi-city legs | Turned down for now. | **Superseded by 17.** |
| 3 | How to book | Mark it from the Daydream chip, or with "I've booked this" on the trip analysis. | — |
| 4 | Booked date | Booking reuses `booked_on` (FWD timing). | — |
| 5 | Baseline | Booking freezes an "at booking" baseline snapshot. | — |
| 6 | Change plans | "Change plans" moves the trip back to Daydream. | — |
| 7 | Home page | A separate **Booked trips** strip above Daydream dates. Each chip has a countdown and an unread-changes dot. | — |
| 8 | Booking stops | Booking stops fare prefetch, the compare list and ideas for that range. | — |
| 9 | Name | **"Puff's Lookout"**. Puff is the cloud mascot. | Chosen 21 Oct 2026. The user wanted whimsy over "Trip watch". |
| 10 | Home strip name | Suggested as "On Puff's lookout". | Not confirmed. |
| 11 | Page content by time | More than 16 days out: typical weather, El Niño/La Niña shifts, MFA advisory and FWD changes, holidays and curated events. 16 days or fewer: daily forecast with changes marked. 5 days or fewer: CAMS air-quality forecast. During the trip: today and tomorrow, live AQI, GDACS hazards. | — |
| 12 | What's changed feed | Shows changes since booking and since the last visit, in-app only. | — |
| 13 | New events | SerpApi Google Events, one weekly search per booked trip. Shares the 250-a-month SerpApi allowance with live fares. | — |
| 14 | Extras wanted | Optional paid fare, flight numbers and hotel, kept with the past trip. Packing notes driven by the forecast. Departure-side alerts (Changi and causeway congestion, SG holiday crowds on the departure day). | The user wanted these. |
| 15 | AQI pollutants | AQI uses PM2.5/PM10 only. CAMS ozone spikes put Bangkok at about 230 against PM2.5 near 110. | — |
| 16 | Hero backdrop | `public/decor/lookout-sky.svg`, the home sky without its flight path. | **Superseded by 26** (the hero was replaced). |

Round 2 (built 21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 17 | Several places per booked trip | A booked trip can have several places. | The user changed this from one. |
| 18 | Finalise step 1 | Tick the places, order them and set nights. | — |
| 19 | Finalise step 2 | One way per leg. From and back to Singapore, only the ways in the data are offered. Between stops, any way can be picked. | — |
| 20 | Places you don't book | Deleted for good, but their API data stays. ERA5 history is already permanent. Their fares are captured into the archive before deleting. | — |
| 21 | Chosen way | Drives the chip and hero icons, the labels in Your booking, and the Getting there details. | — |
| 22 | Your booking card | Editable whenever: times out and back, and each stay's price and nights, with a trip total. No booking references or notes. | — |
| 23 | Merged analysis | The full analysis merges into the Lookout. The weather story folds under the forecast once the trip is within 16 days. Day-by-day cards follow the itinerary. The deep cards switch by city. | — |
| 24 | Dropped for booked trips | Airfare value, the Flights section and the map. | — |

Layout and header (21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 25 | Layout direction | Reuse the trip analysis page's look, not small widget cards. Same three summary cards (Weather outlook, Air quality, Safety & insurance), then full-width cards in the style of "The weather story" and "Crowds & celebrations": `.card` with a `card-head`, an outlined status pill, beige `.tile` rows and `.two-col` boxes. | Agreed direction. |
| 26 | Header | One white `.card.lookout-head` with a 6px sky-blue top band. Top row: Puff, title, dates, countdown and Change plans. **Replaces the sky hero, the What Puff spotted card and the Your booking card.** | Built 21 Oct 2026. |
| 27 | Header columns | On desktop (the user's primary device), two columns: What Puff spotted on the left (about 55%), Your trip on the right. They stack below 860px with Spotted first. | — |
| 28 | When nothing is new | Spotted shows "All quiet…" plus **Coming up on the lookout**: forecast from 16 days out, air from 5 days out, the weekly events check, and "Daily: MFA". | — |
| 29 | Your trip | One line per leg or stay. Details show only once added. A single "+ Add times, stays and prices" link. Edit replaces both columns with the full-width editor. | — |
| 30 | One Puff per page | `WeatherSection` and `SkeletonCard` take `mascot={false}` on the Lookout. | The user liked a second Puff but agreed one is less cluttered. |
| 31 | MFA check rate | Stays daily. | The user declined weekly MFA checks. |

Visual design (decided 21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 32 | Hero | A sky-gradient hero: `--bg` → `--bg-2`, doodle clouds and sun, Puff, and a sky-blue countdown pill. | **Superseded by 26.** |
| 33 | Flight-path countdown | None. | The user said no. |
| 34 | "New" and unread markers | Use the sky-blue primary-button gradient. | — |
| 35 | Coral | Decoration only: the label, the plane and the backpack. Never an alert. | Reason: coral used as an alert colour clashed with the theme and with the status colours. |
| 36 | Status pills | Keep the analysis page's data colours. | — |
| 37 | Booked chips and strip card | Use the same cream style as Daydream dates for now. | The user wants to revisit this page's visual details later. |

## Pending

1. Revisit the visual details of the Booked trips strip and chips.
2. Typical AQI waits on the air quality layer design (owned by another session).
3. Further changes are discussed first, per the design-first rule. Advisory logic follows [`travel-advisories.md`](travel-advisories.md).
