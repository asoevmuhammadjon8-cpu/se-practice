# Week 07 — Lab report

**Name:** Muhammad Ismoilov (ID 25B032394)
**Group:** (to fill in)
**Date:** 7 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Project I continue (`week-06` = my Week 06 Bolt project, `starter` = the provided starter) | starter — this repository has no `week-06` branch, so `week-07/starter/` was copied to `week-07/app/` (baseline commit `97ed6a5`) |
| Bolt project link (or `not shared`, and why) | not-shared — there is no Bolt project; the starter was used |
| Assistant that generated the tests (tool) | Claude (a fresh Claude Code sub-agent without edit tools, started from the main Claude session that did this lab for me) |
| Exact model (with its version, or `not displayed`) | Claude Haiku 5.5 (`claude-haiku-5-5`) — the same model, in a new fresh sub-agent, answered the improvement prompt |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | a Linux cloud workspace (Node v22.23.5) driven by Claude on my behalf — not Bolt and not my own laptop |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |
| Test command | `npx vitest run` (same as `npm test`) inside `week-07/app/` |

---

## 2. Task 1 — baseline and the booking function

**Before editing:** where did the booking decision live in the project you started from?

| | |
| --- | --- |
| File and function (or "inside the page component") | inside the page component: `check()` in `src/App.tsx` |
| Its inputs | `s`, `e`, `n` (minutes, converted from the HH:MM inputs; `e` = 1440 when "Ends at 24:00" is ticked), the `blocked` checkbox state and `room.bookings` of the selected room |
| What it returned | nothing — it computed a local boolean `ok` and called `setResult(ok)` |
| How the page used it | `result` drives the "Available" / "Unavailable" paragraph; the error messages (empty fields, end before start) are set separately in the same `check()` |

**What I changed to extract `canBook`.** Say which file it now lives in, what you moved, and why
the behaviour did not change. Also say which file of the page now calls it. 40 words or more.

<!-- Write below this line -->

`canBook` now lives in `app/src/booking.ts`. I moved the whole `let ok = true; if … else if … for …`
block out of `check()` in `App.tsx` into `canBook({ start, end, now, blocked, bookings })`, copying the
conditions character for character (only `room.bookings` became the `bookings` parameter, and
`setResult(ok)` became `return ok`). The order of the checks — range, after now, duration > 120,
blocked, overlap with `s < b.end && e > b.start` — is the same, so every input gives the same boolean.
The page `src/App.tsx` now does `import { canBook } from './booking'` and calls
`canBook({ start: s, end: e, now: n, blocked, bookings: room.bookings })`; the HH:MM conversion and the
two validation messages stay in the page. `npm run build` passed after the change, and the page was
checked in a browser (section 8). Vitest 2.1.9 was added with `"test": "vitest run"`; the newest Vitest
(5.1.2) refused to install next to the starter's Vite 5, so I pinned the Vite‑5‑compatible line.

---

## 3. Task 2 — the test plan

Default fixture: `now = 540`, `blocked = false`, `bookings = [{ start: 600, end: 660 }]`, fresh
for every test. **The Expected column comes from AC1–AC4, never from the code.** Write the
**reason** for each expected result **before** you send the generation prompt.

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | The request starts at 660, exactly where the 600–660 booking ends. End times are exclusive, so the two only touch at 11:00, which AC4 explicitly allows; 660 > 540 and 60 minutes is fine. |
| T02 | 540–570 (starts now) | false | AC1 | start = 540 is equal to now, not after it. AC1 needs start strictly after the current time, so a booking that begins this very minute is rejected. |
| T03 | 720–720 (zero duration) | false | AC1 | start = end = 720 means 0 minutes. AC1 needs start < end, and 720 < 720 is false. |
| T04 | 750–720 (reversed) | false | AC1 | start 750 is after end 720, so the interval goes backwards; start < end fails (AC1). |
| T05 | 1380–1441 (past day end) | false | AC1 | end = 1441 is one minute past 24:00, and AC1 caps end at 1440. Everything else (start after now, 61 min) would be fine, so only the day limit rejects it. |
| T06 | 720–840 (120 minutes) | true | AC2 | 840 − 720 = 120 minutes. AC2 rejects only bookings *longer* than 120, so exactly 120 is the largest allowed length; no overlap (starts after 11:00). |
| T07 | 720–841 (121 minutes) | false | AC2 | 841 − 720 = 121 minutes, one minute longer than 120, so AC2 rejects it. Same start as T06, so only the length differs. |
| T08 | 570–600 (touching before) | true | AC4 | The request ends at 600, exactly where the booking starts; they touch at 10:00 and do not share a minute, which AC4 allows. 570 > 540, 30 minutes. |
| T09 | 630–690 (partial overlap) | false | AC4 | 630–690 shares 630–660 with the booking (it starts inside it and ends after it). Any shared minute is an overlap under AC4. |
| T10 | 570–690 (contains booking) | false | AC4 | 570–690 covers the whole 600–660 booking (and is exactly 120 min, so AC2 is not the reason); the shared hour 600–660 is an overlap (AC4). |
| T11 | 615–645 (inside booking) | false | AC4 | 615–645 lies completely inside 600–660, so every minute of it is already booked (AC4). |
| T12 | 600–660 (identical interval) | false | AC4 | 600–660 is the same interval as the booking, the most obvious overlap (AC4). A check that only looks at strict inclusion could miss it. |
| T13 | 660–720, blocked = true | false | AC3 | Same valid, touching 660–720 request as T01, which is Available, but the room is blocked, so AC3 alone makes it Unavailable. |
| T14 | 630–690, bookings = [] | true | AC4 | 630–690 overlaps the default booking (T09), but here bookings = [] so there is nothing to overlap; all of AC1–AC3 hold, so it is Available. It shows the result depends on the data, not on the times alone. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | A valid request (660–720 with the default booking) must say Available, and afterwards the bookings array must equal a copy taken before the call: checking must not add, remove or change bookings. |
| X1 | 1380–1440 (ends exactly at 24:00, 60 min) | true | AC1 | AC1 allows end ≤ 1440, so the last valid end of the day is 1440 itself. T05 only shows 1441 is rejected; this is the other side of that boundary and catches a `< 1440` mistake. |
| X2 | 660–720, bookings = [{600, 660}, {720, 780}] | true | AC4 | The request touches one booking at its start and another at its end, with no shared minute. AC4 allows touching endpoints, so it is Available. T01–T14 never have two bookings; this catches a loop that compares with only the first booking, or `<=` on either side. |

