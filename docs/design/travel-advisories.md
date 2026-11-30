# Design: Travel advisories and insurance cover

Status: **built 21 Oct 2026.**

## Goal

Add Singapore MFA travel advisories and FWD insurance coverage to the map and the trip analysis.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Advisory levels | MFA has no numbered levels, so levels come from its wording: "defer all travel" > "defer non-essential travel" > travel notice ("exercise caution", e.g. volcano exclusion zones) > none. | — |
| 2 | Unknown wording | Wording that doesn't match a known pattern shows "Check MFA". It is never guessed. | — |
| 3 | FWD: defer all travel | Not covered. | — |
| 4 | FWD: defer non-essential | **Likely not covered**, with a "confirm with FWD" note. | "Treat 'defer non-essential travel' as likely not covered by FWD, with a 'confirm with FWD' note." |
| 5 | FWD excluded list | A fixed list is also excluded: Afghanistan, Belarus, Cuba, DR Congo, Iran, Libya, Liberia, North Korea, Somalia, South Sudan, Sudan, Syria, Yemen, Crimea/Sevastopol, Donetsk, Luhansk, Zaporizhzhia, Kherson. | — |
| 6 | FWD timing rule | An advisory issued before booking = not covered. One issued after booking = covered. | Reason: FWD cover depends on the advisory and its timing relative to booking, so a plain country lookup would mislead. |
| 7 | "Booked on" date | Optional, on saved travel dates and the trip form. Without it, judge as "if you book today". Picked over always assuming today. | Picked "Optional 'booked on' field". |
| 8 | Hiding places | Sunny picks and saved-date ideas hide "defer all travel" places, with an expandable count. "Defer non-essential" places stay listed with a warning. | — |
| 9 | Insurer rules | Stored as data (FWD only for now), so other insurers can be added later. | — |
| 10 | Map toggle | An "Advisories" toggle beside "Via places", **on by default**, drawn as hatching over the weather colours. | — |
| 11 | Data source | The server reads MFA's list page daily and re-reads changed country pages (~15 MB each). The HTML also carries stale text from other pages, so only the current advisory block is extracted. Level history is stored in SQLite. | — |
| 12 | Region mapping | A maintained region map turns MFA region names into Natural Earth state shapes or point+radius zones. An unmapped region falls back to the whole country. | — |
| 13 | Trip analysis | A third summary card, "Safety & insurance", beside Weather suitability and Airfare value. | — |
| 14 | Origin and scope | Show MFA risk levels for regional blocks and specific nations on the map and in the second-level analysis, plus whether the destination is covered by insurance like FWD. | "I want to include travel advisory in the map and second level analysis. This is for dangerous locations with the different risk levels from MFA for both regional blocks and specific nations, and whether the destination is covered by insurance like FWD." |
| 15 | Choices on 21 Oct | Insurer rules as data (FWD only), picked over hard-coding or several insurers now. Hide "defer all travel" places with a count, picked over listing them with a warning. Map toggle on by default, picked over off by default or a separate map type. Booked-on date picked over always assuming today. | Picked the recommended option on each. |
| 16 | Flight rules | The flight rules' hard-coded Middle East list is left as it is, not linked to advisories. | "Leave the flight rules as they are for now." |
| 17 | Map popover safety block | A block under the place name, shown only when there is an MFA advisory or FWD cover is incomplete: the two chips, one MFA reason line (from its guidance sentence, with the page date) ending "Read MFA advice ↗", then one FWD reason line. Not picked: the MFA link inside the chip (the user's idea; Claude advised against it). | "Travel advisory to briefly provide reason why MFA recommends to defer travel / FWD does not cover if available". Picked "Block under the title". |
| 18 | Overall verdict | A "defer all travel" place always gets an Unfavourable verdict. | Claude's design, approved with "build … as agreed". |

## Maintenance

When MFA updates a page, `/api/advisories/status` lists it under `needsReview` and the server logs it. Then:

1. Update that slug's zones and `asOf` in `src/data/advisoryZones.json`.
2. If admin1 codes changed, run `npm run advisory-regions -- <ne_10m_admin_1 geojson>`.

## Pending

1. The flight rules' hard-coded Middle East list could later come from the advisories instead. Deferred.
