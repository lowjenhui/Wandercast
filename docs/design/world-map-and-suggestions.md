# Design: World weather map, destinations and suggestions

Status: **built 18–20 Oct 2026.** Later sessions changed parts (Via places, wander list, city finder); see their docs.

## Goal

A home map and suggestion list that help decide where to go from Singapore, for the dates the user cares about, without wasting weather API budget.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Home map | Countries coloured good, average or bad, with details on hover. Rated from the capital's weather. Small countries drawn as dots. | "a heat map and categorised on the countries with good weather, average weather and bad weather. With the weather details viewable on hover." |
| 2 | Zoom, cities, centre, phenomena | Zoom and pan; city dots that get denser as you zoom; opens centred on Singapore; tooltips say what is happening (monsoon, smoke haze from fires, cyclones). | "Allow the user to zoom and pan ont the map", "Allow a more granular view of the map by the cities and weather", "Centre on Singapore, and nearby regions", "inform the user what type of weather phenomenon is being experienced (e.g. Andaman monsoon, and haze conditions like in Kalimantan)". |
| 3 | Map for travel dates | A second tab shows expected weather for the chosen dates, with about 80 destination diamonds. Within 16 days it uses the forecast; further out it uses typical history. After analysing a destination the map shows those dates, centred on it. | "View the forecasted weather map based on the start and end travel date to help decide where to go", "Upon analysing the location, show the forecasted weather map with the travel dates". Typical history beyond 16 days is Claude's budget choice. |
| 4 | Suggestions | Destination is optional; leaving it blank lists suggestions ranked by weather and flight time. Sort by weather plus flight time (default), best weather, or shortest flight. Max flight time filter. | "suggest locations based on travel time to location and weather or let the user leave it blank" |
| 5 | Direct-flight cities | Every city with a direct flight from SIN is always on the map; more cities appear on zoom. List built from Wikipedia's Changi table (165 cities), not Travelpayouts routes, which are out of date. | "ensure every city that has a direct flight to singapore can be viewed on the map. More cities can be viewed after zooming in to prevent clutter." |
| 6 | Ferry places | Batam, Bintan (Lagoi), Tanjung Pinang, Desaru Coast, Karimun. Dashed outline, crossing time instead of a flight, a "Getting there" section, no fare search, filter reads "Direct flight or ferry only". | "Include cities that can be reached from SIngapore by boat such as Bintan, Batam and Desaru." |
| 7 | Coastlines | Load finer outlines as you zoom (110m, then 50m, then 10m) so small islands show. | "I don't see the batam and bintan geometries on the map when I zoom in. Can it be improved?" |
| 8 | Via places | 70 "gateway" places reached through a direct-flight city plus a transfer (Hoi An via Da Nang, Ubud via Bali, Kyoto via Osaka...). Travel time is flight plus transfer; fares are for the gateway. | "I noted that there are direct flights from singapore to hoi an by scoot, however, these cities are not being shown on the map. Review the cities to be aggregated for the weather information to be retrieved once api credits are available". Finding: Scoot lands at Da Nang. |
| 9 | Via places toggle | A pill by the zoom controls. Off by default and off on every load. Off hides them on all three map tabs, in the legend and in Sunny picks. Trip-length ideas and the compare search still offer them. Their weather is fetched after direct-flight places. | "Can the gateway destinations be a toggleable filter? Since Hoi An is not a direct flight, I don't want to include it in the main weather map. It can be a filter on the map interactions where the zoom controls are located." Answers: "Pill toggle", "Map and suggestions follow it", "Yes, but lower priority", "Always start off". Rejected: layers menu, map only, everywhere, fetch only when toggled, remembered. |
| 10 | Right now map | Written to the database, one call per place for 48 hours of hourly data. Then: **no automatic API calls at all**. It shows stored data with the date it was loaded, and a "Reload map" button is the only way to fetch. (The first version refreshed every 15 minutes, then every 12 hours; both superseded by this.) | First: "Write the weather map data for today - 'right now' to ensure api calls are not wasted on it". Then: "do not load it until the user wants to reload the map and indicate the date where the map was loaded. Do not make any new API calls for this map." |
| 11 | No auto-shown dates | The map's dates tab shows nothing for the auto-filled next-month week. Dates load only when the user searches or picks a daydream date. The date fields stay prefilled but inactive. A search counts on submit or a saved-date pick, and dates are not remembered after reload. Before any search the Your dates tab shows the first upcoming daydream date. | "I do not need the one week trip dates from next month ... without user input to be displayed on the map. This will help save on API tokens." Answers: "Prefilled but inactive", "On submit or saved-date pick", "No, start fresh". For the dates tab the user typed: "It can show the first upcoming daydream date. In this case, it is yolo trip with zee 4 - 8 dec". Rejected: empty fields, update on entering dates, disabled or hidden tab. |
| 12 | Daydream date drives top dates | Clicking a daydream chip fills the top start and end dates (tagged "★ <label>"), switches the map and opens or updates Sunny picks. On load the first upcoming daydream date is selected. Editing the dates by hand unselects the chip and shows "Custom dates". "View on map" was removed. | "Top level start and end date should reflect accordingly" and "This will help to link up the interactions with "Sunny picks for your dates" more smoothly instead of showing the autofilled dates, when the user is looking at day dream dates". Answers: "Clicking the chip", "Yes, show the daydream dates", "Update if open, else open it", "Unselect it, show \"Custom dates\"". Rejected: View on map only, keep the autofilled week, keep the chip selected. |

## Not picked

- **Gateway places always on the map:** the user did not want them in the main map.
- **Layers menu** for the Via toggle: a single pill was offered as the recommended control.
- **Long-range forecast** for the whole map: about 15 times the requests per place.

## Pending

1. **May be superseded:** other docs changed the Via toggle and map controls ([`weather-library.md`](weather-library.md), [`recent-rain.md`](recent-rain.md), [`map-city-finder.md`](map-city-finder.md)). Check them first.
2. **Not checked:** dark mode after the restyle, and a real phone.
