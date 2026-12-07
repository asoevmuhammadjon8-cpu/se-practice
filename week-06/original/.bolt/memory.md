# Project memory

## Product intent & audience

- Smart Campus Room Availability Checker: a single-page tool where users pick a room, enter a candidate time interval, and see an Available / Unavailable decision.
- Audience: campus users checking room availability; internal tool users of a demo/validation-oriented scope (fictional sample data only).

## Brand personality & voice

- Clear, functional, validation-focused: every rejection reason is explained in understandable language (e.g., conflicting bookings are named).

## Visual design & UX direction

- Desktop: side-by-side layout (room list + booking form/decision panel); narrow/mobile: stacks into a single column.
- Room list shows each room's upcoming bookings plus open/blocked badges.
- Current time is shown in the header with −30m/+30m adjust buttons so time-based rules are testable.
- Instant decision panel with distinct Available / Unavailable states.
- Icons via lucide-react; Tailwind utility classes for styling.

## Decisions, constraints & rationale

- Pure frontend, in-memory fictional sample data; explicitly no auth, backend, analytics, or unrelated features.
- Booking rules implemented as pure logic:
  - Valid interval: `0 ≤ start < end ≤ 1440` and start after current time.
  - Reject duration > 120 minutes.
  - Reject blocked rooms (Room 310 in sample data).
  - Reject overlapping intervals; touching endpoints allowed.
  - Checks are read-only — booking data never mutates.
- Time represented as minutes-since-midnight integers (0–1440).
- File structure: `src/App.tsx` (page), `src/components/RoomList.tsx`, `src/lib/rooms.ts` (sample data, types, time helpers), `src/lib/bookingCheck.ts` (availability rules producing decision + feedback message).
- Build verified with the Vite React + TypeScript toolchain.

## Open questions & assumptions

- No persistence: bookings reset on reload; assumed acceptable for scope.
- Current-time adjust buttons are a test aid; real deployment likely uses the actual clock.
- Whether "24:00" as an end value should render as a special case in the UI (stored as 1440) is not yet surfaced explicitly.