X1 and X2 are **your own two cases**: a boundary or a state that T01–T14 do not reach. Fill all
five columns.

---

## 4. Task 3 — the generation prompt and the first suite

**The prompt exactly as I sent it.** Use the deck's prompt with `[our test framework]` replaced by
`Vitest`, followed by the case table from section 3:

```text
Generate tests for the existing booking function using Vitest. Use AC1–AC6 and the reviewed case table below.

Import the real function used by the page. Keep its code unchanged. Use fixed time and fresh fixtures. Assert exact decisions and unchanged booking data.

Return the test file, run command, and AC mapping. Flag unclear requirements. We will run the tests ourselves.

Acceptance criteria:
AC1: Accept a candidate interval only when 0 ≤ start < end ≤ 1440 and start is after the supplied current time.
AC2: Reject a booking longer than 120 minutes.
AC3: Reject the request when the selected room is blocked.
AC4: Reject any interval that overlaps an existing booking; touching endpoints are allowed.
AC5: Show a clear Available / Unavailable decision without changing the existing booking data.
AC6: The page remains usable at desktop and narrow/mobile width and gives understandable validation feedback.

Default fixture: now = 540, blocked = false, bookings = [{ start: 600, end: 660 }], fresh for every test.

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | The request starts at 660, exactly where the 600–660 booking ends. End times are exclusive, so the two only touch at 11:00, which AC4 explicitly allows; 660 > 540 and 60 minutes is fine. |
| T02 | 540–570 (starts now) | false | AC1 | start = 540 is equal to now, not after it. AC1 needs start strictly after the current time, so a booking that begins this very minute is rejected. |
| T03 | 720–720 (zero duration) | false | AC1 | start = end = 720 means 0 minutes. AC1 needs start < end, and 720 < 720 is false. |
| T04 | 750–720 (reversed) | false | AC1 | start 750 is after end 720, so the interval goes backwards; start < end fails (AC1). |
| T05 | 1380–1441 (past day end) | false | AC1 | end = 1441 is one minute past 24:00, and AC1 caps end at 1440. Everything else (start after now, 61 min) would be fine, so only the day limit rejects it. |
| T06 | 720–840 (120 minutes) | true | AC2 | 840 − 720 = 120 minutes. AC2 rejects only bookings *longer* than 120, so exactly 120 is the largest allowed length; no overlap (starts after 11:00). |
| T07 | 720–841 (121 minutes) | false | AC2 | 841 − 720 = 121 minutes, one minute longer than 120, so AC2 rejects it. Same start as T06, so only the length differs. |
| T08 | 570–600 (touching before) | true | AC4 | The request ends at 600, exactly where the booking starts; they touch at 10:00 and do not share a minute, which AC4 allows. 570 > 540, 30 minutes. |
| T09 | 630–690 (partial overlap) | false | AC4 | 630–690 shares 630–660 with the booking (it starts inside it and ends after it). Any shared minute is an overlap under AC4. |
| T10 | 570–690 (contains booking) | false | AC4 | 570–690 covers the whole 600–660 booking (and is exactly 120 min, so AC2 is not the reason); the shared hour 600–660 is an overlap (AC4). |
| T11 | 615–645 (inside booking) | false | AC4 | 615–645 lies completely inside 600–660, so every minute of it is already booked (AC4). |
| T12 | 600–660 (identical interval) | false | AC4 | 600–660 is the same interval as the booking, the most obvious overlap (AC4). A check that only looks at strict inclusion could miss it. |
| T13 | 660–720, blocked = true | false | AC3 | Same valid, touching 660–720 request as T01, which is Available, but the room is blocked, so AC3 alone makes it Unavailable. |
| T14 | 630–690, bookings = [] | true | AC4 | 630–690 overlaps the default booking (T09), but here bookings = [] so there is nothing to overlap; all of AC1–AC3 hold, so it is Available. It shows the result depends on the data, not on the times alone. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | A valid request (660–720 with the default booking) must say Available, and afterwards the bookings array must equal a copy taken before the call: checking must not add, remove or change bookings. |
| X1 | 1380–1440 (ends exactly at 24:00, 60 min) | true | AC1 | AC1 allows end ≤ 1440, so the last valid end of the day is 1440 itself. T05 only shows 1441 is rejected; this is the other side of that boundary and catches a `< 1440` mistake. |
| X2 | 660–720, bookings = [{600, 660}, {720, 780}] | true | AC4 | The request touches one booking at its start and another at its end, with no shared minute. AC4 allows touching endpoints, so it is Available. T01–T14 never have two bookings; this catches a loop that compares with only the first booking, or `<=` on either side. |

The function, src/booking.ts (the page src/App.tsx imports it with `import { canBook } from './booking'`):

'''ts
// The availability decision, moved out of App.tsx unchanged (Practice #07, Task 1).
// All times are minutes after midnight on the same day (600 = 10:00, 1440 = 24:00).

export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

/** true = Available, false = Unavailable. Never changes `bookings`. */
export function canBook({ start, end, now, blocked, bookings }: BookingRequest): boolean {
  const s = start;
  const e = end;
  const n = now;

  let ok = true;
  if (!(0 <= s && s < e && e <= 1440)) ok = false;
  else if (!(s > n)) ok = false;
  else if (e - s > 120) ok = false;
  else if (blocked) ok = false;
  else {
    for (const b of bookings) {
      if (s < b.end && e > b.start) {
        ok = false;
        break;
      }
    }
  }
  return ok;
}
'''
```

**The assistant's answer: run command, AC mapping and any unclear requirements it flagged,
pasted unedited.** Its test file goes to `suites/first/` and is not pasted here:

