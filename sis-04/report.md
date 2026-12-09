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

<!-- Short: the catalog (how many rooms, which equipment), how the filter is chosen on the page,
     what the empty state says, what happens to an old result when the room changes. -->

(write here)

### 4.2 Demonstration

<!-- One row per screenshot in evidence/. Say what is on it: the filter values, the rooms shown,
     the room selected, the times entered and the result. -->

| Screenshot | What it shows |
| --- | --- |
| `evidence/filter-match.png` | (write here) |
| `evidence/filter-empty.png` | (write here) |
| `evidence/switch-a.png` | (write here) |
| `evidence/switch-b.png` | (write here) |
| `evidence/narrow.png` | (write here) |

## 5. Refactoring (Task 3)

<!-- The diagrams are diagrams/before.puml and diagrams/after.puml (README section 8). -->

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| `src/rooms.ts` | (write here) |
| `src/booking.ts` | (write here) |
| `src/filter.ts` | (write here) |
| (write here) | (write here) |

### 5.2 Design decisions

<!-- At least two. The alternative is what you could have done instead (often what the assistant
     proposed). The why names an AC, an F-rule, a test or a risk from 3.1. -->

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) |

### 5.3 Duplication removed

<!-- One row per duplicated location that is gone. Count what you can point at, nothing else. -->

| Before (file / function, what was repeated) | After (where it lives now) |
| --- | --- |
| (write here) | (write here) |

## 6. Automated tests (Task 4)

### 6.1 Test plan

<!-- One row per required ID. A test may carry several IDs in its title,
     e.g. test('T06 B1 AC2: exactly 120 minutes is available', …) covers B1 and AC2. -->

| ID | Test title (as in the file) | Input → expected |
| --- | --- | --- |
| AC1 | (write here) | (write here) |
| AC2 | (write here) | (write here) |
| AC3 | (write here) | (write here) |
| AC4 | (write here) | (write here) |
| AC5 | (write here) | (write here) |
| F1 | (write here) | (write here) |
| F2 | (write here) | (write here) |
| F3 | (write here) | (write here) |
| F4 | (write here) | (write here) |
| F5 | (write here) | (write here) |
| B1 | (write here) | (write here) |
| B2 | (write here) | (write here) |
| B3 | (write here) | (write here) |
| B4 | (write here) | (write here) |
| B5 | (write here) | (write here) |
| B6 | (write here) | (write here) |
| INT | (write here) | (write here) |

### 6.2 Commands

<!-- The commands exactly as you typed them, from app/. -->

```text
(paste here)
```

### 6.3 Final run

<!-- The REAL output of the full run on your final code. Every test passes, and the number of
     tests equals what your test files hold (R2). -->

```text
(paste here)
```

## 7. Quality evaluation (Task 5)

<!-- Original = your baseline commit. Final = what you submit. "How I obtained it" says how you
     measured, so someone else could repeat it: "1.1 and 6.3 runs", "counted in 5.3",
     "git ls-files app/src". Do not invent a metric. Tests: write passed/total, e.g. 19/19. -->

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | (write here) | (write here) | (write here) |
| Duplicated logic locations removed | (write here) | (write here) | (write here) |
| Code structure: modules and their responsibilities | (write here) | (write here) | (write here) |
| Remaining limitation | (write here) | (write here) | (write here) |

## 8. AI evidence appendix

<!-- At least three exchanges, one ### 8.N block each: the analysis (Task 1), the plan, and at
     least one implementation, refactoring or test exchange. Copy the block for more.
     The prompt as you sent it; the output may be cut to the part you used, with "[…]" where
     you cut. Verified by: the test, run, file or check that confirmed it — not "it looked right". -->

### 8.1 Exchange 1

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.2 Exchange 2

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

### 8.3 Exchange 3

**Tool and model:** (write here)
**Date:** (write here)
**Purpose:** (write here)

**Prompt:**

```text
(paste here)
```

**Output used:**

```text
(paste here)
```

**Problems found:** (write here)
**Changes made:** (write here)
**Verified by:** (write here)

## 9. Checker results and known fails

<!-- Every check still FAIL or ERROR in your last run of python tests/check_sis.py, and why.
     The same IDs go in submission.yml known_fails. None left? Write: none. -->

| Check | Why it still fails |
| --- | --- |
| (write here) | (write here) |

## 10. AI reflection (Task 6)

<!-- 200–300 words, your own words, no assistant. Answer all five:
     What context did you provide the AI assistant? Which generated suggestions were useful or
     incorrect? What did you personally verify? How did tests influence your engineering
     decisions? What would you improve next? -->

(write here)
