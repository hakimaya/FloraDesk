# Verification

## Automated unit tests

Run `npm test` with Node.js. All four tests passed:

- Original catalogue: 120 records, 3,385 units, 438,979 DH, 30 critical records.
- Combined filtering, accent-insensitive search, sorting and non-mutation of original arrays.
- Validation: accented names, zero stock, decimal prices and rejection of invalid URLs.
- CSV quoting and protection against spreadsheet formula prefixes.

The original `data/plants.json` was also compared byte-for-byte with the provided ZIP.

## Browser verification (Chromium)

- Desktop (1440px) and mobile (390px): no page-level horizontal overflow.
- Initial inventory, KPI rendering and plant photo loading.
- Search, empty state, reset filters, critical-stock shortcut, table and card modes, pagination.
- Required field validation, add, edit, cancel deletion, confirm deletion.
- Persistence after reload and updated counts.
- CSV download, weather success response and missing-city error state.
- No uncaught JavaScript exceptions during tested workflows.

Weather success and missing-city error states were tested using explicit intercepted API fixtures. The new screenshots use a deterministic sample weather response (Safi, 17.2°C, 12.4 km/h wind, 0 mm rain); these values are not a live forecast. No simulated weather is included in the released application, which continues to call Open-Meteo directly with timeout and error handling.

The redesign was tested on 20 December 2026. A final deployment smoke test from the user's browser is recommended, especially live weather.

## Editorial revision

Browser verification passed after switching to the new masthead, ledger and default grid view. The test covered nine-item grid pagination, eight-item table pagination, search and combined filters, required input errors, add/edit/delete/cancel, local persistence, CSV download, weather success and missing-city error, and responsive screenshots. Both the 1440px desktop and 390px mobile viewports had no page-level horizontal overflow or uncaught JavaScript exceptions.
