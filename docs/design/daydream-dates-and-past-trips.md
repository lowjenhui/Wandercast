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
| 9 | Saving dates | Save date ranges on the home page, stored in the app database. Picking one fills the search form dates and updates the weather map. | "allow user to save travel dates of interest and view the weather map to plan trips within the travel dates"; "Picking a saved range will fill in the search form dates and update the weather map". Picked "App database". |
| 10 | What the map does for a range | It shows weather over the whole range. It does not pick dates for the user. | Typed answer: "The user will perform the first cut planning, display the weather information over that date range." |
| 11 | Editing | Label and both dates are editable, in the card's own form, not through the destination search bar. End can't precede start, max 92 days, duplicates refused with the existing entry named, delete asks to confirm. | "Allow the saved travel dates to be editable - for both dates and the label. Improve the UI to make it more intuitive to save travel dates as it is currently quite confusing to be set from the destination search bar" |
| 12 | Compact card | One row of chips (label, short dates, weather-saved marker); details and actions show after selecting a chip. | "make it more compact as it currently takes up alot of real-estate. Display the saved travel date details and actions after selecting the card instead of showing all the information to the user in one glance." |
| 13 | Weather prefetch | Weather for every saved range is fetched first, ahead of other background filling. See `weather-data-and-api-budget.md` #3. | "I want to retrieve weather data for the saved travel dates, update the database based on these dates" |
| 14 | Chip drives the top dates | Clicking a chip fills the top start and end dates, switches the map and opens or updates Sunny picks. On load the first upcoming date is selected. Hand edits unselect it and show "Custom dates". "View on map" is gone. See `world-map-and-suggestions.md` #12. | "Top level start and end date should reflect accordingly". Answers: "Clicking the chip", "Yes, show the daydream dates", "Update if open, else open it", "Unselect it, show "Custom dates"". |
| 15 | Card layout fix | Card contents shrink and wrap; the compare table scrolls sideways inside the card. | "Upon viewing the daydream dates card details, the contents overflow and becomes difficult to read. Please fix the css." |

## Known limits

- **Snapshots** are saved only when a saved destination's analysis is opened while the trip is upcoming. Places never opened have no advisory or crowd summary.
- **Actual weather** fills in about a week after a trip, once Open-Meteo publishes ERA5 for those days.
- **Fares** are only archived if they were fetched before the trip started.
