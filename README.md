# AwayDays

A mobile-first web app with an interactive 3D globe showing football matches across Europe. Pick a date range, see upcoming matches pinned to stadium locations on the globe, save matches to a personal trip, and get a dynamic itinerary.

## Tech Stack

- **React + Vite** — frontend framework and build tool
- **Tailwind CSS** — styling
- **Zustand** — global state management
- **React Router** — client-side routing
- **Canvas 2D** — globe built from scratch (orthographic projection, no three.js or globe.gl)

## Features (by phase)

- [x] Phase 1 — Architecture: folder structure, Zustand store, routing, 3-tab shell
- [ ] Phase 2 — Globe: Canvas 2D globe, drag/pinch/zoom, auto-rotate
- [ ] Phase 3 — Match Pins: mock data on globe, bottom sheet, add to trip
- [ ] Phase 4 — Itinerary: sorted trip schedule, shareable summary
- [ ] Phase 5 — Mobile polish: touch events, safe areas, bottom sheet UX
- [ ] Phase 6 — Date filter: date range picker
- [ ] Phase 7 — League filter: filter pills by league
- [ ] Phase 8 — Real API: football-data.org integration
- [ ] Phase 9 — Travel times: estimated travel between consecutive matches
- [ ] Phase 10 — Optimization: viewport culling, caching, lazy loading

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Environment Variables

For Phase 8+, create a `.env.local` file:

```
VITE_FOOTBALL_API_KEY=your_key_here
```

Get a free API key at [football-data.org](https://www.football-data.org).

## Design

- Light mode only
- Mobile-first (Chrome/Safari on mobile is primary target)
- Ocean: `#a8c8e8` · Sky/background: `#d6e8f5` · Land: `#6aaa64`
