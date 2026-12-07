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
| Assistant that generated the tests (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | a Linux cloud workspace (Node v22.23.5) driven by Claude on my behalf — not Bolt and not my own laptop |
| Vitest version (the `RUN  v…` line of a run) | |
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
| 1 | | | accept / revise / reject | |
| 2 | | | accept / revise / reject | |

---

## 6. Task 5 — running, diagnosing, improving

### 6.1 The first run

The **real** terminal output of the first run of the first suite, pasted unedited. Include the
`RUN  v…` line and the `Tests` summary line. A build message or the assistant saying "tests pass"
is not a run.

```text
(paste here)
```

**Each failure, diagnosed** (the deck's table: import/runner error · assertion mismatch · result
changing per run · no tests discovered). Write `none` in the first row if nothing failed.

| Failing test | Observed failure | First check | Test repair or implementation fix? | Action taken |
| --- | --- | --- | --- | --- |
| | | | | |

### 6.2 The improvement prompt

The deck's improvement prompt exactly as sent, followed by the actual output from 6.1. Then
paste the assistant's answer, unedited:

```text
(paste here)
```

### 6.3 The final run

The **real** output of the final suite (`booking.test.*` beside your module), after every
change and after restoring the correct code from section 7. Every test must pass. If a real defect
is still open, leave its test failing and explain it in 9.1.

```text
(paste here)
```

---

## 7. Task 6 — deliberate defects

You need a reviewed, passing suite first. Then introduce **one** defect at a time in your booking
module, leave the tests unchanged, run, record, and **restore** the code. A syntax or import
error does not count as detection.

| Trial | Intentional change | Detected / Survived | Failing test ID(s) | If it survived: why, and what you added |
| --- | --- | --- | --- | --- |
| M1 | Reject duration >= 120 instead of > 120 | Detected / Survived | | |
| M2 | Treat touching endpoints as an overlap | Detected / Survived | | |
| M3 | Remove the blocked-room rejection | Detected / Survived | | |

**The run of each mutant, pasted unedited.** Paste the `Tests` summary line and the failing test
names at least:

```text
(paste here)
```

All three changes reverted, and the full suite run again (section 6.3): yes / no

---

## 8. Task 7 — manual UI checks

Use `now = 09:00` and an existing `10:00–11:00` booking. Do them in the page in a browser. Save a
screenshot of each as `evidence/ui-1.png` … `evidence/ui-5.png`. Take **ui-4 at phone width**
(about 375 px, portrait).

| # | Action | Expected observation | AC | What I observed | Pass / Fail / Not testable |
| --- | --- | --- | --- | --- | --- |
| U1 | Check 11:00–12:00, unblocked | Available, with the fixed sample booking | AC5 | | Pass / Fail / Not testable |
| U2 | Enable blocked, then check again | Unavailable replaces the earlier result | AC3, AC5 | | Pass / Fail / Not testable |
| U3 | Clear a required input and submit | Understandable validation feedback | AC6 | | Pass / Fail / Not testable |
| U4 | Use a narrow (phone) width | Controls and result remain usable | AC6 | | Pass / Fail / Not testable |
| U5 | Repeat the checks on the same data | Existing bookings remain unchanged | AC5 | | Pass / Fail / Not testable |

---

## 9. Comparison and what still fails

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

### 9.2 Original and improved suites

| Measure | First suite | Improved suite |
| --- | --- | --- |
| Executed / passed / failed | | |
| Requirements with meaningful tests (AC IDs and gaps) | | |
| Selected mutants detected | | |
| Accepted / revised / rejected tests | | |
| Remaining limitations | | |

### 9.3 What no AC decides

Call your function with `bookings = [{ start: 700, end: 650 }]` (a reversed existing booking)
and a request of 660–720. What does it return? Does any AC say what it should return? (This is
the value you declare in `submission.yml` under `assumptions.invalid_existing_booking`.)

-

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
