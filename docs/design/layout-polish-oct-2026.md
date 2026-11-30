# Design: layout and clutter fixes (21–23 Oct 2026)

Status: **all built.** Spec: [`docs/specs/layout-polish-oct-2026.md`](../specs/layout-polish-oct-2026.md).

These smaller design rounds share one aim: less clutter on desktop, which is the user's main device.

## Decisions

| # | Area | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Live fares table | Compact rows (Fit · Flight · Times · Price · ▸) that expand into a full-width detail row. Only **one row open at a time**. No sideways scrolling, and the price is always visible. | "I do not want the table to have horizontal scrolling and price should always be visible". Picked Option B (expandable rows) over wrapping-only rows (too tall/noisy) and over stacked cards on phones (harder to compare prices at a glance). |
| 2 | Baggage | A short hint under the price (🧳 +S$35 / incl.). The full allowance is in the detail row. | Picked "Show the baggage hint". |
| 3 | Column alignment | The outbound and return tables share fixed widths: Fit 25%, Flight 35%, Times 40% of the space left after Price. | "the flights and times columns are misaligned". Picked 25/35/40. |
| 4 | Fares on phones | The Fit column is hidden and its badge sits above the airline. Flight 45%, Times 55%, and times wrap after the arrow. | Chosen after the fixed layout squashed the Fit badge on phones. |
| 5 | Logo | The logo and name go to the home map, keeping the search form, dates and suggestions. Already home? Scroll to the top. | "Build it as proposed". |
| 6 | Long holiday chips | The chip says "Regional holiday"; the regions go on a wrapping line below. Any chip may wrap rather than overflow. | Christmas Day's chip overflowed. Picked "Short chip + regions line". |
| 7 | One Puff per page | Puff appears once per page. On Puff's Lookout that's the header; the weather story and loading cards there have no Puff. Elsewhere the weather story keeps Puff after loading, with a mood that matches the verdict, and still (no bobbing). | "At most 1 puff in the whole page." A second Puff (including mood + speech bubble, or a sign-off Puff) was cute but cluttered: "Let's keep to a single puff for now". |
| 8 | Lookout header | One white card with a sky band: the trip, countdown and Change plans, then **What Puff spotted** (left) beside **Your trip** (right) on desktop, stacked on phones. | Pastel hero "does not contrast well". Spotted and booking "can be combined with the top-level header card". Picked Spotted-left / Your-trip-right side by side after desktop mockups; rejected the booking-first order. |
| 9 | Lookout when quiet | "All quiet…" plus **Coming up on the lookout** (when the forecast, air quality and events checks start). | Side by side "may look awkward when there is nothing new". Picked "Coming up" over a plain status line so the Spotted column stays informative. |
| 10 | Your trip | One line per flight, drive or stay. Details show only once added; one "+ Add times, stays and prices" link replaces the "not added" text. Edit opens the editor across the whole card. | "Booking details seem to be taking up too much information." |
| 11 | MFA check cadence | Stays daily. | Weekly until a week out was offered; the user chose "Keep daily, just say so". |
| 12 | Map legend | One row of condition filters (Good · Average · Bad · No data). Every other symbol is in a **Map key**: a pill or compact card in the map's bottom-left corner, and a strip under the map on phones. Starts closed and is remembered. | "too many legend labels … show a few and hide the rest". Picked the filter row plus Map key, with nothing else always visible. Rejected an always-visible inline strip on desktop (too cluttered), a popover over the controls (obscured controls), and the taller soft panel ("make it more sleek"), landing on the bottom-left corner overlay (option B). |
| 13 | Recent alerts | A slim strip under the summary row (above the cards on Sunny windows), only when there are alerts. Summary cards are top-aligned. Applies on the trip analysis, Puff's Lookout and Sunny windows. | The row "now feels imbalanced". Picked "Strip under the row" and "Top-align only" (no extra numbers in the Weather card). Rejected keeping alerts collapsed in the Safety card (too hidden) or as entries in What Puff spotted (alerts apply across pages, not only booked trips). "Build it on all three pages". |
| 14 | Checkboxes | Natural size and left-aligned with their label. | The Middle East checkbox "should not be centre aligned … breaks the interpretation of a checkbox". |

## Rejected

- **Fares (decision 1):** Wrapping-only rows (adds vertical clutter) and stacked cards on phones (harder to scan and compare prices than aligned columns).
- **Lookout (decisions 7–9):**
  - A second Puff on the page, including mood + speech bubble or a sign-off Puff (clutters the page; one Puff per page max).
  - Booking-first column order in the header (Spotted-first on the left won in desktop mockups).
  - A plain status line when quiet instead of *Coming up on the lookout* (leaves the left column looking empty next to *Your trip*).
- **Map key (decision 12):** An always-visible inline legend strip on desktop (too noisy), a popover floating over the map controls (blocks controls), and the taller soft panel (replaced by the sleeker bottom-left corner overlay).
- **Alerts (decision 13):** Keeping recent alerts collapsed inside the Safety card (too easy to miss) or placing them inside *What Puff spotted* (alerts need to appear on Trip Analysis and Sunny Windows too, not just Lookout).
