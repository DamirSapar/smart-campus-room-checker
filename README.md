# Smart Campus Room Availability Checker

A single-page React app for checking whether a campus room is available for a requested time slot. Users can filter rooms by capacity and equipment, pick a matching room, and run an availability check against a fictional booking catalog. No backend, login, or real bookings are involved — all data is static and in-memory.

## Features

- **Room catalog** — Fictional rooms across multiple buildings with capacities, equipment lists, and existing bookings. Blocked rooms remain visible but can never be reported as available.
- **Filtering (F1–F4)** — Filter by attendee count (room capacity must meet or exceed the request) and required equipment (room must include every selected item). An empty state appears when no rooms match.
- **Auto-refresh (F5)** — Changing the selected room or any filter automatically clears stale results and resets selection when the chosen room no longer matches the filters.
- **Availability check (AC1–AC6)** — Pure validation logic enforcing valid time intervals, a 120-minute maximum duration, blocked-room exclusion, and overlap detection against existing bookings (touching endpoints allowed). Input rooms are never mutated.
- **Schedule timeline** — Visual daily timeline showing existing bookings and the candidate slot for the selected room.
- **Responsive design** — Two-column desktop layout that collapses to a single column on mobile.

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install dependencies

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

The app is served locally by Vite and reloads on file changes.

### Run tests

```bash
npm run test
```

Executes the Vitest suite covering availability acceptance criteria (AC1–AC6) and room-filtering boundary cases (F1–F5).

### Type checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

Outputs optimized static assets to `dist/`.

### Preview the production build

```bash
npm run preview
```

## Project Structure

```
src/
├── App.tsx                          # Screen layout composing all panels
├── main.tsx                         # React entry point
├── index.css                        # Global Tailwind styles
├── data.ts                          # Fictional room catalog + equipment options
├── types.ts                         # Shared domain types (Room, Booking, CheckResult)
├── components/
│   ├── CheckForm.tsx                # Time selection and availability check button
│   ├── ResultBanner.tsx             # Available / unavailable result display
│   ├── RoomCatalog.tsx              # Filtered room cards + empty state
│   ├── RoomFilterControls.tsx       # Attendee count and equipment filters
│   └── ScheduleTimeline.tsx         # Daily booking timeline with candidate slot
├── features/
│   └── availability/
│       ├── useRoomAvailability.ts   # Feature controller: state, filters, auto-refresh
│       └── validation.ts            # Pure form validation for time fields
└── lib/
    ├── availability.ts              # Pure availability check (AC1–AC6)
    ├── availability.test.ts         # Tests for AC1–AC6
    ├── roomFilter.ts                # Pure room filtering (F1–F3)
    ├── roomFilter.test.ts           # Tests for F1–F5 boundary cases
    └── time.ts                      # Time conversion and formatting helpers
```

### Architecture notes

- **Pure domain logic** lives in `src/lib/` — availability checking, room filtering, and time helpers are all pure functions with no React dependencies, making them straightforward to test.
- **Feature orchestration** lives in `src/features/availability/` — the `useRoomAvailability` hook owns form state, filter state, selection, and result caching so the screen component stays presentation-focused.
- **Presentation components** live in `src/components/` — each component has a single responsibility and receives data and callbacks via props.

## Acceptance Criteria

| ID | Description |
|----|-------------|
| AC1 | Valid interval bounds: start before end, within 0–1440, start after current time |
| AC2 | Booking duration must not exceed 120 minutes |
| AC3 | Blocked rooms are always unavailable |
| AC4 | Overlap detection against existing bookings (touching endpoints allowed) |
| AC5 | Input room bookings are never mutated |
| AC6 | Null room or invalid times yield an unavailable result |

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- Vitest (testing)
