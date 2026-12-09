# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 10.), every
     ### sub-heading and every **Label:** word — the checker finds your answers by them.
     Replace every "(write here)" and "(paste here)". Delete these <!-- --> comments if you like. -->

## 1. Setup and starting point

> **Disclosure.** This SIS was carried out end to end by an AI agent (Claude, in the claude.ai app,
> with access to my GitHub repository and a Linux workspace) on my instruction, under the course's
> Level D policy. "I" in sections 1–9 is the agent working for me. The analysis and plan exchanges
> in §2 and §8 were sent to a **separate, fresh** Claude session that saw only the context message.
> See `AI_USAGE.md`.

| Item | Value |
| --- | --- |
| Assistant (tool) | Claude (claude.ai agent session with GitHub access) |
| Assistant model | Claude Opus 5.5 (claude-opus-5-5) |
| Starting point | week-08 |
| Baseline commit | 0daeea4 |
| Language (ts or js) | ts |
| Vitest version | 2.1.9 |
| Where I ran the tests | Linux cloud workspace of the agent session, Node v22.23.5, npm 10.9.9 |

### 1.1 Baseline run

Run in `sis-04/app` right after `npm install`, before the baseline commit:

```text
$ npx vitest run

 RUN  v2.1.9 /home/claude/se-practice/sis-04/app

 ✓ src/booking.test.ts (19 tests) 3ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  18:11:47
   Duration  188ms (transform 34ms, setup 0ms, collect 33ms, tests 3ms, environment 0ms, prepare 38ms)
```

## 2. Context for the assistant

### 2.1 Repository map

```text
sis-04/app/  (React 18 + Vite 5 + TypeScript 5.6, Vitest 2.1 — brought in unchanged from week-08)
├── package.json          scripts: dev (vite), build, test (vitest run)
├── index.html            Vite entry, mounts #root
└── src/
    ├── main.tsx          createRoot(...).render(<App />), imports App.css
    ├── App.tsx           the page: start/end <input type="time">, check() calls canBook with
    │                     ROOM_BLOCKED + bookings from data.ts and now = nowMinutes() (real clock),
    │                     renders the room name, the bookings list and the result message
    ├── App.css           layout; flex-wrap form, one @media (min-width: 600px) rule
    ├── booking.ts        toMinutes(), toHHMM(), canBook({start,end,now,blocked,bookings}) = AC1-AC5,
    │                     message(ok,start,end) builds "Available/Unavailable: Room A-101 ..." text
    ├── data.ts           ONE fictional room: ROOM_NAME, ROOM_BLOCKED = false, bookings[] (600-660, 780-840)
    └── booking.test.ts   19 Vitest tests on canBook (T01-T14, X1, X2, AC5, BUG-A, BUG-B)
```

### 2.2 The context message as sent

