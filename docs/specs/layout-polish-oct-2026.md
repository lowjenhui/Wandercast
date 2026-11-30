# Spec: layout and clutter fixes (21–23 Oct 2026)

Design and the user's decisions: [`docs/design/layout-polish-oct-2026.md`](../design/layout-polish-oct-2026.md).

## Live fares table (`LegTable` in `src/components/FlightSection.tsx`, `.leg-table` CSS)

- **Columns:** Fit · Flight · Times (depart → arrive, then duration · stops, 🌙 for red-eyes) · Price (with the 🧳 hint) · ▸.
- **Widths:** `table-layout: fixed`. Price 6.2 rem and ▸ 2 rem. Fit, Flight and Times get 25%, 35% and 40% on desktop.
- **Phones (≤ 520 px):** the Fit column is collapsed to zero width but kept in the table, so the other columns don't shift. Its badge shows above the airline (`.fit-inline`). Flight 45%, Times 55%.
- **Expanding:** clicking a row or ▸ opens a detail row (flights, route and layovers, red-eye, ranking note, baggage per airline). One row per table at a time, closed when the results change.
- **Bag hint:** `checkedFeeSgd` from `baggageFor` (`src/data/airlineBaggage.ts`). Null means the bag is included. With several airlines it shows the highest fee, and a `~` when an airline isn't in the baggage list.

## Header and pages

- **Logo:** the logo button and the name button call `goHome` (home view, smooth scroll to top). The name is the focusable one, labelled "Wandercast home".
- **Regional holidays** (`src/lib/calendarAnalysis.ts`, `CalendarPanel.tsx`): `kindLabel` is "Regional holiday", with the regions on "Observed in: …".
- **Chips:** `.badge` is limited to its container's width and wraps, except inside table cells.
- **Checkboxes and radios:** `width: auto`, not stretched by the full-width input style.

## Puff

- **`WeatherSection`** takes `mascot={false}`. When loaded, Puff's mood follows the verdict (happy for Pleasant or Generally pleasant, searching for Mixed, sleepy for Challenging), with no bobbing.
- **`SkeletonCard`** also takes `mascot={false}`.
- **Puff's Lookout:** passes `mascot={false}` to both, so its header Puff is the only one.

## Puff's Lookout header (`HeaderCard`, `YourTrip`, `ComingUp` in `src/components/Lookout.tsx`)

- **Card:** `.card.lookout-head` with a 6 px sky-blue band.
- **Top row:** Puff, kicker, title, dates and nights, countdown pill, Change plans.
- **Below the top row:** `.lookout-head-cols`. Spotted (1.25 fr) and Your trip (1 fr), stacked under 860 px.
- **Spotted when quiet:** "All quiet since you booked … Last checked …", then Coming up:
  - the daily forecast from 16 days out, per stop, until it starts;
  - air quality from 5 days out;
  - the weekly events checks (from the month before, then every 7 days);
  - "Daily: MFA advice and FWD cover".
- **Your trip:** one line per leg or stay. Details appear only once filled; total and booked date follow. Edit replaces both columns with the full-width editor.

## Map key (`MapKey` in `src/components/WorldWeatherMap.tsx`)

- **Legend row:** condition filters, No data, and a pinned city if there is one.
- **Key groups:** Getting there (direct, ferry, overland, via when shown), Travel advice (only with Advisories on), Right now (only in the Right now view). Empty groups are left out.
- **Desktop:** a pill or a card at the map's bottom-left, with ✕ to close.
- **Phones (≤ 760 px):** a strip under the map. The map controls wrap there too, so nothing overflows.
- **Remembered:** in `wandercast.mapKeyOpen`. Starts closed.

## Recent alerts (`AlertStrip` in `src/components/SafetyCard.tsx`)

- **Strip:** "Recent alerts · N active", up to 3 alerts (⚠ near the place, ℹ country-wide) with source, age and Read ↗, then "Show all" and the note that alerts change nothing else. Nothing renders when there are no alerts.
- **Safety card:** shows "No US embassy or UK FCDO alerts here in the last 14 days" when there are none.
- **Placement:** under `.summary` in the trip analysis (`App.tsx`) and Puff's Lookout, and above `.bt-year-cards` on Sunny windows.
- **Cards:** `.verdict` cards use `align-content: start`.
