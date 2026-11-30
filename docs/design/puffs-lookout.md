# Design: Booked trips and Puff's Lookout

Status: **built 21 Oct 2026** (round 1, header redesign, round 2). Visual details of the strip and chips are still to be revisited.
Code: `server/lookout.ts`, `src/components/Lookout.tsx`.

## Goal

After tickets are bought, keep watching weather, air quality and new city events for the trip. A saved range goes Daydream → Booked → On the trip → Past (the existing Past trips).

## Decisions

Round 1.

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | What a booked trip is | The saved range plus **one** destination, picked from that range's saved places. | **Superseded by 17.** Chose "One destination (Recommended)" over multi-city legs. |
| 2 | Multi-city legs | Turned down for now. | **Superseded by 17.** |
| 3 | How to book | Mark it from the Daydream chip, or with "I've booked this" on the trip analysis. | — |
| 4 | Booked date | Booking reuses `booked_on` (FWD timing). | — |
| 5 | Baseline | Booking freezes an "at booking" baseline snapshot. | — |
| 6 | Change plans | "Change plans" moves the trip back to Daydream. | — |
| 7 | Home page | A separate **Booked trips** strip above Daydream dates. Each chip has a countdown and an unread-changes dot. | Chose "Own strip above (Recommended)"; rejected "Same chips, ticket badge" (✈ inside the Daydream row). |
| 8 | Booking stops | Booking stops fare prefetch, the compare list and ideas for that range. | — |
| 9 | Name | **"Puff's Lookout"**. Puff is the cloud mascot. | Chosen 21 Oct 2026. The user wanted whimsy over "Trip watch". The user asked: "Brainstorm ideas to call the page so it is more in theme with wandercast. Trip watch sounds too functional and misses the whimsical touch. Something like wander watcher. Let me decide on what to name the page". Chose: "I like Puff's Lookout :)". Not chosen: Wander Watch, Wanderwatch, Cloud Diary, Skywatch, Bon Voyage Board and the rest of the shortlist. |
| 10 | Home strip name | Suggested as "On Puff's lookout". | Not confirmed. Built and shown as "On Puff's lookout". The user never confirmed the name itself; they approved the mockup that used it: "Build it as in the final mockup." |
| 11 | Page content by time | More than 16 days out: typical weather, El Niño/La Niña shifts, MFA advisory and FWD changes, holidays and curated events. 16 days or fewer: daily forecast with changes marked. 5 days or fewer: CAMS air-quality forecast. During the trip: today and tomorrow, live AQI, GDACS hazards. | — |
| 12 | What's changed feed | Shows changes since booking and since the last visit, in-app only. | — |
| 13 | New events | SerpApi Google Events, one weekly search per booked trip. Shares the 250-a-month SerpApi allowance with live fares. | Chose "SerpApi Google Events (Recommended)"; rejected "Curated + holidays only" and "Ticketmaster API". |
| 14 | Extras wanted | Optional paid fare, flight numbers and hotel, kept with the past trip. Packing notes driven by the forecast. Departure-side alerts (Changi and causeway congestion, SG holiday crowds on the departure day). | The user wanted these. Chose all three: "Paid fare & booking refs,Packing notes from forecast,Departure-side alerts". Booking references were dropped in round 2 (22). |
| 15 | AQI pollutants | AQI uses PM2.5/PM10 only. CAMS ozone spikes put Bangkok at about 230 against PM2.5 near 110. | — |
| 16 | Hero backdrop | `public/decor/lookout-sky.svg`, the home sky without its flight path. | **Superseded by 26** (the hero was replaced). |