```text
You are helping me evolve a small existing app. Do NOT write code yet and do NOT propose a full rewrite. I want (1) maintainability risks in the current code, each with a file or function reference, and (2) a numbered plan of small, safe steps (smallest first), where the test suite is run after every step.

PROJECT: Smart Campus Room Availability Checker (course project). Fictional bookings, a fixed current time. No login, payments, live APIs or database. Fictional data only.

REPOSITORY MAP
sis-04/app/  (React 18 + Vite 5 + TypeScript 5.6, Vitest 2.1 — brought in unchanged from week-08)
├── package.json          scripts: dev (vite), build, test (vitest run)
├── index.html            Vite entry, mounts #root
└── src/
    ├── main.tsx          createRoot(...).render(<App />), imports App.css
    ├── App.tsx           the page: start/end <input type="time">, check() calls canBook with
    │                     ROOM_BLOCKED + bookings from data.ts and now = nowMinutes() (real clock),
    │                     renders the room name, the bookings list and the result message
    ├── App.css           layout; flex-wrap form, one @media (min-width: 600px) rule
    ├── booking.ts        toMinutes(), toHHMM(), canBook({start,end,now,blocked,bookings}) = AC1-AC5,
    │                     message(ok,start,end) builds "Available/Unavailable: Room A-101 ..." text
    ├── data.ts           ONE fictional room: ROOM_NAME, ROOM_BLOCKED = false, bookings[] (600-660, 780-840)
    └── booking.test.ts   19 Vitest tests on canBook (T01-T14, X1, X2, AC5, BUG-A, BUG-B)

CURRENT SOURCE (abridged)
booking.ts canBook:
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) { if (start < b.end && end > b.start) return false; }
  return true;
booking.ts message(): returns `Available: Room A-101 is free from ...` / `Unavailable: Room A-101 cannot be booked ...`
booking.ts also exports DAY_END = 1440 and MAX_DURATION = 120 (unused by canBook).
App.tsx: nowMinutes() reads new Date(); check() = canBook({ start, end, now: nowMinutes(), blocked: ROOM_BLOCKED, bookings })

REQUIREMENTS THAT MUST NOT CHANGE MEANING
AC1 Reject start >= end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Clear, responsive feedback on desktop and mobile.

NEW FEATURE: a catalog of at least 4 fictional rooms, each with id, name, capacity, equipment list, blocked status and its own bookings. Show only rooms that satisfy the user's requirements; the availability check must use the chosen room's bookings.
F1 Capacity filter: room capacity >= requested attendees.
F2 Equipment filter: the room must contain ALL selected items.
F3 A blocked room cannot be reported as available.
F4 Clear empty state when no rooms match.
F5 Changing the selected room refreshes the availability result; the check uses THAT room's bookings.

FIXED TARGET LAYOUT (names are given by the course, not negotiable)
src/rooms.ts   type Room = { id, name, capacity, equipment: string[], blocked, bookings: {start,end}[] }; const ROOMS: Room[] (4+)
src/filter.ts  filterRooms(rooms, { attendees, equipment }): Room[]
src/booking.ts canBook({ start, end, now, blocked, bookings }): boolean (UNCHANGED) and checkRoom(rooms, roomId, { start, end, now }): boolean which calls canBook
App.tsx + components: import these; no room data and no rule of their own.

CONSTRAINTS: no network calls, no localStorage/sessionStorage, no backend, no login, no payments. Tests: Vitest, real modules, no mocks, no .skip/.only/.each.

Please answer with: a table of 3-6 risks (risk, file/function, evidence in the code, priority), then a numbered plan of 6-10 small steps. No code.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

The assistant proposed six risks (§8.1). I opened each file and kept the four I could confirm
in the week-08 code myself; the evidence column is what is actually in the file.

| # | Risk | Where (file / function) | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | The page decides which room's `blocked` and `bookings` go into the check, so there is no per-room data and F3/F5 cannot hold | `src/App.tsx`, `check()`; `src/data.ts` | `check()` calls `canBook({ …, blocked: ROOM_BLOCKED, bookings })` with module-level single-room globals imported from `data.ts`; there is no room id anywhere | High |
| 2 | The result depends on the real clock, while the scenario says "a fixed current time" | `src/App.tsx`, `nowMinutes()` | `nowMinutes()` returns `new Date().getHours()*60+…`; the same 09:00–10:00 request is Available at 08:00 and Unavailable at 09:30, so screenshots and manual checks cannot be repeated | High |
| 3 | The room name is hard-coded in the feedback text, duplicating `ROOM_NAME` | `src/booking.ts`, `message()` | both branches contain the literal `Room A-101`; `data.ts` also defines `ROOM_NAME = 'Room A-101'`. With a catalog every room would be reported as A-101 (AC6 feedback would lie) | High |
| 4 | Limits written twice: exported constants that the rule never uses | `src/booking.ts`, `DAY_END`, `MAX_DURATION` | `DAY_END = 1440`, `MAX_DURATION = 120` are exported, but `canBook` uses the literals `1440` and `120`; `grep -rn "MAX_DURATION\|DAY_END" src` finds only the definitions | Medium |
| 5 | Only `canBook` is tested; nothing protects the code that will change | `src/booking.test.ts` | all 19 tests import only `canBook`; `message()`, the page wiring and (soon) the filter have no test | Medium |

### 3.2 Improvement plan — before editing

Written from the assistant's revised plan (§8.2) after my changes in §3.3; each step is one commit,
test first where there is a rule, `npx vitest run` after every step.

1. Remove the unused `DAY_END` / `MAX_DURATION` exports from `booking.ts`; leave `canBook` byte-for-byte unchanged (risk 4).
2. Create `src/rooms.ts`: the `Room` type, `ROOMS` (5 fictional rooms, one blocked, A-101 kept with its week-08 bookings) and the fixed clock `NOW = 480` (08:00) (risks 1, 2).
3. Test first: write F1, F2, F4, B5, B6 tests on a fixed catalog inside the test file, see them fail, then add `src/filter.ts` with `filterRooms` (every selected item, `capacity >= attendees`).
4. Test first: write F3, F5, AC5 and INT tests on `checkRoom`, see them fail, then add `checkRoom(rooms, roomId, { start, end, now })` to `booking.ts`, calling the unchanged `canBook` with that room's `blocked` and `bookings`.
5. Make `message()` take the room name (risk 3) and add one shared `formatRange()` used by both the message and the bookings list.
6. Split the page: `RoomFilters`, `RoomList`, `ResultMessage` components; `App.tsx` uses `filterRooms`, `checkRoom`, `NOW`; delete `data.ts` and `nowMinutes()` (risks 1, 2).
7. Result rule on the page: computed on "Check", and recomputed for the new room when the selection changes (F5); empty state when the filter leaves nothing (F4); blocked rooms listed with a "Blocked" label.
8. Responsive CSS for the new controls (AC6), then screenshots, diagrams, final run, report.

### 3.3 One AI suggestion I rejected or modified

| Suggestion (as the assistant made it) | Decision | Why — with the AC, F-rule, test or file behind it |
| --- | --- | --- |
| "Use the named constants in `canBook` (R4). Replace the literals 1440 and 120 with `DAY_END` and `MAX_DURATION`." (§8.1, plan step 2) | Rejected | The brief fixes `canBook` as unchanged from Practice #08, and it is the function the 19 AC1–AC5 regression tests (T01–T14, X1, X2, AC5, BUG-A, BUG-B) protect. I removed the two unused exports instead, so the limit lives in one place without touching the rule. |
| Revised plan step 6: "`checkRoom` tests, using `ROOMS` and `NOW`" (§8.2) | Modified | The brief requires a fixed catalog inside the test file, so a change to the demo rooms in `src/rooms.ts` cannot change a test result. My F3/F5/INT tests build their own `CATALOG`. |


## 4. Feature extension (Task 2)

### 4.1 What I added

- **Catalog** (`src/rooms.ts`): 5 fictional rooms — Room A-101 (8 seats, projector + whiteboard, the week-08 bookings 10:00–11:00 and 13:00–14:00), Seminar Room B-204 (20, projector, whiteboard, video-conference; 09:00–10:00, 15:00–17:00), Computer Lab C-310 (30, projector, computers; 12:00–14:00), Study Pod D-012 (4, whiteboard; no bookings), Lecture Hall E-150 (120, projector, microphone, video-conference; **blocked**). Equipment names: projector, whiteboard, video-conference, computers, microphone. `NOW = 480` (08:00) replaces the real clock.
- **Filter on the page**: an "Attendees" number field and one checkbox per equipment item. The list shows only `filterRooms(ROOMS, { attendees, equipment })`; each room shows seats, equipment and today's bookings, and a blocked room carries a red "Blocked" label.
- **Empty state (F4)**: "No rooms match these requirements. Lower the number of attendees or untick some equipment." The time form is hidden while the list is empty.
- **Room switching (F5)**: "Check" stores the requested times; the result is derived from those times **and** the selected room, so choosing another room recomputes it immediately with `checkRoom(ROOMS, selectedId, …)` for that room. If the selected room is filtered out, the selection and the result disappear. The button names the room it will check.

### 4.2 Demonstration

All five were taken with headless Chrome (Playwright) against `npx vite preview` of the final build.

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | Attendees 6 + projector ticked: 4 rooms listed (A-101, B-204, C-310, and E-150 with its Blocked label); D-012 (4 seats, no projector) is gone |
| `evidence/filter-empty.png` | Attendees 25 + whiteboard + computers: no room has both, so the empty-state message is shown and the time form is hidden (F4) |
| `evidence/switch-a.png` | Room A-101 selected, 15:00–16:00, Check: "Available: Room A-101 is free from 15:00 to 16:00." |
| `evidence/switch-b.png` | Same 15:00–16:00, Seminar Room B-204 selected afterwards, no other action: "Unavailable: Seminar Room B-204 cannot be booked from 15:00 to 16:00." because of its 15:00–17:00 booking (F5) |
| `evidence/narrow.png` | 390×844 portrait phone viewport: filters, room cards and the form stack in one column, full-width button; A-101, 11:00–13:00 → Available (touching both bookings, AC4) |

## 5. Refactoring (Task 3)

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | Data only: `Room`/`Booking` types, `ROOMS` (5 fictional rooms), the fixed clock `NOW`, the `EQUIPMENT` names for the checkboxes |
| `src/booking.ts` | Booking rules: `canBook` (AC1–AC5, byte-for-byte as in week-08), `checkRoom` (finds the chosen room and calls `canBook` with its own `blocked` and `bookings`: F3, F5), `message` (feedback with the room name), `formatRange`, `toMinutes`, `toHHMM` |
| `src/filter.ts` | `filterRooms`: F1 capacity ≥ attendees and F2 every selected item; keeps blocked rooms |
| `src/App.tsx` | Page state only (attendees, equipment, selected room, times, last asked times); derives the list and the result by calling `filterRooms` and `checkRoom` |
| `src/components/RoomFilters.tsx`, `RoomList.tsx`, `ResultMessage.tsx` | Presentation: the inputs, the room cards + F4 empty state, the Available/Unavailable status line |

### 5.2 Design decisions

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Blocked rooms stay in the filtered list with a "Blocked" label, and only `checkRoom` decides they are Unavailable | Hide blocked rooms inside `filterRooms` | F3 then lives in one place (`canBook` via `checkRoom`), `filterRooms` stays exactly F1+F2, and the user sees why a large room is not offered; the F3 test (`RB`) and INT test prove a listed blocked room is never Available |
| The result is derived from (last asked times, selected room) on every render, not stored by the Check handler | Store the result string in state inside `check()` as week-08 did | Stored state goes stale when the room changes, which is exactly what F5 forbids (risk 1 / assistant's R6); the rendered test `INT F5` switches A-101 → B-204 and sees the new result without pressing Check again |
| The fixed clock `NOW = 480` is exported from `rooms.ts` and passed in by the page | Keep `nowMinutes()` reading `new Date()` | The scenario says "a fixed current time" (risk 2); with the real clock the screenshots and the rendered tests would depend on when they run |

### 5.3 Duplication removed

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| `src/booking.ts` `message()`: the literal `Room A-101` twice, repeating `ROOM_NAME` from `src/data.ts` | `message(ok, roomName, …)` takes the name; the name exists once per room in `ROOMS` |
| `src/booking.ts`: `DAY_END = 1440` and `MAX_DURATION = 120` repeated the literals inside `canBook` and were never used | removed; the limits exist once, in `canBook` (unchanged) |
| `src/booking.ts` `interface Interval` and the inline bookings shape in `src/data.ts` repeated the booking type | one `Booking` type in `src/rooms.ts`, used by `Room` and imported (type-only) by `booking.ts`, `filter.ts`, `RoomList` |
| `src/data.ts` (`ROOM_NAME`, `ROOM_BLOCKED`, `bookings`) held a second copy of the room's data next to what the catalog needs | `data.ts` deleted; A-101's data exists once in `ROOMS` |

## 6. Automated tests (Task 4)

### 6.1 Test plan

Fixed catalog in `filter.test.ts` / `room.test.ts`: R8 (8 seats, projector+whiteboard, 10:00–11:00), R12 (12, projector, none), R20 (20, projector+whiteboard+video-conference, 15:00–16:00), RB (30, projector+whiteboard, **blocked**). `now = 480`.

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | `AC1: checkRoom rejects a request in the past (07:00-07:30) even in a free room` (+ T03–T06, X1, X2 in booking.test.ts) | R12, 420–450, now 480 → false |
| AC2 | `T07 B1 AC2: exactly 120 minutes (15:00-17:00) is Available` | canBook 900–1020 → true |
| AC3 | `F3 AC3: a blocked room with no bookings is never available (15:00-16:00)` (+ T13) | RB, 900–960 → false |
| AC4 | `B3 AC4: checkRoom on R8, 11:00-12:00 touching its 10:00-11:00 booking is available` (+ T01, T02, T09–T12, T14, BUG-A) | R8, 660–720 → true |
| AC5 | `AC5: checkRoom does not change any room or booking in the catalog` (+ AC5, BUG-B in booking.test.ts) | two checks → catalog `toEqual` its clone |
| F1 | `F1: 12 attendees keeps only rooms with capacity >= 12` | 12, [] → [R12, R20, RB] |
| F2 | `F2: projector + whiteboard needs ALL items, so the projector-only room is out` | 1, [projector, whiteboard] → [R8, R20, RB] |
| F3 | `F3 AC3: a blocked room with no bookings is never available (15:00-16:00)` | RB, 900–960 → false |
| F4 | `F4: 50 attendees matches no room and returns an empty list`; `F4: 500 attendees shows the empty state and no Check button` (rendered) | 50, [] → []; page shows "No rooms match…" and no Check button |
| F5 | `F5: the same 15:00-16:00 request is available in R8 and not in R20 (R20 has 15:00-16:00)` | R8 900–960 → true, R20 900–960 → false |
| B1 | `B1 AC2: checkRoom on R12, exactly 120 minutes (12:00-14:00) is available` (+ T07) | R12, 720–840 → `toBe(true)` |
| B2 | `B2 AC2: checkRoom on R12, 121 minutes (12:00-14:01) is unavailable` (+ T08) | R12, 720–841 → `toBe(false)` |
| B3 | `B3 AC4: checkRoom on R8, 11:00-12:00 touching its 10:00-11:00 booking is available` (+ T01) | R8, 660–720 → `toBe(true)` |
| B4 | `B4 AC4: checkRoom on R8, 10:30-11:30 overlapping its 10:00-11:00 booking is unavailable` (+ T11) | R8, 630–690 → `toBe(false)` |
| B5 | `B5 F1: capacity exactly equal to attendees (8 of 8) is included` | 8 attendees → contains R8 |
| B6 | `B6 F1: capacity one below attendees (8 for 9) is excluded` | 9 attendees → no R8 |
| INT | `INT F1 F2 F3 F5: filter 10 people + projector, then check 15:00-16:00 on each room returned`; `INT F5: same 15:00-16:00, switching from A-101 to B-204 refreshes the result to Unavailable` (rendered) | filter → [R12, R20, RB], available → [R12]; page text Available A-101 → Unavailable B-204 |

The week-08 titles used "B1"/"B2" as names of the two bookings; I renamed those words to "booking 1"/"booking 2" so they do not collide with the boundary IDs, and added B1/B2/B3/B4 to T07/T08/T01/T11, which already prove those boundaries. No expected value was changed.

**Do the tests catch wrong rules?** I temporarily changed `filter.ts` and ran the suite (not committed):
`every` → `some`: 4 failed | 34 passed (38) — both F2 tests, F1 and B5 failed (with no equipment selected, `[].some()` is false, so every room disappeared). `>=` → `>`: 2 failed | 36 passed (38) — F1 and B5 failed. Restored: 38 passed.

### 6.2 Commands

```text
cd sis-04/app
npm install
npx vitest run
npm i -D @testing-library/react@16 @testing-library/dom@10 jsdom@25
npx vitest run
npx tsc --noEmit -p .
npm run build
npx vitest run
```

### 6.3 Final run

```text
$ npx vitest run
 RUN  v2.1.9 /home/claude/se-practice/sis-04/app

 ✓ src/room.test.ts (12 tests) 3ms
 ✓ src/booking.test.ts (19 tests) 3ms
 ✓ src/filter.test.ts (8 tests) 3ms
 ✓ src/App.test.tsx (2 tests) 100ms

 Test Files  4 passed (4)
      Tests  41 passed (41)
   Start at  18:17:57
   Duration  1.18s (transform 95ms, setup 0ms, collect 223ms, tests 110ms, environment 316ms, prepare 150ms)
