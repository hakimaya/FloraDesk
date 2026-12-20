# 3.0.0 — Editorial redesign

- Replaced sidebar/card-based dashboard styling with a horizontal masthead, serif-led page hierarchy, flat ledger of key figures and catalog-first layout.
- Introduced a photographic grid as the initial view, alphabetic sorting by default, nine items per grid page, and eight per table page.
- Refined the filter toolbar, tables, responsive layouts and dialogs using a restrained warm-paper, olive and clay palette.
- Added nine botanical reference photos for initial catalogue entries, with attribution and font licensing.
- Removed duplicate add action and unnecessary descriptive text.
- Retained the original data, storage keys, vanilla JavaScript modules and all inventory/weather functionality.
- Re-tested core workflows on desktop and mobile.

# 2.0.0 — Initial portfolio revision

## UI
- Redesigned navigation, dashboard, category visualization, weather panel, inventory, and dialogs.
- Added table/card views, pagination and critical-stock filtering.
- Cached representative photos locally and replaced unrelated catalogue illustrations with botanical photographs (credits included).
- Preserved French UI and original sample inventory.

## Code
- Kept plain HTML/CSS/JavaScript; no framework migration.
- Separated state, rendering, data operations, validation and export.
- Replaced duplicated card templates and event listeners with rendering helpers and event delegation.
- Retained original LocalStorage keys for compatibility.
- Rendered plant properties with textContent instead of HTML interpolation.
- Added safe CSV quoting and spreadsheet-formula prefix handling.
- Made weather requests cancelable, with explicit errors and a timeout.
- References now count all distinct plant records, including out-of-stock plants.
- Added optional scientific name editing and preserved existing metadata such as watering when editing.
