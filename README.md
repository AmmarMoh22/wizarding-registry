# ✨ Wizarding Registry Dashboard

A frontend dashboard for exploring the Wizard World universe — built with React and the public [Wizard World API](https://wizard-world-api.herokuapp.com). Features live wizard data, debounced search, client-side pagination, and interactive charts

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/wizarding-registry.git
cd wizarding-registry

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Commands

```bash
npm run build     # Production build
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

---

## Project Structure

```
src/
├── components/
│   ├── BarChart.jsx           # Registry activity chart
│   ├── DonutChart.jsx         # Wizards-by-specialty donut chart (SVG)
│   ├── ElixirTag.jsx          # Color-coded elixir badge pill
│   ├── MemberProfileModal.jsx # Wizard detail modal
│   ├── Sidebar.jsx            # Navigation sidebar
│   ├── StatsRow.jsx           # KPI summary cards
│   ├── Topbar.jsx             # Top navigation bar
│   └── WizardTable.jsx        # Live API table with search + pagination
├── constants/
│   ├── colors.js              # Design token colour palette
│   └── data.jsx               # Static chart and stats data
├── App.jsx                    # Root layout and global state
└── main.jsx                   # React entry point
```

---

## Features

### Live Data — Wizard World API

The wizard table fetches real data from `https://wizard-world-api.herokuapp.com/Wizards`. Null `firstName` and `lastName` values are handled gracefully with an `—` fallback. Requests are cancelled via `AbortController` if a new search fires before the previous one resolves.

### Debounced Search

The search input waits **400ms** after the user stops typing before firing. To cover both name fields, two parallel requests are sent (`?FirstName=` and `?LastName=`) and the results are merged and deduplicated by `id`.

### Client-Side Pagination

All results are fetched at once and paginated locally at **5 rows per page**. The page resets to 1 on every new search. The pagination bar shows a sliding window of 5 page numbers and disables the prev/next buttons at the boundaries.

### Charts

- **Registry Activity** (bar chart) — custom SVG-free implementation built with plain flexbox divs.
  Bars are proportionally sized against the dataset maximum, with dashed reference lines for **Avg** (50%)
  and **Target** (75%) benchmarks rendered as absolutely-positioned overlays. Includes a "Last 30 Days"
  badge and three x-axis labels (Moon Start, Full Moon, Moon End).
- **Wizards by Specialty** (donut chart) — custom SVG implementation using `<circle>` elements with
  `strokeDasharray`/`strokeDashoffset` to paint each slice, rotated from the 12 o'clock position.
  Features a centred total label (`1.2k / Total`) rendered in SVG `<text>`, and a colour-coded
  legend below listing each specialty with its percentage.

### KPI Cards

Three summary cards showing key metrics with trend indicators, built from static data.

### Wizard Profile Modal

Click the eye icon on any row to open a full profile modal showing the wizard's name, registry ID, status, elixir count, and a scrollable list of all their associated elixirs. Click outside the modal or press Close to dismiss.

---

## Tech Stack

| Tool             | Purpose                   |
| ---------------- | ------------------------- |
| React 18         | UI framework              |
| Vite             | Build tool and dev server |
| Recharts         | Bar chart                 |
| React Icons      | Icon library              |
| Wizard World API | Live wizard data          |

---