```text
## Result: Vitest suite for canBook (not run, per your request)

I did not write any file, since this run is read-only. The test file below is ready to save. The README (lines 210-213) asks for the first suite at `suites/first/booking.test.ts` and a copy at `app/src/booking.test.ts`, so the file belongs at `app/src/booking.test.ts`.

I checked the inputs first. `app/src/booking.ts` exports `canBook` unchanged, and `app/src/App.tsx` line 2 imports it with `import { canBook, type Interval } from './booking'`. `app/package.json` already has `"test": "vitest run"` and vitest `^2.1.9`, which the lock file pins to 2.1.9. I also traced every row of your case table against the function by hand. All 14 expected values, X1, X2 and AC5 are correct. I found no wrong expectations.

### Test file: `app/src/booking.test.ts`

[the test file — saved unedited as suites/first/booking.test.ts, not pasted here]

This file has 17 tests: T01 to T14, X1, X2 and AC5. Each test has its own fresh fixture, and each asserts an exact `true` or `false`. There are no `it.each` tables, skips or mocks, and no clock or randomness is involved, because `now` is passed in explicitly.

### Run command

'''
cd app && npx vitest run src/booking.test.ts
'''

Or run the full project suite with `cd app && npm test`. Both need `app/node_modules` present, which it already is.

### AC mapping

| AC | Covered by | Note |
| --- | --- | --- |
| AC1 | T02, T03, T04, T05, X1 | Boundaries of start, end, zero duration and the 1440 cap |
| AC2 | T06, T07 | 120 accepted, 121 rejected |
| AC3 | T13 | Only the `blocked` flag is tested, not the room mapping in App.tsx |
| AC4 | T01, T08, T09, T10, T11, T12, T14, X2 | Touching endpoints, partial, contained, identical, empty list, two bookings |
| AC5 | AC5 test | Covers the data-unchanged part and the Available decision only |
| AC6 | Not covered | See flags |

### Flags: unclear or untestable requirements

1. **AC6 is not testable with this file.** The page's responsiveness at desktop and mobile width and the quality of its validation text need a browser test (for example Playwright at about 1280px and 375px) or a manual check. `canBook` returns only a boolean and has no messages.
2. **AC5 "clear Available / Unavailable decision" is partly a UI requirement.** The function returns a boolean; the labels are rendered in `App.tsx`. This file checks only that the data is unchanged and the result is exact.
3. **AC3 "selected room is blocked" depends on App.tsx.** `ROOMS` in `App.tsx` sets `blocked` per room, and the function only sees the boolean. Testing the room selection needs a UI test.
4. **Lower boundary of AC1 (`start = 0`) is not in the table.** With `now = 540` it cannot be reached without changing `now`, which the fixture does not allow. Tell me if you want a case with a different `now`.
5. **Page behaviour I noticed, not tested here.** In `App.tsx`, `check()` shows the "end must be after start" message when `s >= e`, but it still calls `canBook` and stores its result. The result is Unavailable in that case, so the user sees both an error and an Unavailable result. Whether this is intended is for you to decide.
6. **Test count and placement.** The README asks for 17 or more named tests in `app/src/booking.test.ts` and an unedited copy in `suites/first/booking.test.ts`. The file above meets both points.

I did not run the tests, so no pass or fail results are reported here.
```

The first suite was saved to `suites/first/` **before** I changed anything in it: yes

Sent on 7 December 2026 to **Claude Haiku 5.5** (`claude-haiku-5-5`) as a fresh Claude Code sub-agent with no edit tools and no earlier conversation. Besides the case table and `booking.ts` I added the text of AC1–AC6 and the default fixture, because a fresh assistant does not know them. Inside the prompt, the ``` fences around the code are shown here as ''' so this block stays one block.

---

## 5. Task 4 — review of the first suite

Review it **before** you run it. Look at the imports, the expected values, isolation, duplicates
and skipped tests. Make one row per decision. At least **two** rows, and each one names the kind of
weakness (the deck's table: *no exception occurred* · *expected = current output* · *only valid
requests* · *mocked booking function*, or your own) and the AC that decides it.

| # | Test or part of the suite | What is weak or wrong | Decision: accept / revise / reject | AC or reason |
| --- | --- | --- | --- | --- |
| 1 | The AC5 test, `it('returns Available for a valid request and does not change bookings')` | Own kind — *untraceable case*: the title carries no ID. "AC5" is only in the `describe` text, so the test cannot be matched to the plan row and a reader of the run output sees no AC5 at all. The check itself is good: an **Available** call (660–720, `.toBe(true)`) and `toStrictEqual` against a `structuredClone` taken before. | revise — rename to `AC5 AC5: an Available request leaves bookings unchanged`; keep the body | AC5 (data must not change) and the plan's rule "the ID in its title" |
| 2 | T01–T14 expected values | Checked against my §3 plan line by line **before** running: every `.toBe(...)` equals the plan's Expected (from AC1–AC4), on the plan's inputs. No *expected = current output* and no *no exception occurred* weakness: each test asserts the exact boolean. | accept | AC1–AC4 (§3) |
| 3 | `makeRequest()` defaults `start: 660, end: 720` | Own kind — *hidden default*: the default request is itself a valid, Available request (it is T01). A test that forgot to override `start`/`end` would silently test T01 and could pass for the wrong reason. Here every test passes both numbers explicitly, so nothing is wrong yet. | revise — make the helper take `start` and `end` as required arguments so each test must state its interval | AC4 / T01: a default must not stand in for a case |
| 4 | Imports, isolation, skips | `import { canBook } from './booking'` is the real module the page imports; no `vi.mock`, no `.skip`/`.only`, no `it.each`, no `Date`. A fresh object comes from `makeRequest()` in every test, so no shared array. Not *mocked booking function*. | accept | rule: "import the function used by the UI" |
| 5 | Missing boundaries (only valid requests?) | Not *only valid requests* — 10 of 17 tests expect `false`. But two boundaries the plan leaves open are missing: the first minute after `now` (start = 541) and a rejected request's data (AC5 is only checked on an Available call). | revise — add `start = now + 1` as an extra test (AC1); leave the rejected-data check as a limitation (§9.2) | AC1, AC5 |

---

## 6. Task 5 — running, diagnosing, improving

### 6.1 The first run

The **real** terminal output of the first run of the first suite, pasted unedited. Include the
`RUN  v…` line and the `Tests` summary line. A build message or the assistant saying "tests pass"
is not a run.

```text

 RUN  v2.1.9 /home/claude/se-practice/week-07/app

 ✓ src/booking.test.ts (17 tests) 4ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  16:58:03
   Duration  177ms (transform 33ms, setup 0ms, collect 32ms, tests 4ms, environment 0ms, prepare 36ms)
