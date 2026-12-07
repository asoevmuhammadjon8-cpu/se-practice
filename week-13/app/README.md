# week-13/app — Smart Campus Room Availability Checker

Brought over from `week-12/app` (Week 13, Part 0). Plain JavaScript (ES modules), no framework.
All data is fictional: Room A-101, bookings B1 10:00-11:00 and B2 14:00-15:00.

## Setup

Requirements: Node.js 18 or newer (for the built-in test runner) and Python 3 (only to serve the page).

```text
cd week-13/app
npm install        # no dependencies: nothing to install, it only checks package.json
```

## Run the tests

```text
cd week-13/app
npm test           # runs: node --test tests/*.test.js
```

Every test should print `ok`; the summary at the end shows `# fail 0`.

## Run the page

```text
cd week-13/app
npm start          # runs: python3 -m http.server 8012
```

Open http://localhost:8012/ , enter a start time, a duration in minutes, whether the room is blocked and
the current time, then press **Check availability**. The page shows `isAvailable`, `reasonCode` and the message.

## Layout

| File | Role |
| --- | --- |
| `src/bookings.js` | the fixed, frozen bookings B1 and B2, the 120-minute limit, time helpers |
| `src/validate.js` | rules 1-3: `invalid_time`, `past_time`, `too_long` (pure function) |
| `src/availability.js` | rules 4-6: `room_blocked`, `overlap`, `available`, and the messages |
| `src/ui.js` | reads the form, shows the result (textContent only) |
| `tests/contract.test.js` | the contract cases and edge cases |
