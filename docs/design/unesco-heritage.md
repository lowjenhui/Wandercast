# Design: UNESCO World Heritage

Status: **built 23 Oct 2026; the flat-list layout is agreed but not built yet** (see "Pending").
Spec: [`docs/specs/unesco-heritage.md`](../specs/unesco-heritage.md).

## Goal

Help with destination discovery in the Weather library by showing, for each city:

- how many UNESCO World Heritage sites it has;
- which sites they are, with UNESCO's description;
- a link to each site's UNESCO page.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | What counts as "in the city" | A site counts if any of its components is within 25 km. Sites 25–100 km away are listed as **Day trips** and aren't counted. | Picked option "≤25 km, plus day trips". Rejected: 25 km only, and one 50 km list. |
| 2 | Sites far from any library place | Show them **both** on a map layer (with "Add to library") **and** in a "🏛 N more in <country>" list on the country group heading. | "how do we include all the UNESCO sites?", then "Both". Rejected: list only, map only, and library places only. |
| 3 | Where the list appears in the library | A 🏛 N chip in the Place cell opens an expanding row under the place. | Picked "Badge + expanding row". Rejected: popover, and a separate column. |
| 4 | Discovery extras | A "Has UNESCO sites" filter, a "🏛 Most UNESCO sites" sort, and the same list on Sunny windows. | Picked all three. |
| 5 | Branding | Use the storybook sky theme: Fredoka and Nunito, cream cards, pill chips. | "adjust the visual design so it is in theme with the wandercast brand" |
| 6 | Colour | **No UNESCO colour.** Use a plain neutral chip like the other library chips. Only the "UNESCO page ↗" link keeps the accent colour; "In danger" stays red because it carries meaning. The map's 🏛 toggle uses the standard blue "on" state. | "There are too many colours in the page and it is getting noisy. Instead of a teal filter, use a simple chip." The teal pill first agreed in the mockup was dropped. |
| 7 | Expanded-row layout | **Flat list A, with dividers between sites.** No grey panel and no heading box. The list aligns with the place-name column. Each site has a title line (name · category · year · km · UNESCO ↗), a 2-line description below it, and a hairline divider before the next site. Day trips sit on one quiet line at the end, with clickable names. | "The grey panel needs more surrounding whitespace and better alignment … it looks very cluttered and becomes too deeply nested." Picked "A, with dividers between each heritage site". Rejected: B (one line per site, description on click), and keeping the panel with more padding. |
| 8 | Consistency | The flat list is used **everywhere**: the library row, the Sunny windows card and the "more in <country>" list. | "Yes, everywhere" |

## Data source choice

- **whc.unesco.org** (the official XML feed) sits behind a Cloudflare bot challenge. The app only links there.
- **UNESCO's open-data portal** (`data.unesco.org`, dataset `whc001`) is the official list with the same fields, licensed CC BY-SA 4.0. That licence means the UNESCO credit line must stay wherever sites are shown.
- **Wikidata** was not needed.
- **Coverage on 23 Oct:** 234 sites within 25 km of a library place, 282 at 25–100 km, and 754 not near any of the 511 places. This is why decision 2 shows far-off sites too.

## Pending

1. **Build the flat list (decision 7).** Agreed 23 Oct; waiting on "build it".
2. **Long "more in <country>" lists.** With 2-line descriptions, countries with many far-off sites (China, Italy, Spain) give long lists. I suggested switching only that list to one line per site, with the description opening on click. Not decided yet.
3. **Map dots.** They're still teal (`--sea`) so they stand apart from city dots and destination diamonds. I offered to make them grey; no answer yet.
4. **Map popover.** The description is cut to 3 lines with no "More"; the UNESCO link has the full text. Not raised with the user.
5. **"Add to library"** from the map has not been tried end to end. It queues a real download, so I didn't run it during the checks.
