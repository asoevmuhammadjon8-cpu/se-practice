# Smart Campus — Room Availability Checker

Checks whether one fictional room (Room A-101) is free for a requested time today.
No login, no database: the bookings are fictional fixtures held in memory.

## Run

```text
npm install
npm run dev      # the page
npm test         # Vitest suite (src/booking.test.ts)
npm run build    # type check + production bundle
```

## Files

- `src/booking.ts` — `canBook(room, start, end, now)`: the booking rules (AC1–AC5).
- `src/availability.ts` — the pure availability module (`checkAvailability`) behind `canBook`, with strict `HH:MM` parsing (R2).
- `src/data.ts` — the fictional room and its bookings.
- `src/App.tsx` — the page: the form and the Available / Unavailable message (AC6).
- `src/booking.test.ts` — the acceptance tests.

## Acceptance contract

AC1 reject start ≥ end and requests in the past · AC2 at most 120 minutes · AC3 reject a blocked
room · AC4 reject overlaps, allow touching endpoints · AC5 return Available / Unavailable without
changing booking data · AC6 clear UI feedback on desktop and mobile.