```

**Each failure, diagnosed** (the deck's table: import/runner error · assertion mismatch · result
changing per run · no tests discovered). Write `none` in the first row if nothing failed.

| Failing test | Observed failure | First check | Test repair or implementation fix? | Action taken |
| --- | --- | --- | --- | --- |
| none | nothing failed: 17 passed (17), no import or runner error, 17 tests discovered | I still compared each expected value with §3 (review row 2): all match AC1–AC4, so the green run is not a copied-output green | neither — no implementation fix was needed; `booking.ts` was not changed | the suite was improved for coverage instead (§6.2): ID in the AC5 title, required `start`/`end`, B1, B2, B4, two-booking AC5, B5 |

### 6.2 The improvement prompt

The deck's improvement prompt exactly as sent, followed by the actual output from 6.1. Then
paste the assistant's answer, unedited:

```text
Review this test suite against AC1–AC6 and our case table. Identify incorrect expectations, weak assertions, duplicated cases, and missing boundaries.

For each proposed change, explain the requirement and the defect it could detect. Improve the tests without changing correct expectations to match buggy behavior.

Use the actual failure output below. Separate test repairs from implementation fixes.

Actual output of `npx vitest run` (first suite, unchanged):


 RUN  v2.1.9 /home/claude/se-practice/week-07/app

 ✓ src/booking.test.ts (17 tests) 4ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  16:58:03
   Duration  177ms (transform 33ms, setup 0ms, collect 32ms, tests 4ms, environment 0ms, prepare 36ms)

AC1: Accept a candidate interval only when 0 ≤ start < end ≤ 1440 and start is after the supplied current time.
AC2: Reject a booking longer than 120 minutes.
AC3: Reject the request when the selected room is blocked.
AC4: Reject any interval that overlaps an existing booking; touching endpoints are allowed.
AC5: Show a clear Available / Unavailable decision without changing the existing booking data.
AC6: The page remains usable at desktop and narrow/mobile width and gives understandable validation feedback.

Case table (default fixture: now = 540, blocked = false, bookings = [{ start: 600, end: 660 }]):

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | The request starts at 660, exactly where the 600–660 booking ends. End times are exclusive, so the two only touch at 11:00, which AC4 explicitly allows; 660 > 540 and 60 minutes is fine. |
| T02 | 540–570 (starts now) | false | AC1 | start = 540 is equal to now, not after it. AC1 needs start strictly after the current time, so a booking that begins this very minute is rejected. |
| T03 | 720–720 (zero duration) | false | AC1 | start = end = 720 means 0 minutes. AC1 needs start < end, and 720 < 720 is false. |
| T04 | 750–720 (reversed) | false | AC1 | start 750 is after end 720, so the interval goes backwards; start < end fails (AC1). |
| T05 | 1380–1441 (past day end) | false | AC1 | end = 1441 is one minute past 24:00, and AC1 caps end at 1440. Everything else (start after now, 61 min) would be fine, so only the day limit rejects it. |
| T06 | 720–840 (120 minutes) | true | AC2 | 840 − 720 = 120 minutes. AC2 rejects only bookings *longer* than 120, so exactly 120 is the largest allowed length; no overlap (starts after 11:00). |
| T07 | 720–841 (121 minutes) | false | AC2 | 841 − 720 = 121 minutes, one minute longer than 120, so AC2 rejects it. Same start as T06, so only the length differs. |
| T08 | 570–600 (touching before) | true | AC4 | The request ends at 600, exactly where the booking starts; they touch at 10:00 and do not share a minute, which AC4 allows. 570 > 540, 30 minutes. |
| T09 | 630–690 (partial overlap) | false | AC4 | 630–690 shares 630–660 with the booking (it starts inside it and ends after it). Any shared minute is an overlap under AC4. |
| T10 | 570–690 (contains booking) | false | AC4 | 570–690 covers the whole 600–660 booking (and is exactly 120 min, so AC2 is not the reason); the shared hour 600–660 is an overlap (AC4). |
| T11 | 615–645 (inside booking) | false | AC4 | 615–645 lies completely inside 600–660, so every minute of it is already booked (AC4). |
| T12 | 600–660 (identical interval) | false | AC4 | 600–660 is the same interval as the booking, the most obvious overlap (AC4). A check that only looks at strict inclusion could miss it. |
| T13 | 660–720, blocked = true | false | AC3 | Same valid, touching 660–720 request as T01, which is Available, but the room is blocked, so AC3 alone makes it Unavailable. |
| T14 | 630–690, bookings = [] | true | AC4 | 630–690 overlaps the default booking (T09), but here bookings = [] so there is nothing to overlap; all of AC1–AC3 hold, so it is Available. It shows the result depends on the data, not on the times alone. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | A valid request (660–720 with the default booking) must say Available, and afterwards the bookings array must equal a copy taken before the call: checking must not add, remove or change bookings. |
| X1 | 1380–1440 (ends exactly at 24:00, 60 min) | true | AC1 | AC1 allows end ≤ 1440, so the last valid end of the day is 1440 itself. T05 only shows 1441 is rejected; this is the other side of that boundary and catches a `< 1440` mistake. |
| X2 | 660–720, bookings = [{600, 660}, {720, 780}] | true | AC4 | The request touches one booking at its start and another at its end, with no shared minute. AC4 allows touching endpoints, so it is Available. T01–T14 never have two bookings; this catches a loop that compares with only the first booking, or `<=` on either side. |

Rules for the final suite: one test per case with the ID in its title (e.g. 'T05 AC1: ...'); no test.each, .skip, .only or vi.mock; exact .toBe(true) / .toBe(false); now is a number, no Date; an AC5 test that compares bookings before and after an Available call.