Round 2 (built 21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 17 | Several places per booked trip | A booked trip can have several places. | The user changed this from one. Chose "Several places"; rejected "One place (Recommended)". |
| 18 | Finalise step 1 | Tick the places, order them and set nights. | The user asked: "Marking daydream dates as booked is slightly confusing as we have destinations being compared and no clear indicator of which cities are being visited. There needs to be an interim step for the user to prune the list". Approved: "Build round 2 as specified." |
| 19 | Finalise step 2 | One way per leg. From and back to Singapore, only the ways in the data are offered. Between stops, any way can be picked. | The user asked: "When a city is marked as booked, allow user to select whether it is via land / ferry routes for these routes. Update the route method accordingly in the vehicle icons." Between stops: ✈ 🚌 🚆 ⛴ 🚗. |
| 20 | Places you don't book | Deleted for good, but their API data stays. ERA5 history is already permanent. Their fares are captured into the archive before deleting. | Chose: "Removed for good but ensure the external API data is saved for future retrieval". Rejected "Keep as 'Also considered' (Recommended)". |
| 21 | Chosen way | Drives the chip and hero icons, the labels in Your booking, and the Getting there details. | — |
| 22 | Your booking card | Editable whenever: times out and back, and each stay's price and nights, with a trip total. No booking references or notes. | Chose "Times out and back,Stay price and nights"; booking references and free-text notes not chosen. The user asked: "Display the details provided by the user - flight prices and hotel and user can edit it in their own time when the details are retrieved". |
| 23 | Merged analysis | The full analysis merges into the Lookout. The weather story folds under the forecast once the trip is within 16 days. Day-by-day cards follow the itinerary. The deep cards switch by city. | Chose "Collapse under forecast (Recommended)"; rejected "Always full card". The user asked: "Combine details in 'full analysis' into Puff's lookout. No need to maintain 2 separate pages". Opening a booked trip's analysis goes to its Lookout; the "Full analysis" button goes. |
| 24 | Dropped for booked trips | Airfare value, the Flights section and the map. | — |

Layout and header (21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 25 | Layout direction | Reuse the trip analysis page's look, not small widget cards. Same three summary cards (Weather outlook, Air quality, Safety & insurance), then full-width cards in the style of "The weather story" and "Crowds & celebrations": `.card` with a `card-head`, an outlined status pill, beige `.tile` rows and `.two-col` boxes. | Agreed direction. The user said: "I prefer the full cards on the desktop version of the second level analysis of destinations. There are full sized cards for the weather story and crowds & celebrations. I want the design to be more consistent and cohesive." |
| 26 | Header | One white `.card.lookout-head` with a 6px sky-blue top band. Top row: Puff, title, dates, countdown and Change plans. **Replaces the sky hero, the What Puff spotted card and the Your booking card.** | Built 21 Oct 2026. |
| 27 | Header columns | On desktop (the user's primary device), two columns: What Puff spotted on the left (about 55%), Your trip on the right. They stack below 860px with Spotted first. | — |
| 28 | When nothing is new | Spotted shows "All quiet…" plus **Coming up on the lookout**: forecast from 16 days out, air from 5 days out, the weekly events check, and "Daily: MFA". | — |
| 29 | Your trip | One line per leg or stay. Details show only once added. A single "+ Add times, stays and prices" link. Edit replaces both columns with the full-width editor. | — |
| 30 | One Puff per page | `WeatherSection` and `SkeletonCard` take `mascot={false}` on the Lookout. | The user liked a second Puff but agreed one is less cluttered. |
| 31 | MFA check rate | Stays daily. | The user declined weekly MFA checks. |

Visual design (decided 21 Oct 2026).

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 32 | Hero | A sky-gradient hero: `--bg` → `--bg-2`, doodle clouds and sun, Puff, and a sky-blue countdown pill. | **Superseded by 26.** Chose "Sky hero, no flight path"; rejected "Sky hero + flight path (Recommended)" and "Plain title like analysis". The user asked: "Is the orange in theme with the wandercast colours? I imagined more of a gradient similar to the app home page. Let's discuss the visual design before implementation." |
| 33 | Flight-path countdown | None. | The user said no. |
| 34 | "New" and unread markers | Use the sky-blue primary-button gradient. | Chose "Sky blue (Recommended)"; rejected "Sunshine yellow" and "Coral". |
| 35 | Coral | Decoration only: the label, the plane and the backpack. Never an alert. | Reason: coral used as an alert colour clashed with the theme and with the status colours. |
| 36 | Status pills | Keep the analysis page's data colours. | — |
| 37 | Booked chips and strip card | Use the same cream style as Daydream dates for now. | The user wants to revisit this page's visual details later. The user typed, instead of picking an option: "For now, adopt the same card and chip style as Daydream. We can look into the visual design details for this page later." Rejected: "Sky-gradient chip (Recommended)". |
| 38 | Purpose | After tickets are bought, keep watching weather, air quality and new events in the city. | "I want to be able to indicate trip destinations as finalised and the planning phase has been completed. This is where tickets have been bought and the user moves to the next phase and uses the wandercast to continue to monitor the weather, air quality and whether there are any new events in the city. Discuss the design recommendations with me before implementation" |
| 39 | Malacca booking | The user's own Malacca Bus Trip (7–9 Nov) stays booked. | "Keep Malacca booked; I did that." |
| 40 | Round 2 scope | Finalise step, ways of travel, editable booking details and one merged page, built as specified. | "Build round 2 as specified." |

## Pending

1. Revisit the visual details of the Booked trips strip and chips.
2. Typical AQI waits on the air quality layer design (owned by another session).
3. Further changes are discussed first, per the design-first rule. Advisory logic follows [`travel-advisories.md`](travel-advisories.md).
