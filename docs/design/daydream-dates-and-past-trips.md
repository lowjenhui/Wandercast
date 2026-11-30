# Design: Daydream dates (next 5) and Past trips

Status: **built 21 Oct 2026.**
Spec: [`docs/specs/daydream-dates-and-past-trips.md`](../specs/daydream-dates-and-past-trips.md).

## Goal

Cut the clutter in the Daydream dates row, and keep trips that have passed without losing anything that cost an API call to fetch.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | How many show | The 5 soonest dates that haven't ended, by start date. Past trips never take one of the 5 slots. | "Only show the next 5 dates in chronological order, and allow the user to view more when they choose". Picked "Upcoming only" over "Pin active + 4". |
| 2 | Showing more | A "+N more" chip shows the rest in the row and becomes "Show fewer". The dates in use always show, even past the 5th. | Picked the "+N more" chip over a dropdown. |
| 3 | When to archive | Automatically, the day after the end date. A trip under way stays in the row. | Picked "Automatically" over manual and both. |
| 4 | Where past trips live | A collapsed "Past trips (n) ▸" link under the chips. | Picked over hiding them with no way back. |
| 5 | Restore | **Dropped.** Past trips are read-only: view and delete only. | "I think we can drop restore and let it be read-only." |
| 6 | Keep fetched data | Keep everything that took an external API call, so it can be reused. | "save data that required external API calls in the database so that the information can be reused." |
| 7 | What to keep | Flight fares, an analysis snapshot, and the weather that actually happened. | Picked all three. |
| 8 | Past trip view | A summary of each saved destination, plus "Open analysis", which rebuilds the trip page from stored data only. | Picked "Summary + open analysis". |

## Known limits

- **Snapshots** are saved only when a saved destination's analysis is opened while the trip is upcoming. Places never opened have no advisory or crowd summary.
- **Actual weather** fills in about a week after a trip, once Open-Meteo publishes ERA5 for those days.
- **Fares** are only archived if they were fetched before the trip started.