```

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 19/19 | 41/41 | `Tests` line of the baseline run (§1.1, commit 0daeea4) and of the final run (§6.3), both `npx vitest run` in `sis-04/app` |
| Duplicated logic locations removed | 0 | 4 | the four rows of §5.3, each visible in `git diff 0daeea4 -- sis-04/app/src` |
| Code structure: modules and their responsibilities | 4 source files (`App.tsx`, `booking.ts`, `data.ts`, `main.tsx`) + 1 test file; rules, data and page wiring mixed (page chose `blocked`/`bookings`, read the clock) | 8 source files (`rooms.ts`, `filter.ts`, `booking.ts`, `App.tsx`, `main.tsx`, 3 components) + 4 test files; responsibilities as in §5.1 | `git ls-tree -r --name-only 0daeea4 sis-04/app/src` vs `git ls-files sis-04/app/src` (`.css` excluded), read against §5.1 |
| Remaining limitation | single room, real clock | `canBook` still contains the stale week-08 comment "keep the room's list current with the slot that was just found free" (it does not change anything; I left the function unchanged on purpose), and the time inputs show the browser's 12-hour format (03:00 PM in `switch-b.png`) while the feedback uses 24-hour 15:00 | read in `src/booking.ts` lines 24–29 and seen in `evidence/switch-b.png` |

## 8. AI evidence appendix

### 8.1 Exchange 1

**Tool and model:** Claude (fresh claude.ai agent sub-session that saw only this message), Claude Opus 5.5
**Date:** 2026-12-09
**Purpose:** codebase analysis (Task 1): risks with file/function and a plan, no code

**Prompt:**

```text
(the context message of §2.2, sent unchanged)
```

**Output used:**

```text
| R1 | The app uses the real clock, but the spec says the current time is fixed. [...] | App.tsx → nowMinutes(), check() | nowMinutes() reads new Date(), and check() passes it as now. [...] | High |
| R2 | The room name is hard-coded in the output text. [...] | booking.ts → message(ok, start, end) | It returns the literal text Available: Room A-101 ... [...] | High |
| R3 | The UI is tied to single-room globals. [...] | App.tsx → check(); data.ts | check() = canBook({ ..., blocked: ROOM_BLOCKED, bookings }) [...] | High |
| R4 | The limits are written twice. [...] | booking.ts → canBook, DAY_END, MAX_DURATION | canBook uses the literals 1440 and 120 [...] | Medium |
| R5 | Tests only cover canBook. [...] | Medium |
| R6 | The result is only recalculated when check() runs [...] changing the room can leave an out-of-date result on screen (breaks F5). | Medium |
[...]
2. Use the named constants in canBook (R4). Replace the literals 1440 and 120 with DAY_END and MAX_DURATION. [...]
3. Use a fixed current time (R1). [...]
6. Add src/filter.ts with filterRooms and its tests (F1, F2). [...] Decide on purpose that filterRooms does not hide blocked rooms. F3 is enforced by checkRoom [...]
```

**Problems found:** Step 2 would edit `canBook`, which the brief fixes as unchanged and which all AC1–AC5 tests protect. R6 is about code that does not exist yet (the selector), so I folded it into risk 1 / design decision 2 rather than listing it as a current risk.
**Changes made:** kept R1–R5 after checking each in the files (§3.1); rejected step 2 (§3.3) and removed the unused constants instead.
**Verified by:** reading `App.tsx`, `booking.ts`, `data.ts`, `booking.test.ts` at commit 0daeea4 and `grep -rn "MAX_DURATION\|DAY_END" src` (only the two definitions).

### 8.2 Exchange 2

**Tool and model:** Claude (same sub-session as 8.1), Claude Opus 5.5
**Date:** 2026-12-09
**Purpose:** the improvement plan, revised after my decisions

**Prompt:**

```text
Thanks. I checked each risk in the code. I am REJECTING your step 2 (replace 1440/120 in canBook with DAY_END/MAX_DURATION): the course brief says canBook must stay unchanged from Practice #08, and it is the function every AC1-AC5 test protects, so I don't want to touch it at all. I'll remove the unused DAY_END/MAX_DURATION exports instead, so the limits live in exactly one place (canBook). I am also modifying step 9: the result should be computed when the user presses Check and then recomputed automatically whenever the selected room changes (F5), not on every keystroke in the time fields. Two more facts: blocked rooms will stay in the list with a "Blocked" label (never Available), and "now" will be a fixed constant NOW = 480 (08:00) in rooms.ts.

