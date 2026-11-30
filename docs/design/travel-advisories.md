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
| 4 | FWD: defer non-essential | **Likely not covered**, with a "confirm with FWD" note. | The user's choice. |
| 5 | FWD excluded list | A fixed list is also excluded: Afghanistan, Belarus, Cuba, DR Congo, Iran, Libya, Liberia, North Korea, Somalia, South Sudan, Sudan, Syria, Yemen, Crimea/Sevastopol, Donetsk, Luhansk, Zaporizhzhia, Kherson. | — |
| 6 | FWD timing rule | An advisory issued before booking = not covered. One issued after booking = covered. | Reason: FWD cover depends on the advisory and its timing relative to booking, so a plain country lookup would mislead. |
| 7 | "Booked on" date | Optional, on saved travel dates and the trip form. Without it, judge as "if you book today". | — |
| 8 | Hiding places | Sunny picks and saved-date ideas hide "defer all travel" places, with an expandable count. "Defer non-essential" places stay listed with a warning. | — |
| 9 | Insurer rules | Stored as data (FWD only for now), so other insurers can be added later. | — |
| 10 | Map toggle | An "Advisories" toggle beside "Via places", **on by default**, drawn as hatching over the weather colours. | — |
| 11 | Data source | The server reads MFA's list page daily and re-reads changed country pages (~15 MB each). The HTML also carries stale text from other pages, so only the current advisory block is extracted. Level history is stored in SQLite. | — |
| 12 | Region mapping | A maintained region map turns MFA region names into Natural Earth state shapes or point+radius zones. An unmapped region falls back to the whole country. | — |
| 13 | Trip analysis | A third summary card, "Safety & insurance", beside Weather suitability and Airfare value. | — |

## Maintenance

When MFA updates a page, `/api/advisories/status` lists it under `needsReview` and the server logs it. Then:

1. Update that slug's zones and `asOf` in `src/data/advisoryZones.json`.
2. If admin1 codes changed, run `npm run advisory-regions -- <ne_10m_admin_1 geojson>`.

## Pending

1. The flight rules' hard-coded Middle East list could later come from the advisories instead. Deferred.
