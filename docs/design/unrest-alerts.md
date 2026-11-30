# Design: Unrest and security alerts

Status: **built 21 Oct 2026.**

## Goal

Show unrest and security alerts beside the MFA advice. The user asked why the Paris looting and the India protests didn't show. The app read only MFA, and MFA had no page for France. India's MFA page (June 2026) covers only J&K and Manipur.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Role | **Informational only.** It never changes the MFA level, FWD cover, ratings, the Overall verdict or filtering. MFA hatching stays MFA-only. Claude suggested this; the alternative of lowering ratings was not taken. | "Yes, mock up the Unrest & alerts signal using FCDO + US embassy alerts, informational only, not affecting FWD cover or ratings." |
| 2 | Sources | US embassy "Alerts" RSS for every destination country, plus the UK FCDO travel-advice index (one call). | The user chose the defaults. |
| 3 | FCDO rule | FCDO updates count only when the change note is about unrest. They are country-level. | — |
| 4 | Check rate | Twice a day. | — |
| 5 | How long shown | 14 days after issue. | — |
| 6 | City match | Within 50 km. The popover chip and the Sunny picks chip show only city-matched alerts. | — |
| 7 | Safety card | Lists city alerts (⚠) and country alerts (ℹ). | — |
| 8 | Lookout | Logs a new alert per stop once, as kind `alert`. The first check is the baseline. | — |
| 9 | Separation | Keep this separate from the MFA and insurer logic in [`travel-advisories.md`](travel-advisories.md). | — |
| 10 | Origin | The user asked why the Paris looting and the India protests were missing from the advisories. Claude explained the app reads only MFA. | "Why aren't events like the Paris looting and other similar civil events like the india cockroach protests not listed in travel advisories?" |
| 11 | Coverage and chip | Alerts show for any destination, not only saved or booked trips. The popover chip shows only city-matched alerts. A mockup came first. Not used: GDELT and ACLED (Claude's recommendation). | "Build it with the defaults: 14-day expiry, any destination, popover chip shows only city-matched alerts." |
| 12 | Alert strengths | City-matched US embassy alerts get ⚠; country-level FCDO or embassy updates get a quieter ℹ. Each placement says it doesn't change MFA, FWD or the rating. | — |

## Gotchas

- Embassy sites send over 16 KB of headers, so use `node:https`, not `fetch`.
- Alert titles name the embassy, not the event.
- Event text often lists airport links, so a city in event text only counts after a place word.
- The India embassy feed had no alert about the recent protests (latest was 10 Sep 2026), so India still showed nothing on 21 Oct 2026.

## Pending

1. Changes to these rules are agreed first, per the design-first rule.
