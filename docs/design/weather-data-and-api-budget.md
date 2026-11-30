# Design: Weather database, seeding order and API budget

Status: **built 18–20 Oct 2026.** Budget numbers may have changed in later sessions.

## Goal

Stop weather API rate-limit failures and save budget by keeping everything fetched in a local database, filling it in a set priority order.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Store weather in a database | A local SQLite file behind the app's own server. History is stored day by day and kept forever; forecasts for 6 hours. | "Save the weather data in a database for more efficient usage of the weather API to prevent service rate limit timeout." |
| 2 | Fill order | Popular cities (direct routes with two or more airlines, plus a curated list), then Southeast Asia, then the rest of Asia, then everywhere else. Forecasts first, then history, newest year first. | "Prioritise popular cities, southeast asia, then asia for the initial few saves, followed by other countries." |
| 3 | Fetch for saved dates | The background filler fetches weather for every saved date range first, for all map places, with a progress bar per range. Saving or editing wakes it. A "Retrieve these first" button moves a range to the front. | "I want to retrieve weather data for the saved travel dates, update the database based on these dates" |
| 4 | Nearby places share data | A place within 10 km of a stored place reuses its data. | Claude's fix after "Kaohsiung City" could not reuse "Kaohsiung". |
| 5 | Every fetch is written down | Whenever an API call is needed, the result goes to the database so it is never fetched twice. | "When API calls need to be made, write the data to the database to save API budget" |
| 6 | Suggestions and map read the database only | Suggestions, the Your dates map and saved-date ideas never call the API. A missing place is marked "Not stored yet" and queued for the background filler. A place is rated once 3 of 5 years are stored (2 of 3 for ranges over a month). | "Why do the suggestions require API weather calls instead of checking weather data from the database? Discuss the reasoning with me before starting", then "Why does a failure block the whole batch? What kind of failures are happening?", then "1. Improve the API call design to reduce such failures. 2. Implement A+B+C" (A database-only, B partial years, C rebalance seeding). "3 of 5 years" and "never a live call" were Claude's recommendation, accepted through "Implement A+B+C"; the follow-up questions on those two points were never answered. |
| 7 | Errors per place, not per batch | One failing place or year no longer fails the whole request; stored places always show. | Claude's design under "Improve the API call design to reduce such failures"; sharing in-flight requests and isolating each group's error were not specified by the user. |
| 8 | Budget split | Own searches keep the last 2,000 units a day; saved-dates lane up to 4,500; general seeding up to 3,000 on its own, so full years keep filling. | Part of option C. Numbers are Claude's. (Earlier: seeding 4,000 and 1,000 reserve; superseded.) |
| 9 | Forecasts stay live | Trips starting within 16 days still call the forecast API. | Option D, kept as is. |
| 10 | History windows stay exact | The map and suggestions do not widen their history windows to ±3 days, so stored saved-dates data stays valid. Same reversal as `trip-odds-and-enso.md` #6. | Claude's choice; not discussed. |

## Not picked

- **Paid Open-Meteo plan** (Professional or higher needed for history) or **self-hosting** (about 150–300 GB). Explained to the user; no decision.
- **Turning off background filling** (`WEATHER_SEED=0`) was offered as a way to save budget; not chosen.

## Pending

1. Full history for every place takes weeks under the free limit.
2. Whether to buy a paid Open-Meteo key (Claude offered an `OPEN_METEO_API_KEY` setting).
3. First library load after a start is slow (see `docs/WHERE-WE-LEFT-OFF.md`).