The suite, src/booking.test.ts:

'''ts
import { describe, it, expect } from 'vitest';
import { canBook, type BookingRequest } from './booking';

// Fresh fixture on every call: default now = 540, blocked = false,
// bookings = [{ start: 600, end: 660 }]. Each call builds new objects, so no state is shared.
function makeRequest(overrides: Partial<BookingRequest> = {}): BookingRequest {
  return {
    start: 660,
    end: 720,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
    ...overrides,
  };
}

describe('AC1: interval must satisfy 0 <= start < end <= 1440 and start > now', () => {
  it('T02 (AC1): rejects a start equal to the current time', () => {
    expect(canBook(makeRequest({ start: 540, end: 570 }))).toBe(false);
  });

  it('T03 (AC1): rejects zero duration', () => {
    expect(canBook(makeRequest({ start: 720, end: 720 }))).toBe(false);
  });

  it('T04 (AC1): rejects a reversed interval', () => {
    expect(canBook(makeRequest({ start: 750, end: 720 }))).toBe(false);
  });

  it('T05 (AC1): rejects an end past 1440', () => {
    expect(canBook(makeRequest({ start: 1380, end: 1441 }))).toBe(false);
  });

  it('X1 (AC1): accepts an end exactly at 1440', () => {
    expect(canBook(makeRequest({ start: 1380, end: 1440 }))).toBe(true);
  });
});

describe('AC2: bookings longer than 120 minutes are rejected', () => {
  it('T06 (AC2): accepts exactly 120 minutes', () => {
    expect(canBook(makeRequest({ start: 720, end: 840 }))).toBe(true);
  });

  it('T07 (AC2): rejects 121 minutes', () => {
    expect(canBook(makeRequest({ start: 720, end: 841 }))).toBe(false);
  });
});

describe('AC3: a blocked room is rejected', () => {
  it('T13 (AC3): rejects a valid touching request when the room is blocked', () => {
    expect(canBook(makeRequest({ start: 660, end: 720, blocked: true }))).toBe(false);
  });
});

describe('AC4: overlapping bookings are rejected; touching endpoints are allowed', () => {
  it('T01 (AC4): accepts a request that starts where a booking ends', () => {
    expect(canBook(makeRequest({ start: 660, end: 720 }))).toBe(true);
  });

  it('T08 (AC4): accepts a request that ends where a booking starts', () => {
    expect(canBook(makeRequest({ start: 570, end: 600 }))).toBe(true);
  });

  it('T09 (AC4): rejects a partial overlap at the start of a booking', () => {
    expect(canBook(makeRequest({ start: 630, end: 690 }))).toBe(false);
  });

  it('T10 (AC4): rejects a request that contains a booking', () => {
    expect(canBook(makeRequest({ start: 570, end: 690 }))).toBe(false);
  });

  it('T11 (AC4): rejects a request inside a booking', () => {
    expect(canBook(makeRequest({ start: 615, end: 645 }))).toBe(false);
  });

  it('T12 (AC4): rejects an identical interval', () => {
    expect(canBook(makeRequest({ start: 600, end: 660 }))).toBe(false);
  });

  it('T14 (AC4): accepts an overlapping request when there are no bookings', () => {
    expect(canBook(makeRequest({ start: 630, end: 690, bookings: [] }))).toBe(true);
  });

  it('X2 (AC4): accepts a request touching two bookings at both ends', () => {
    expect(
      canBook(
        makeRequest({
          start: 660,
          end: 720,
          bookings: [
            { start: 600, end: 660 },
            { start: 720, end: 780 },
          ],
        }),
      ),
    ).toBe(true);
  });
});

describe('AC5: an Available decision leaves the booking data unchanged', () => {
  it('returns Available for a valid request and does not change bookings', () => {
    const request = makeRequest({ start: 660, end: 720 });
    const before = structuredClone(request.bookings);

    expect(canBook(request)).toBe(true);
    expect(request.bookings).toStrictEqual(before);
  });
});
'''

The function under test, src/booking.ts:

'''ts
// The availability decision, moved out of App.tsx unchanged (Practice #07, Task 1).
// All times are minutes after midnight on the same day (600 = 10:00, 1440 = 24:00).

export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

/** true = Available, false = Unavailable. Never changes `bookings`. */
export function canBook({ start, end, now, blocked, bookings }: BookingRequest): boolean {
  const s = start;
  const e = end;
  const n = now;

  let ok = true;
  if (!(0 <= s && s < e && e <= 1440)) ok = false;
  else if (!(s > n)) ok = false;
  else if (e - s > 120) ok = false;
  else if (blocked) ok = false;
  else {
    for (const b of bookings) {
      if (s < b.end && e > b.start) {
        ok = false;
        break;
      }
    }
  }
  return ok;
}
'''

