# Design: Product core, brand and layout

Status: **built 18–19 Oct 2026** (original build, rename, storybook restyle). Later sessions may have changed details.

## Goal

A tool for trips from Singapore that answers two questions for a destination and dates: is the weather typically pleasant, and is the airfare good value? It started as "TripValue" and became Wandercast.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Purpose | An information and comparison tool, not a trip manager. Two separate assessments: weather suitability and airfare value. | "The application is an information and comparison tool, not a trip management system." |
| 2 | Overall verdict | Only give an overall conclusion when there is enough evidence for both weather and airfare. | "Only produce an overall value conclusion when sufficient evidence is available for both." |
| 3 | Core workflow | Three steps: enter destination and dates, retrieve history, review results (short assessment, then stats, charts, sources). No accounts, personal preferences or scoring weights. | "Do not require users to create accounts, enter personal preferences, save trips, configure scoring weights or manage historical observations manually." "Save trips" was later overridden by Daydream dates (#14). |
| 4 | Weather method | Same calendar dates over the ten most recent complete years, one consistent dataset, wet day = at least 1 mm. Reanalysis is labelled apart from station readings. History is never shown as a forecast. | "Define a wet day as at least 1 mm of precipitation by default." "Do not present historical averages as a forecast." Years later raised to 25 (see `trip-odds-and-enso.md`). |
| 5 | Weather figures | Wet days (mean and median), typical rainfall, average high and low, humidity, spread across years, same dates last year, seasonal risks (monsoon, rainy seasons), data confidence and sources. | The requirement list. |
| 6 | Fare defaults | SIN to the destination's airport, return, economy, one adult, SGD. | The requirement list. |
| 7 | No invented prices | Keep historical fares, current fares and estimates apart. If no reliable history exists, say so. A manual fare box is optional. | "Do not fabricate historical prices or present current prices as historical benchmarks." |
| 8 | Architecture | React + TypeScript, no database, login or backend unless a data provider needs protected credentials. Providers sit behind small interfaces. | "Do not introduce a database, authentication, user accounts, IndexedDB, saved trips or a backend unless a specific external data provider requires protected credentials." Later overridden: a local SQLite server holds weather, fares and saved dates (see `weather-data-and-api-budget.md`). |
| 9 | Airfare source | Travelpayouts (free). Picked over "limitation + manual input" and Amadeus. | Picked "Travelpayouts (Recommended)" over the other two. Fare setup is in `fares-and-flights.md`. |
| 10 | Delivery | A local Vite app run with `npm run dev`. Picked over a published web page. | Picked "Local Vite app (Recommended)". |
| 11 | Rating strictness | See [`weather-rating-caps.md`](weather-rating-caps.md). | — |
| 12 | Desktop planner layout | See [`map-popover-and-planner-layout.md`](map-popover-and-planner-layout.md) #11–12. First pass (answers "Me, mostly on desktop", "Looks and feel", "Deciding where to go", "Implement the top few"): sticky top bar, side panel, large map, suggestion cards linked to the map. | — |
| 13 | Rename | TripValue became **Wandercast**, with a new logo, favicon and tagline. | "Rename the application and file to Wandercast. This is the evoke wandering with forecasting and update the assets accordingly" |
| 14 | Brand direction | Name stays "Wandercast" with the tagline "your wanderlust forecast". Mood **storybook sky**: pale sky gradient, cream cards, round corners, pill buttons, doodle backdrop, Fredoka headings and Nunito body, dark "storybook night". Map colours, charts and status badges stay plain for readability. | "The original name was wanderlust forecast to evoke a playful whimsical nature to travel to places based on suitable weather forecast. I would like the visual design to match." Answers: "Wandercast + tagline", "Storybook sky", "Brand + UI + mascot", "Playful headings only". |
| 15 | Mascot | Puff, a cloud with a sunhat and coral backpack. Moods: happy (start card, no matches), searching (loading), sleepy (API budget busy or used up). Always beside text, never alone. | Picked "Brand + UI + mascot". |
| 16 | Playful wording | Headings and empty states are playful. Numbers, warnings and explanations stay plain. | Picked "Playful headings only". |
| 17 | Heading names | Where shall we wander? / Daydream dates / Where's the sun shining? / Sunny picks for your dates / The weather story / Crowds & celebrations / Up, up and away (flights) / All aboard! (ferry). | Claude's wording, accepted. |
| 18 | White text on the blue buttons and pills | Kept as is: white on the pastel blue gradient (primary buttons, selected Rainfall switch, Lookout countdown and New pills, selected Finalise step), although it measures 3.4–1.75:1, below WCAG AA. Navy text and a darker blue were both shown and turned down. | Chose "Leave as is" after seeing today's look next to a navy-text preview (1 Dec 2026). |
| 19 | Small coral text | Kept as is: the brand tag, "+ add" chip and Lookout kicker stay coral #ff7f6e (2.2–2.4:1) as decoration. A darker text-only coral was offered and turned down. Coral is still never an alert colour; the delete button is back to red. | Chose "Leave as is" (1 Dec 2026). |

## Not picked

- **Name:** "Wanderlust Forecast" everywhere, and "both by context".
- **Mood:** retro travel poster, bright and bouncy.
- **Scope:** "everything themed" (pastel map and charts).
- **Tone:** playful throughout, and wording unchanged.
- **Amadeus Price Analysis:** it may shut down.

## Pending

1. **UI ideas 5–8, not built:** compare saved dates side by side (a destination compare table was built later, see `saved-compare-and-trip-length.md`), a sticky trip verdict, clearer empty states for a grey map, a dark-mode pass.
2. **Fare history is short.** Travelpayouts keeps only recently searched fares, not a multi-year history. A true benchmark needs a paid provider. No decision.
3. **Hosting.** Fares need the local server; a hosted build would need a small serverless function.
