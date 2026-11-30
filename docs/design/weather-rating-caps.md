# Design: Rating caps for cold, heat and cool weather

Status: **built 21 Oct 2026.** README "Travel-dates outlook" describes the behaviour.
Code: `scoreSuitability` in `src/lib/weatherAnalysis.ts`.

## Goal

A dry, cold place was rating too well: rain and humidity (65 of 100 points) covered for a freezing temperature. The same score feeds the map, suggestions, saved-date comparisons, Sunny windows and the trip analysis, so a rule applies to all of them.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Process | Explain how the scoring works before changing it, then show which places change before finishing. | "Explain what the scoring does with severe cold before changing anything." and "Show which places change before finishing." |
| 2 | Severe cold and heat | Mean daily high for the dates at or below 0 °C, or at or above 38 °C, caps the rating at Challenging, however dry. The popover says why ("Freezing: average highs near −12 °C…"). Result: 113 place-months across 39 places, all Mixed to Challenging (Harbin, Changchun, Shenyang, Mongolia, Kazakhstan; Gulf, Sahel, Delhi and Agra in Apr–May). Option A of two. | "Add the severe-cold rule using mean daily highs at or below 0 °C: rate Challenging at most. Mirror it for heat at 38 °C." Triggered by "Yes, look into why Harbin in mid-January only rates Mixed." Rejected: B, a feels-like cap (matches the Right now map but needs feels-like added to every outlook, and would also hit Beijing and Seoul). |
| 3 | Cool cap | Mean daily high below 15 °C caps the rating at Generally pleasant, because humidity gives 20 free points whenever it is cool. Result: 33 place-months across 26 places, Pleasant to Generally pleasant (Beijing and Chengdu in winter, Barcelona, Madrid, Monaco, Paro). Ranking in suggestions is unchanged (numeric score). Pleasant and Generally pleasant share one map colour, so the map does not change. | "Go with option A: average highs below 15 °C can be Generally pleasant at best. Show the places that change before finishing." Triggered by "Yes, look into why cool days around 13 °C can rate Pleasant (e.g. Beijing in March). Explain before changing anything." Rejected: B, reweighting cool weather (405 ratings change). Offered, not chosen: an 18 °C cap (96 more place-months, including Kyoto and Madrid in November). |

## Pending

1. Ski and ice-festival trips with dry cold (Harbin) now rate Challenging. Claude offered marking ski and snow-festival seasons as events instead; no answer. Sapporo and Niseko were already Challenging because of snow days.
2. Not changed, raised by Claude: the weakest-link cap's lowest level is Mixed, and below 5 °C all cold scores the same temperature points.