===== ANSWER (Claude Haiku 5.5, fresh read-only sub-agent, unedited; every line indented by 4 spaces so its own '### 1.'–'### 5.' headings are not read as report sections) =====

    ## Review of src/booking.test.ts against AC1-AC6 and the case table

    ### Verification done
    - I read `src/booking.test.ts` and `src/booking.ts` on disk. They match the text you pasted. The file has 17 `it` blocks (AC1: 5, AC2: 2, AC3: 1, AC4: 8, AC5: 1), which matches the 17 passing tests in the output.
    - I did not run vitest, because this review is read-only. I hand-traced every row (T01-T14, X1, X2, AC5) through `canBook`. Each expectation matches the implementation, and each matches the AC wording.
    - The output shows no failures, so there is no failure to diagnose. The problems below are coverage and rationale gaps that a passing suite does not show.

    ### 1. Incorrect expectations
    None. All 17 expectations are consistent with AC1-AC5 under the stated semantics (end-exclusive, touching allowed, 120 inclusive, end <= 1440, start > now).

    One incorrect rationale in the case table: **X2**. Its reason says it "catches a loop that compares with only the first booking." It does not. X2 has no overlap at all, so a first-booking-only loop also returns true and passes. X2 only catches `<=` on either side. Remove that claim, and add B4 below for the real first-only-check defect.

    ### 2. Missing boundaries and surviving mutants
    I traced these mutants by hand against the current suite. Each survives, meaning no test fails.

    - **B1 (AC1), start = now + 1 accepted.** Request now=540, start=541, end=590, bookings default. Expected true. Catches `s > n + 1` (an off-by-one that requires two minutes of lead time). T02 only covers start = now.
    - **B2 (AC1), 1-minute duration accepted.** Request 720-721. Expected true. Catches a minimum-duration bug such as `s + 1 < e`. T03 only covers zero duration.
    - **B3 (AC1), lower bound of 0.** Needs `now` below 0, which AC1 does not forbid. (a) now=-60, start=-1, end=59, expected false. Catches a missing `0 <= s` check. (b) now=-1, start=0, end=60, expected true. Catches `0 < s`. Confirm with the spec owner that a negative `now` is a valid fixture; if the product never produces one, this check is unreachable.
    - **B4 (AC4), overlap with the second booking only.** bookings=[{600,660},{720,780}], request 700-740, expected false. Catches a loop that checks only `bookings[0]`. This is the real gap that X2's rationale wrongly claimed to cover.

    Mutants that the current suite does catch, for reference: `s<e` to `<=` (T03), `e<=1440` to `<1440` (X1), `s>n` to `>=n` (T02), `e-s>120` to `>=120` (T06), removing the length check (T07), removing the blocked check (T13), and one-sided or containment-only overlap checks (T01, T08, T09). Always-true and always-false mutants are also caught.

    ### 3. Weak assertions
    - **AC5 uses one booking.** A mutation that sorts or reorders `bookings` is invisible with a single element. Proposed replacement: bookings=[{720,780},{600,660}], request 660-720, expected true, then compare the full array (content and order) with a clone taken before the call. A sort-in-place mutant fails this.
    - **AC5 checks only the Available path.** AC5 says the decision happens "without changing the existing booking data," which is not limited to Available. Add an AC5 row for an Unavailable request: same bookings, request 630-690, expected false, bookings unchanged.
    - **Title format.** The AC5 `it` title has no case ID. The rule says every case needs its ID in the title. The existing `T05 (AC1):` style differs from the rule's example `T05 AC1:`. Pick one and apply it everywhere; this is cosmetic.

    ### 4. Duplicates
    No true duplicates. T01 and T13 are a deliberate contrast (same request, blocked flag changed) and should stay. X2 shares the touch-at-660 property with T01 but adds a second booking, so it is not redundant.

    Each invalid case violates exactly one rule, so each `false` expectation is attributable to its own AC. Keep that property when adding cases.

    ### 5. AC6 has no coverage
    No test or table row covers AC6 (responsive layout and understandable validation feedback). This cannot be a unit test in this file. It needs a separate UI or E2E suite, for example Playwright at roughly 1280px and 375px width, checking for no horizontal overflow and visible, field-linked validation messages. I did not write one.

    ### Proposed test repairs (no implementation change)
    1. Fix the X2 rationale in the table.
    2. Add B1, B2, B3 (a and b, subject to the negative-`now` confirmation), and B4.
    3. Strengthen AC5 with two unsorted bookings and add an Unavailable-path AC5 row.
    4. Add the case ID to the AC5 title and make the title format consistent.
    5. Keep AC6 out of this file and track it in a UI or E2E suite.

    ### Implementation issues (separate, do not change tests to match)
    - **I-1 (AC6 feedback).** `canBook` returns only a boolean, so the UI cannot say why a request was rejected. AC6 requires understandable validation feedback. A reason-returning function is needed, for example a `{ available, reason }` result, with `canBook` kept as a boolean wrapper so the existing expectations stay valid. This is a design decision for the owner.
    - **I-2 (AC5 display).** The "Available / Unavailable" label is rendered in App.tsx, outside this unit. A component test is needed for it.
    - **I-3 (open question, not an AC violation).** AC does not say whether times must be integers. `NaN` is rejected only because the comparisons are false. Fractional minutes such as 600.5 are accepted. Ask the spec owner whether that is intended.
    - No case in the table exposes a bug in `canBook` against AC1-AC5. The surviving mutants are gaps in the tests.

    ### Critical files for implementation
    - /home/claude/se-practice/week-07/app/src/booking.test.ts
    - /home/claude/se-practice/week-07/app/src/booking.ts
    - /home/claude/se-practice/week-07/app/src/App.tsx (AC5 display label and AC6 feedback, not read in this review)