Please give me the revised plan as a numbered list of commit-sized steps (one commit each, test first where there is a rule), still with no code. Reply only with the plan.
```

**Output used:**

```text
1. Remove the unused DAY_END and MAX_DURATION exports from booking.ts. [...] still 19 passing tests, and canBook is unchanged.
3. Create src/rooms.ts with the Room type, ROOMS (4 or more rooms) and NOW = 480 [...]
5. Add src/filter.ts with filterRooms (test first, F1 and F2). [...] capacity exactly equal to attendees passes; one seat short fails [...] a room with only some of the selected equipment is excluded [...]
6. Add checkRoom(rooms, roomId, { start, end, now }) to booking.ts (test first, F3 and F5). [...] Tests, using ROOMS and NOW: [...]
9. Wire up when the result is computed (F5). [...] Changing the selected room recomputes automatically using those submitted times. [...]
10. Add the empty state and responsive layout (F4, AC6). [...]
```

**Problems found:** step 6 tests "using ROOMS and NOW" — the brief requires a fixed catalog inside the test file, so a change to the demo data cannot change a test result. Step 2 (message tests) and step 7 (switch App first, UI later) were more commits than the change needed.
**Changes made:** tests use their own `catalog()` (§3.3, second row); I merged the App switch and the component split into one commit; the plan in §3.2 is the result.
**Verified by:** `git log --oneline` shows the plan commit e6f1c36 before the first `app/src` change; `room.test.ts` and `filter.test.ts` import no `ROOMS`.

### 8.3 Exchange 3

**Tool and model:** Claude (a second fresh sub-session that saw only this message), Claude Opus 5.5
**Date:** 2026-12-09
**Purpose:** implementation of `filterRooms` and `checkRoom`, after the tests were written and seen failing

**Prompt:**

```text
Smart Campus Room Availability Checker (TypeScript, Vitest). I need two small functions, nothing else — no UI, no refactoring of other code.

