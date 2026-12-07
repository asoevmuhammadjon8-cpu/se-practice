# AGENTS.md - Smart Campus room checker

Instructions for any AI assistant that edits this project.

## Scope
- One room, fictional bookings, no login, no database, no real personal data.
- Times are "HH:MM" strings on a single day.

## Rules that must not change
- `canBook` in `src/booking.ts` is the single source of truth for availability (AC1-AC6).
- AC1 start < end, inside the day, start strictly after now
- AC2 at most 120 minutes
- AC3 a blocked room is never bookable
- AC4 no overlap with an existing booking (half-open intervals)
- AC5 a booking may start exactly when another ends
- AC6 the page shows Available / Unavailable from `canBook`, nothing else

## Working rules
- Never change a comparison in `booking.ts` to make a test pass.
- Never delete, skip (`.skip`, `.only`, `.todo`) or weaken an existing test.
- Run `npx vitest run` before and after every change; paste the real output.
- No API keys, tokens or provider SDKs in `src/` - everything in `src/` ships to the browser.
- Describe every file you changed and why.
