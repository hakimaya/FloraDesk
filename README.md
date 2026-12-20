# 🌿 FloraDesk

A responsive plant nursery inventory workspace built with **HTML, CSS and Vanilla JavaScript**. FloraDesk helps nursery managers track stock, monitor its value, maintain plant records and view weather-based care suggestions.

**Aya Hakim — YouCode Safi · UM6P | 2026–2027**  
Individual learning project · Sprint 3 (30 November – 4 December 2026). This editorial redesign retains the original catalogue and functionality with a new visual identity, an inventory-first layout, and botanical reference photography.

## Features

- Live dashboard: number of plant references, total quantity, inventory value in MAD and critical stock (≤ 5 units).
- Stock breakdown by category, calculated from the actual inventory.
- Create, edit and delete plant records, with field-level validation and deletion confirmation.
- Search by common or scientific name, category and stock filters, and sorting by price, quantity or name.
- Inventory-first botanical catalogue, with a compact stock ledger, category chart, table and photo-grid views, pagination and responsive layouts.
- LocalStorage persistence and CSV export of the full inventory, including names, categories, prices and quantities.
- Current weather for Moroccan cities using Open-Meteo Geocoding and Forecast APIs, with temperature, wind, precipitation and conditional care tips.
- Loading, error and empty states. Sample plant photos are cached locally, with unrelated original images replaced by illustrative botanical photographs; unavailable user-supplied images have a fallback.

## Getting started

No npm dependencies, database, API key or build step are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/hakimaya/FloraDesk.git
   cd FloraDesk
   ```
2. Open the project in VS Code and launch `index.html` with Live Server, or run a local HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000.

Run from a local web server, not by double-clicking index.html, because JavaScript modules and fetch require an HTTP(S) origin. An internet connection is required for current weather and newly supplied external image URLs.

## Tech stack

- HTML5, CSS3 (Grid, Flexbox, responsive media queries)
- JavaScript ES modules, DOM API, Fetch API, LocalStorage
- JSON catalogue (120 plant records)
- Open-Meteo APIs
- Git & GitHub

## Project structure

```text
FloraDesk/
├── assets/           # Brand, licensed font and original catalogue photographs
├── css/
│   └── style.css     # Layout, design system, responsive styles
├── data/
│   └── plants.json   # Original sample inventory
├── js/
│   ├── main.js       # App initialization, state, event handling
│   ├── data.js       # Data loading and KPI calculations
│   ├── ui.js         # DOM rendering, charts, inventory views
│   ├── filter.js     # Search, filter and sorting logic
│   ├── validation.js # Form input validation
│   ├── sauvegarde.js# LocalStorage load/save
│   ├── weather.js    # Weather requests and care suggestions
│   ├── export.js     # CSV serialization and download
│   ├── images.js     # Mapping from source URLs to local images
│   └── icons.js      # Reusable interface icons
├── tests/            # Node.js unit tests
├── index.html
├── package.json      # Optional test command; no dependencies
└── README.md
```

## Data and limitations

The first visit loads 120 sample plant records from JSON. Changes are stored in the current browser and origin under the original `plants` LocalStorage key. This is a client-side educational application, not a multi-user or server-backed stock database; clearing browser storage resets the local inventory on the next load. Weather tips are general rules, not AI-generated plant-care advice. For sample plant images, the catalogue uses representative plant photographs across varieties. Unrelated photos in the original dataset were replaced by botanical images; photos are not verified botanical identifications.

## Tests

Node.js 20+ is recommended for running the optional tests:

```bash
npm test
```

The tests cover original catalogue integrity, KPIs, filtering, validation and safe CSV formatting. See [TESTING.md](TESTING.md) for verification details.

## Image and font credits

- Original sample inventory photo URLs supplied in `data/plants.json` originate from [Unsplash](https://unsplash.com). The retained local assets and replacement illustrations are mapped in `js/images.js`. See [IMAGE-CREDITS.md](IMAGE-CREDITS.md) for replacement photograph credits.
- DM Sans by Colophon Foundry, distributed under the [SIL Open Font License](assets/fonts/OFL.txt); Fraunces by Undercase Type, distributed under the [SIL Open Font License](assets/fonts/Fraunces-OFL.txt).
- Additional species-level Commons photo references and attribution are listed in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

## Screenshots

![Dashboard](screenshots/dashboard.png)

![Inventory — card view](screenshots/inventory.png)

![Inventory — table view](screenshots/table.png)

![Add plant form](screenshots/form.png)

![Mobile dashboard](screenshots/mobile.png)

![Mobile catalogue](screenshots/mobile-inventory.png)

Screenshots were captured in a test browser using the original catalogue and an explicitly mocked Safi weather response for deterministic UI testing. The deployed application calls Open-Meteo directly; no simulated weather is included in the project.