Existing, must stay UNCHANGED (src/booking.ts):
export function canBook({ start, end, now, blocked, bookings }: { start: number; end: number; now: number; blocked: boolean; bookings: { start: number; end: number }[] }): boolean  // AC1-AC5, times in minutes after midnight

Existing src/rooms.ts:
export type Booking = { start: number; end: number };
export type Room = { id: string; name: string; capacity: number; equipment: string[]; blocked: boolean; bookings: Booking[] };

Rules:
F1 room capacity >= requested attendees.
F2 the room must contain ALL selected equipment items.
F3 a blocked room is never reported available.
F5 the availability check uses the chosen room's own bookings.
AC5 nothing may change the rooms or bookings.

Wanted:
1. src/filter.ts: export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[]
2. To add to src/booking.ts: export function checkRoom(rooms: Room[], roomId: string, request: { start: number; end: number; now: number }): boolean — finds the room by id and calls canBook with that room's blocked and bookings; an unknown id returns false.

Blocked rooms should stay in the filterRooms result (the page labels them). Give me just the two code blocks with a one-line explanation each.
```

**Output used:**

```text
export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.attendees &&
      criteria.equipment.every((item) => room.equipment.includes(item))
  );
}
[...]
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;
  return canBook({ start: request.start, end: request.end, now: request.now,
                   blocked: room.blocked, bookings: room.bookings });
