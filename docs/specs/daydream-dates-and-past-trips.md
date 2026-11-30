# Spec: Daydream dates (next 5) and Past trips

Design and the user's decisions: [`docs/design/daydream-dates-and-past-trips.md`](../design/daydream-dates-and-past-trips.md).

## Daydream dates row (`src/components/SavedDates.tsx`)

- **Upcoming:** ranges whose end date hasn't passed (`archived` from the server, else `end < today`), in start-date order.
- **Visible:** the first 5 (`VISIBLE_UPCOMING`), plus the range in use or selected if it's further down. "+N more" / "Show fewer" toggles the rest.
- **Past trips:** "Past trips (n)" lists ended ranges, newest first, when opened. Each shows:
  - label, dates and booked date;
  - per saved destination: "Predicted (as of …)" from the snapshot, "Actual" weather, and "Open analysis";
  - Delete, with a confirmation.

## Server (`server/savedRanges.ts`, `server/tripArchive.ts`)

- **Archived:** `end < localToday()`, using the server's local date, not UTC. `GET /api/saved` adds `archived` to each range. The background prefetchers (map-wide weather, destinations, Sunny windows, fares) use the same rule (`isArchived`, `localToday`), so a trip stops being fetched at local midnight after it ends, not at 08:00 when the UTC date changes. Open-Meteo's daily budget and ERA5 settle dates stay on UTC, because that's how Open-Meteo counts.
- **Dates:** a date that doesn't exist (2026-02-31) is refused with "Choose a start and an end date." rather than rolled over to March.
- **Read-only:** for an archived range, `PATCH`, adding destinations, snapshot `PUT` and `/fetch` return **409** "Past trips are read-only". `DELETE` still works.
- **Fare archive** (`fare_archive`, keyed by range id and cache key):
  - Before each fare-cache prune (at startup and every 30 minutes), `captureFares` copies each saved destination's Travelpayouts and SerpApi responses.
  - Only responses fetched on or before the trip's start day are copied. A newer pre-trip copy replaces an older one.
  - Request paths are planned as of the trip's start date, so archive-mode requests find them.
- **Snapshots** (`saved_snapshots`, one per destination): `PUT /api/saved/:id/destinations/:did/snapshot`, up to 16 KB.
  - Posted by the trip Summary once weather, fares, crowds and advisories have loaded, once per query, and only for an upcoming trip opened from a saved destination.
  - Holds the weather rating and odds, cheapest fare, crowd level and notes, MFA level and FWD cover, and the conclusion.
- **Actual weather:** every 30 minutes, `fillActualWeather` fetches missing ERA5 days for one archived destination at a time (saved-dates lane). The client reads them with `stored=1`.
- **Delete:** removes the range's fare archive and snapshots too.

## Past-trip analysis (archive mode)

- **Header:** while a past trip's analysis is open, every `/api/*` request carries `X-Wandercast-Archive: <range id>` (`setArchiveRange` in `src/services/http.ts`). It's cleared when you leave the trip page.
- **Server answers from stored data only:**
  - **Fares:** from `fare_archive`, or 404 "Not saved for this trip".
  - **Weather history:** stored ERA5 only, with no fetch queued.
  - **Forecast:** stored rows only.
  - **Holiday calendars:** not refreshed.
- **Client:**
  - Fares and the weather plan use `asOf` = the trip start, so the paths match what was stored.
  - The page shows a "Past trip" banner and hides the map and the "cheaper dates" links.
  - With no archived fares, the fare card says "No fares were saved for this trip before it started".

## Tests

`server/tripArchive.test.ts`: fare capture and its cutoff, archive-only serving, the read-only rules, snapshot storage, and cleanup on delete.