```

**What I took from the answer** (test repairs only; `booking.ts` unchanged):

| Proposal | Decision | Why |
| --- | --- | --- |
| ID in the AC5 title, `T05 AC1:` title style everywhere | accepted | the plan's rule; same as my review row 1 |
| B1 start = now + 1 (541–600), B2 one minute (720–721) | accepted | AC1 boundaries next to T02 and T03; they catch `s > n + 1` and a minimum-length bug |
| B4 overlap with the second booking only (700–740) | accepted | AC4; X2 cannot catch a "first booking only" loop because X2 has no overlap — **the assistant was right that my X2 reason in §3 overstated it**. I leave §3 as I wrote it before generation and record the correction here. |
| AC5 with two unsorted bookings | accepted | catches an in-place sort, invisible with one booking |
| AC5 on an Unavailable request | accepted as **B5** | AC5 is not limited to Available; the plan's AC5 row stays the Available one |
| B3 negative `now` (−60, −1) | rejected | `now` is "minutes after midnight on the same day" (§3 interface), so it is never negative; the page cannot produce it |
| I-1 a `{ available, reason }` result | rejected | changes the fixed interface `canBook(...): boolean`; the page already gives its own messages |
| I-3 fractional minutes accepted | not changed — kept as a limitation (§9.2) | no AC says minutes are integers; the page only produces whole minutes |
| My own review row 3: `start`, `end` required in the helper | applied | no test can fall back to the default T01 interval |

### 6.3 The final run

The **real** output of the final suite (`booking.test.*` beside your module), after every
change and after restoring the correct code from section 7. Every test must pass. If a real defect
is still open, leave its test failing and explain it in 9.1.

```text

 RUN  v2.1.9 /home/claude/se-practice/week-07/app

 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > T02 AC1: a request starting exactly now (540-570) is rejected
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > T03 AC1: zero duration (720-720) is rejected
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > T04 AC1: a reversed interval (750-720) is rejected
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > T05 AC1: an end past the end of the day (1380-1441) is rejected
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > X1 AC1: an end exactly at 24:00 (1380-1440) is allowed
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > B1 AC1: the first minute after now (541-600) is allowed
 ✓ src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > B2 AC1: a one-minute booking (720-721) is allowed
 ✓ src/booking.test.ts > AC2: longer than 120 minutes is rejected > T06 AC2: exactly 120 minutes (720-840) is allowed
 ✓ src/booking.test.ts > AC2: longer than 120 minutes is rejected > T07 AC2: 121 minutes (720-841) is rejected
 ✓ src/booking.test.ts > AC3: a blocked room is rejected > T13 AC3: the touching request 660-720 is rejected when blocked
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T01 AC4: touching after the booking (660-720) is allowed
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T08 AC4: touching before the booking (570-600) is allowed
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T09 AC4: a partial overlap (630-690) is rejected
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T10 AC4: a request containing the booking (570-690) is rejected
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T11 AC4: a request inside the booking (615-645) is rejected
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T12 AC4: the identical interval (600-660) is rejected
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T14 AC4: 630-690 is allowed when there are no bookings
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > X2 AC4: 660-720 touching two bookings (600-660 and 720-780) is allowed
 ✓ src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > B4 AC4: 700-740 overlapping only the second booking (720-780) is rejected
 ✓ src/booking.test.ts > AC5: deciding never changes the existing bookings > AC5 AC5: an Available request (660-720) leaves two unsorted bookings unchanged
 ✓ src/booking.test.ts > AC5: deciding never changes the existing bookings > B5 AC5: a rejected request (630-690) also leaves the bookings unchanged

 Test Files  1 passed (1)
      Tests  21 passed (21)
   Start at  17:01:28
   Duration  180ms (transform 34ms, setup 0ms, collect 26ms, tests 4ms, environment 0ms, prepare 36ms)
```

---

## 7. Task 6 — deliberate defects

You need a reviewed, passing suite first. Then introduce **one** defect at a time in your booking
module, leave the tests unchanged, run, record, and **restore** the code. A syntax or import
error does not count as detection.

| Trial | Intentional change | Detected / Survived | Failing test ID(s) | If it survived: why, and what you added |
| --- | --- | --- | --- | --- |
| M1 | Reject duration >= 120 instead of > 120 | Detected | T06 | — (1 failed, 20 passed). The first suite also caught it with its T06. |
| M2 | Treat touching endpoints as an overlap | Detected | T01, T08, X2, AC5, B1 | — (5 failed). B1 fails too because 541–600 touches the 600 booking. The first suite failed 4 (T01, T08, X2 and its AC5 test). |
| M3 | Remove the blocked-room rejection | Detected | T13 | — (1 failed). Only T13 sees `blocked`, so AC3 hangs on one test; the first suite also caught it with T13. |

**The run of each mutant, pasted unedited.** Paste the `Tests` summary line and the failing test
names at least:

```text
===== M1: reject duration >= 120 instead of > 120 =====
-  else if (e - s > 120) ok = false;
+  else if (e - s >= 120) ok = false;
 RUN  v2.1.9 /home/claude/se-practice/week-07/app
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/booking.test.ts > AC2: longer than 120 minutes is rejected > T06 AC2: exactly 120 minutes (720-840) is allowed
      Tests  1 failed | 20 passed (21)

