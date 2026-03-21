# AwayDays — Claude Code Briefing

## What is this?
A mobile-first web app with an interactive 3D globe showing football matches across Europe.
Users pick a date range, see upcoming matches pinned to stadium locations on the globe,
save matches to a personal trip, and get a dynamic itinerary.

## Collaboration rules
- Discuss and align on each phase BEFORE writing any code
- Explain every step — this is Evyatar's first frontend/React project
- Ask before making design or architecture decisions not already specified
- Build phase by phase, confirm before moving to the next
- Always test on mobile before moving to the next phase

## Tech Stack
- React + Vite
- Tailwind CSS
- Zustand (state management)
- React Router
- **Canvas 2D** — globe is built from scratch. No globe.gl, no three.js, no d3. Ever.
- football-data.org API (free tier) — Phase 8
- Google Maps Distance Matrix API or OSRM (travel times) — Phase 9

## The Globe — how it works
Built from scratch using:
- **Orthographic Projection** — math formula converting lat/lng to x/y screen coordinates
- **Point-in-polygon** — determines if a dot is land or ocean
- **TopoJSON** from `https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json`
- Land is rendered as thousands of small dots
- Each dot accepts custom values (color, glow, size) — used for match pins layered on top

## Design — Atlas Clean
- Light mode only
- Ocean: `#a8c8e8`, sky/background: `#d6e8f5`
- Land dots: `#6aaa64`
- White UI elements, soft shadows, system-ui font
- Mobile-first, responsive to desktop

## League colors (fallback to `#6b7280` for unknown leagues)
- Premier League: `#2563eb`
- La Liga: `#d97706`
- Serie A: `#16a34a`
- Bundesliga: `#dc2626`

## UX Decisions
- Mobile-first — Chrome/Safari on mobile is the primary target
- Drag to rotate, pinch/scroll to zoom, auto-rotate when idle
- Clicking a match pin opens a **bottom sheet** (Google Maps style) — not a popup
- Bottom navigation: 3 tabs — Globe, List, Trip
- Filter pills at top: date range + leagues

## Data Model (fixed from Phase 1 — never change the shape)
```js
{
  id: string,
  home: string,
  away: string,
  date: string,        // "2025-03-22"
  time: string,        // "17:30"
  league: string,
  competition: string,
  stadium: {
    name: string,
    city: string,
    country: string,
    lat: number,       // critical for globe pin + future travel times
    lng: number,       // critical for globe pin + future travel times
  }
}
```

## Folder structure
```
src/
├── components/
│   ├── Globe/
│   ├── BottomSheet/
│   ├── FilterBar/
│   ├── MatchList/
│   ├── TripList/
│   ├── Itinerary/
│   └── BottomNav/
├── store/         (Zustand — matches, trip, filters)
├── hooks/
├── services/      (API calls, future travel time service)
├── utils/         (date helpers, geo calculations)
├── data/          (mock data)
└── constants/     (colors, leagues, config)
```

## Development Phases
- **Phase 1 — Architecture**: Folder structure, Zustand store, routing, constants. No feature code.
- **Phase 2 — Globe Component**: Canvas 2D globe from scratch. Land dots only, no matches. Drag, pinch-to-zoom, scroll-to-zoom, auto-rotate. Dots already accept custom props.
- **Phase 3 — Mock Matches + Pins**: Populate globe with fake data. Match pin (colored dot, pulse, glow). Bottom sheet on click. Add to trip.
- **Phase 4 — Dynamic Itinerary**: Saved matches → sorted schedule by date/time. Shareable trip URL or summary.
- **Phase 5 — Mobile**: Touch events, screen sizes, bottom sheet, safe areas (iPhone notch).
- **Phase 6 — Date Filter**: Date range picker (from/to). Primary product filter.
- **Phase 7 — League Filter**: Filter pills by league. Simpler than date.
- **Phase 8 — Real API**: football-data.org. API key in `.env` as `VITE_FOOTBALL_API_KEY`. Paginate by week.
- **Phase 9 — Travel Times**: Estimated travel time between consecutive matches in itinerary. Uses stadium lat/lng already stored on every match.
- **Phase 10 — Optimization**: Viewport culling, caching, lazy loading. Only if needed.

## Current state
- Vite + React + Tailwind scaffolded
- Mock data ready at `src/data/mockMatches.js` (uses correct data model)
- Phase 1 not yet started — awaiting go-ahead
