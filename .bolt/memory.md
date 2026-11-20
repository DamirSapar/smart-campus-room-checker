# Project memory

## Product intent & audience

- Room availability checking system; users select a room and run a check to see if it's available or blocked.
- "Explain availability" feature provides a human-readable reason for a room's status.

## Brand personality & voice

- Explanatory and informative tone — blocked-room explanations phrase reasons naturally (e.g., "blocked for maintenance").

## Visual design & UX direction

- UI includes room selection flow, a check/availability action, and an "Explain availability" button that surfaces a result panel.
- Blocked rooms produce an "unavailable" result state with explanatory text.

## Decisions, constraints & rationale

- Room dataset lives in `src/data.ts`; rooms are organized by building blocks (e.g., "Science Block").
- Room schema includes at least: room number, building block, `blocked` (boolean), `blockReason` (string).
- Room 204 in Science Block kept as the single blocked-room fixture; its `blockReason` was updated to "Maintenance in progress" instead of adding a duplicate entry.
- Test suite: 28 tests passing; existing tests cover blocked-room scenarios.

## Open questions & assumptions

- Full room schema beyond blocked/blockReason not yet confirmed (capacity, type, equipment, floor, etc.).
- Whether multiple blocked rooms are needed for future test scenarios or one fixture suffices.
- Assumed no UI changes were needed for this data-only request.