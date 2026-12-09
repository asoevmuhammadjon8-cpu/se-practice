# Project memory

## Product intent & audience

- Smart Campus Room Availability Checker: a single-page tool where users pick a room, enter a candidate time interval, and see an Available / Unavailable decision.
- Audience: campus users checking room availability; demo/validation-oriented scope with fictional sample data.
- Acceptance criteria include: the current time is *supplied* by the user (not taken from the device clock), and a booking whose start equals the supplied current time must be Unavailable (start must be strictly after current time).

## Brand personality & voice

- Clear, functional, validation-focused: every rejection reason is explained in understandable language (e.g., conflicting bookings are named).

## Visual design & UX direction

- Desktop: side-by-side layout (room list + booking form/decision panel); narrow/mobile: stacks into a single column.
- Room list shows each room's upcoming bookings plus open/blocked badges.
- Header shows the supplied current time as a directly editable time input (replaced the earlier −30m/+30m step buttons, which couldn't hit arbitrary times like 09:00).
- Instant decision panel with distinct Available / Unavailable states.
- Icons via lucide-react; Tailwind utility classes for styling.

## Decisions, constraints & rationale

- Pure frontend, in-memory fictional sample data; explicitly no auth, backend, analytics, or unrelated features.
- Booking rules implemented as pure logic:
  - Valid interval: `0 ≤ start < end ≤ 1440` and start strictly after the *supplied* current time (equality rejects).
  - Reject duration > 120 minutes.
  - Reject blocked rooms (Room 310 in sample data).
  - Reject overlapping intervals; touching endpoints allowed.
  - Checks are read-only — booking data never mutates.
- Time represented as minutes-since-midnight integers (0–1440); current time is user-supplied rather than clock-derived (per AC1; fixes the ±30m-step limitation).
- Empty or invalid current time must NOT silently coerce to 00:00: the decision short-circuits to Unavailable with "Enter the current time." Fixed in `src/App.tsx` only; the numeric fallback (e.g. `?? 0`) is kept solely for the display-only RoomList filter call site, not for the decision logic.
- File structure: `src/App.tsx` (page, holds the supplied-current-time control and decision gating), `src/components/RoomList.tsx`, `src/lib/rooms.ts` (sample data, types, time helpers), `src/lib/bookingCheck.ts` (availability rules producing decision + feedback message).
- Smallest-change discipline favored for fixes: change only the component responsible (e.g., current-time sourcing and its validation lived in `App.tsx`).
- Build verified with the Vite React + TypeScript toolchain.

## Open questions & assumptions

- No persistence: bookings reset on reload; assumed acceptable for scope.
- Supplied current time may or may not default to the real clock on load; exact default behavior not pinned down.
- Whether "24:00" as an end value should render as a special case in the UI (stored as 1440) is not yet surfaced explicitly.