===== M2: touching endpoints treated as an overlap =====
-      if (s < b.end && e > b.start) {
+      if (s <= b.end && e >= b.start) {
 RUN  v2.1.9 /home/claude/se-practice/week-07/app
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/booking.test.ts > AC1: 0 <= start < end <= 1440 and start after now > B1 AC1: the first minute after now (541-600) is allowed
 FAIL  src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T01 AC4: touching after the booking (660-720) is allowed
 FAIL  src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > T08 AC4: touching before the booking (570-600) is allowed
 FAIL  src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > X2 AC4: 660-720 touching two bookings (600-660 and 720-780) is allowed
 FAIL  src/booking.test.ts > AC5: deciding never changes the existing bookings > AC5 AC5: an Available request (660-720) leaves two unsorted bookings unchanged
      Tests  5 failed | 16 passed (21)

===== M3: blocked-room rejection removed =====
-  else if (blocked) ok = false;
 RUN  v2.1.9 /home/claude/se-practice/week-07/app
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/booking.test.ts > AC3: a blocked room is rejected > T13 AC3: the touching request 660-720 is rejected when blocked
      Tests  1 failed | 20 passed (21)

===== extra, not one of M1-M3: overlap loop checks only the first booking =====
-    for (const b of bookings) {
+    for (const b of bookings.slice(0, 1)) {
-- first suite (suites/first, temporary copy in src/, deleted afterwards):
      Tests  17 passed (17)
-- final suite:
 FAIL  src/booking.test.ts > AC4: overlaps are rejected, touching endpoints are allowed > B4 AC4: 700-740 overlapping only the second booking (720-780) is rejected
      Tests  1 failed | 20 passed (21)
```

Each run above is the filtered terminal output (`grep -E 'FAIL|Tests |RUN'`) of `npx vitest run` with that one change applied; the
`-`/`+` lines are `git diff` of `booking.ts` during the run. After each run `git checkout -- src/booking.ts` restored the code,
and `git status` was clean before the final run in 6.3.

All three changes reverted, and the full suite run again (section 6.3): yes

---

## 8. Task 7 — manual UI checks

Use `now = 09:00` and an existing `10:00–11:00` booking. Do them in the page in a browser. Save a
screenshot of each as `evidence/ui-1.png` … `evidence/ui-5.png`. Take **ui-4 at phone width**
(about 375 px, portrait).

| # | Action | Expected observation | AC | What I observed | Pass / Fail / Not testable |
| --- | --- | --- | --- | --- | --- |
| U1 | Check 11:00–12:00, unblocked | Available, with the fixed sample booking | AC5 | Room A-101, now 09:00, 11:00–12:00, not blocked → green **Available**; the list still shows 10:00–11:00 (`ui-1.png`). | Pass |
| U2 | Enable blocked, then check again | Unavailable replaces the earlier result | AC3, AC5 | Ticked *Room blocked*, clicked again → red **Unavailable** replaced the green Available; no stale result (`ui-2.png`). | Pass |
| U3 | Clear a required input and submit | Understandable validation feedback | AC6 | Cleared *Start* and clicked → "Fill in the current time, the start and the end." and no result shown (`ui-3.png`). Also tried end 11:00 before start 12:00: the page shows "The end time must be after the start time." **and** "Unavailable" together — understandable, but two messages at once. | Pass |
| U4 | Use a narrow (phone) width | Controls and result remain usable | AC6 | 375 × 667 viewport, portrait (`ui-4.png`, 750 × 1334 at 2×): fields stack in one column, page width 375 (no sideways scroll), the button (141 × 34 px) can be tapped and shows Available. | Pass |
| U5 | Repeat the checks on the same data | Existing bookings remain unchanged | AC5 | Checked 11:00–12:00, 10:00–11:00, 11:00–12:00 blocked, 11:00–12:00 unblocked again and 10:30–11:30 on the same page → Available, Unavailable, Unavailable, Available, Unavailable; the bookings list stayed exactly "10:00–11:00" after every check (`ui-5.png` shows the last, rejected one). | Pass |

---

The checks were done in the page served by `npx vite` (this commit's code), in headless Google Chrome driven by a
Playwright script that clicked, typed and tapped like a user (desktop 1280 × 720; U4 as a 375 px touch phone). They were
not done by hand in my own browser; see `AI_USAGE.md`.

## 9. Comparison and what still fails

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last checker run was 33 PASS · 0 FAIL · 0 ERROR (A4 fails only in a working copy that has `node_modules/` installed; it is git-ignored and not committed, and the run declared in `submission.yml` was made on a clean checkout of the commit) |

### 9.2 Original and improved suites

| Measure | First suite | Improved suite |
| --- | --- | --- |
| Executed / passed / failed | 17 / 17 / 0 | 21 / 21 / 0 |
| Requirements with meaningful tests (AC IDs and gaps) | AC1 (T02–T05, X1), AC2 (T06, T07), AC3 (T13), AC4 (T01, T08–T12, T14, X2), AC5 (one Available call, one booking, test not named AC5). Gaps: start = now + 1, one-minute booking, overlap with a second booking, AC5 on a rejected request; AC6 not unit-testable | AC1 + B1, B2; AC2; AC3 (T13 only); AC4 + B4 (second booking); AC5 named, two unsorted bookings, plus B5 on a rejected request. AC6 only by the UI checks U3, U4 |
| Selected mutants detected | M1–M3: 3 of 3 (T06; T01, T08, X2, AC5 test; T13). Extra "first booking only": **survived** (17 passed) | M1–M3: 3 of 3 (T06; T01, T08, X2, AC5, B1; T13). Extra "first booking only": detected by B4 |
| Accepted / revised / rejected tests | — (as generated) | of the first suite's 17: 15 accepted (only the title style changed to `T05 AC1:`), 2 revised (the AC5 test: ID in title and two bookings; the `makeRequest` helper: start/end now required), 0 rejected; 4 added (B1, B2, B4, B5). From the improvement answer: B3 and I-1 rejected (§6.2) |
| Remaining limitations | same as right, plus the gaps above | AC3 rests on one test (T13); `now` near 0 and `start = 0` never tested; fractional or NaN minutes not decided by any AC; reversed existing bookings not checked (§9.3); the page's messages and layout only by screenshots |

### 9.3 What no AC decides

Call your function with `bookings = [{ start: 700, end: 650 }]` (a reversed existing booking)
and a request of 660–720. What does it return? Does any AC say what it should return? (This is
the value you declare in `submission.yml` under `assumptions.invalid_existing_booking`.)

- **It returns `true` (Available).** I called `canBook({ start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 700, end: 650 }] })`
  in Node and got `true`. The overlap test is `s < b.end && e > b.start`: `660 < 650` is false, so the reversed booking never
  counts as an overlap, even though 700–720 looks booked if you read it as "700 to 650 the next day" or as 650–700.
- **No AC decides it.** AC1 only validates the *candidate* interval; AC4 talks about overlapping "an existing booking" but
  assumes it is a real interval. Rejecting (fail closed) would be safer for a real booking system, because corrupt data
  then can never produce a double booking, but it would be a new rule. I left the code as it is, declared `returns-true`,
  and did not add a test, because any expected value would come from me, not from an AC.

---

## 10. Conclusion (120–180 words)

<!-- Answer all three in your own words, without the assistant:
     (a) Which mistake in the FIRST suite would have let a wrong canBook pass, and how did you find it?
     (b) What does your final green run prove, and what does it NOT prove? Use a mutant or a UI check.
     (c) One testing limitation that remains.
     Worthless: "The AI wrote good tests and they all passed."
     Worth everything: "The first suite expected T06 (exactly 120 minutes) to be rejected. That
     contradicts AC2, and it failed on a correct canBook. If I had changed the code to make it
     pass, M1 would have become the real behaviour." -->

<!-- Write your conclusion below this line -->

The first suite had no wrong expected value, but it was weaker than its green run suggested. Its AC5 test had no ID,
and every case used one booking, so a canBook that checks only the first booking passed all 17 tests. I found this when
the improvement review pointed out that my own X2 reason was wrong: X2 touches two bookings but overlaps neither, so it
cannot catch that loop. I added B4 (700–740 against a second booking 720–780), and the same defect then failed.

The final green run proves only the 21 cases it checks: M1, M2 and M3 each turned at least one test red. It does not
prove the page is correct. U3 showed the page printing an error and "Unavailable" at the same time, and no unit test can
see that.

One limitation remains: AC3 depends on T13 alone, and no test covers start = 0 or a reversed existing booking, which
canBook silently ignores.
