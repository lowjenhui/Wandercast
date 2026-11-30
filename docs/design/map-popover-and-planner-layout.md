# Design: Map popover, map types and planner layout (20–21 Oct 2026)

Status: **built 20–21 Oct 2026.** Later layout work is in [`layout-polish-oct-2026.md`](layout-polish-oct-2026.md) and may supersede some of this.
Related: [`sunny-windows-origin.md`](sunny-windows-origin.md), [`weather-library.md`](weather-library.md).

## Goal

A map-first planner: pick a city on the map, see its facts and actions where you clicked, and keep the planner easy to scroll and leave.

## Decisions

| # | Topic | Decision | The user's words / reason |
|---|---|---|---|
| 1 | Hover vs click | Hover stays a light preview ending "Click for actions". **Click pins a popover** on the city with the actions. It replaces the "Selected" panels below the map. Rejected: an interactive hover card, and both. | "Include the button in the map pop-over when hovering on the city for a visual map-first display." |
| 2 | Popover behaviour | Shows **Analyse** (only when the map has dates) and **Sunny windows**, plus ✕. It follows pans and zooms and flips to stay inside the map. Esc or a click on empty map closes it. On narrow maps it docks under the map. | Agreed with the spec. |
| 3 | Popover fit | Header row with the place name and ✕. The thin scrollbar sits under the ✕. The popover stays beside the place, kept inside the map, with an arrow. The actions are always visible. The map is taller: 960×600. Rejected: the same without the taller map. | "Map popover scrollbar should be located under the [x]. It takes up too much space … the user does not need to scroll to the end of the page to view the action buttons." |
| 4 | Weather sources in the popover | Only the sources fold into a "Sources (n) ▸" toggle. Descriptions stay as they are. Rejected: a "More details" toggle for the whole text. | "Collapse weather sources as it can get very long (see myanmar for an example). User can view more details where they choose to." |
| 5 | Monsoon tab | The Monsoon tab follows the same popover rules. | "Update the monsoon tab to follow the defaults." |
| 6 | Map type switch | A **☀ Weather ratings │ 🌧 Rainfall & monsoons** switch on the right of the header. Ratings has Right now and Your dates; heading "Where's the sun shining?". Rainfall has **Your travel months** and **Month by month**; heading "Where's the rain falling?". Rainfall lives in one place, so the Ratings/Rainfall toggle and the "My travel months" checkbox go. Each type remembers its last tab. Without dates, Your travel months says "Pick dates first". Rejected: A (a separate Monsoon button) and C (colour the tab only). | "The monoon tab can be provided it's own tab colour or group it separately on the right hand side as a different type of map analysis." |
| 7 | Rainfall colour | The active switch turns blue, with a thin blue top border and a faintly blue header on the card. Rejected: tinting only the switch, and tinting the whole card. Rating colours don't change. | Agreed with the spec. |
| 8 | Header layout | Title and map-type switch share row 1; the tabs are row 2; one quiet status line is row 3, with **↻ Reload** as a small link only on Right now. Rejected: switch first on the left, and the switch replacing the title. | "The labels now look rather cluttered with the long maptype switch above refresh." Then "I cannot visualise the map header. Mock it up", and "Go with the Proposed: weather ratings, Right now". |
| 9 | Centring | Selecting a city pans it to the middle of the map, keeping the zoom. The page or pane scrolls just enough to show the whole map. Picking from Sunny picks still zooms to city level. Rejected: panning only near the edges, and pan plus zoom. | "It will be best to have the map centered on the city." |
| 10 | Sunny picks list | Shows the top 5, then "Show 5 more". The selected card expands with its actions. If the selection is outside the top 5, it is pinned first with its real rank (e.g. "140 · Bali · Selected") followed by ranks 1–4. A new selection resets the list to 5. The list no longer grows to reach the selection. Rejected: pinned plus a full top 5 (6 cards), and two buttons on every card. | "Have the Sunny picks selection bumped to the top (whilst keeping the ranking) … Keep the list at a tiny number. Top5 or selection and remaining 4." Earlier typed note: "reduce the number of cards shown as it is too long and display more via a load more button when the user wants to show more destinations, otherwise the page is too long on the desktop." |
| 11 | Sticky back bar | A slim bar with "← Back to planner" (or "← Back to Sunny windows: Bangkok") and what you're viewing, e.g. "Bangkok, Thailand · 4–8 Dec 2026". It sticks under the search bar on desktop and to the top on phones. It's on the trip analysis, Sunny windows and the Weather library. Rejected: adding section jump links, and a floating button. | "make the "Back to planner" interaction sticky otherwise it gets lost whilst scrolling" |
| 12 | Two scrolling panes | Wider than 1,100 px, the side column and the map column each scroll on their own and the page doesn't. The map keeps its 960×600 shape, and the disclaimer footer sits at the end of the map column. Detail pages scroll as normal pages. Rejected: fitting the map to the pane height, and the footer at the end of the side column. | "users can both scroll on the daydreams column as well as the map column. This can be in the form of 2 scrollbars." |
| 13 | Zoom gesture | Plain scrolling over the map scrolls the pane. **⌘/Ctrl + scroll** zooms, with a one-time "⌘ + scroll to zoom" hint. Pinch, double-click and +/− still zoom. Rejected: keeping wheel zoom. | Agreed with the spec. |
| 14 | Scrollbars | Thin and themed, with reserved space. **Each pane's scrollbar shows only while the pointer is over it** (or on keyboard focus). A soft fade at the bottom shows when there's more. Replaces the first choice, scrollbars always visible. | "Hide the scroll bar when the user's mouse cursor is not hovering at the respective column to reduce the visual clutter" |

## Pending

1. Going back from a detail page resets the side pane to the top. I offered to remember its scroll position; no answer.