```

**Problems found:** none in the logic. It said nothing about an empty "Attendees" field: `Number('')` is 0 and NaN would filter out every room, so I handle the input in `RoomFilters` (`Number(value) || 0`). I also checked that the tests would have caught a wrong version (§6.1: `some` → 4 failures, `>` → 2 failures).
**Changes made:** comments naming F1/F2/F3/F5/AC5; the `import type` placed after the file's header comment.
**Verified by:** `npx vitest run`: 38 passed (38) right after adding it (filter 8, room 11, booking 19), `npx tsc --noEmit -p .` clean, then the mutation runs in §6.1.

## 9. Checker results and known fails

| Check | Why it still fails |
| --- | --- |
| none | `python tests/check_sis.py` reports 33 PASS (run with `app/node_modules` moved out of the folder, as in a fresh clone of the PR) |

## 10. AI reflection (Task 6)

I handed this SIS to Claude Opus 5.5 as an agent with access to my repository, and my instructor allowed Claude for the reflection too. The context it built for the analysis was one message: the repository map, the abridged canBook, AC1–AC6, F1–F5, the fixed module names and the scope limits, plus "no code, no rewrite". Because of that, the first answer was a risk table pointing at real lines (nowMinutes() reading new Date(), the literal "Room A-101" in message()) instead of a new App.tsx.

Useful suggestions: keep blocked rooms in the filter result so F3 is decided only by checkRoom, and derive the result from the selected room so F5 cannot show a stale answer. Incorrect ones: replacing 120 and 1440 inside canBook with constants, which edits the function the brief freezes, and writing checkRoom tests on the demo ROOMS, which lets a data edit change a test result. Both were changed before any code was written.

What was verified: each risk was read in the week-08 files, the filter and checkRoom tests were seen failing before the code existed, the suite ran after every commit, and the screenshots came from the real build. The tests also drove decisions: the old titles used B1/B2 as booking names and clashed with the boundary IDs, and the mutation runs showed every→some breaks four tests and >= → > breaks two, so F2 and B5 really guard the rules.

Next I would start before the deadline, read every diff myself before it is committed, show the time inputs in 24-hour format, and remove the stale comment in canBook in a separate change.
