# Week 08 — Lab report

**Name:** Asoev Muhammadjon
**Group:** (fill in)
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I debugged with (tool) | Claude — two fresh sessions started as Claude subagents (no tools, no shared context), one per chat |
| Exact model (with its version, or `not displayed`) | Claude Haiku 5.5 (both chats) |
| Where the skill was installed (ChatGPT / Claude web / Claude Code / prompt-only simulation) | prompt-only simulation |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Linux cloud workspace (Node 22.23.5), driven by Claude |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |
| Language of my booking module (`ts` or `js`) — the file I copied from `buggy/` | ts |

**Note on the baseline.** There was no `week-07` branch in this repository and no Week 07 folder on my
computer, so `git checkout week-07 -- week-07/app` was not possible. `week-08/app/` is a
**reconstruction** of the Week 07 project and suite, written by Claude to the Weeks 06–07 spec
(React + TypeScript + Vite + Vitest; `canBook({ start, end, now, blocked, bookings })` in minutes;
tests T01–T14, X1, X2 and AC5, 17 tests). It is disclosed here, in the first commit message and in
`AI_USAGE.md`. Everything from §2.2 on was done on that code in order, one commit per step.

---

## 2. Task 1 — baseline, buggy code, failing tests

### 2.1 My Week 07 suite on my own code

The **real** output of your Week 07 suite, run in `week-08/app/` **before** you replace
anything. It should be green. If it is not, say why under the block.

```text

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 ✓ src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
 ✓ src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
 ✓ src/booking.test.ts > T03 AC1: start equal to end is Unavailable
 ✓ src/booking.test.ts > T04 AC1: a reversed interval is Unavailable
 ✓ src/booking.test.ts > T05 AC1: a request in the past (07:00-07:30) is Unavailable
 ✓ src/booking.test.ts > T06 AC1: a request that starts exactly now is Unavailable
 ✓ src/booking.test.ts > T07 AC2: exactly 120 minutes (15:00-17:00) is Available
 ✓ src/booking.test.ts > T08 AC2: 121 minutes is Unavailable
 ✓ src/booking.test.ts > T09 AC4: a request inside B1 (10:10-10:50) is Unavailable
 ✓ src/booking.test.ts > T10 AC4: a request covering B1 (09:50-11:10) is Unavailable
 ✓ src/booking.test.ts > T11 AC4: a request overlapping the start of B1 (09:30-10:10) is Unavailable
 ✓ src/booking.test.ts > T12 AC4: a request identical to B1 is Unavailable
 ✓ src/booking.test.ts > T13 AC3: a blocked room is Unavailable even for a free slot
 ✓ src/booking.test.ts > T14 AC4: a free slot away from every booking (15:00-16:00) is Available
 ✓ src/booking.test.ts > X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable
 ✓ src/booking.test.ts > X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available
 ✓ src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged

 Test Files  1 passed (1)
      Tests  17 passed (17)
   Start at  16:52:04
   Duration  237ms (transform 41ms, setup 0ms, collect 39ms, tests 6ms, environment 0ms, prepare 44ms)

```

### 2.2 The same suite on the provided canBook

You copied the whole `canBook` function from `buggy/booking.ts` (or `.js`) over yours and changed
nothing else. This is the real output:

```text

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 × src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
   → expected false to be true // Object.is equality
 × src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
   → expected false to be true // Object.is equality
 ✓ src/booking.test.ts > T03 AC1: start equal to end is Unavailable
 ✓ src/booking.test.ts > T04 AC1: a reversed interval is Unavailable
 ✓ src/booking.test.ts > T05 AC1: a request in the past (07:00-07:30) is Unavailable
 ✓ src/booking.test.ts > T06 AC1: a request that starts exactly now is Unavailable
 ✓ src/booking.test.ts > T07 AC2: exactly 120 minutes (15:00-17:00) is Available
 ✓ src/booking.test.ts > T08 AC2: 121 minutes is Unavailable
 ✓ src/booking.test.ts > T09 AC4: a request inside B1 (10:10-10:50) is Unavailable
 ✓ src/booking.test.ts > T10 AC4: a request covering B1 (09:50-11:10) is Unavailable
 ✓ src/booking.test.ts > T11 AC4: a request overlapping the start of B1 (09:30-10:10) is Unavailable
 ✓ src/booking.test.ts > T12 AC4: a request identical to B1 is Unavailable
 ✓ src/booking.test.ts > T13 AC3: a blocked room is Unavailable even for a free slot
 ✓ src/booking.test.ts > T14 AC4: a free slot away from every booking (15:00-16:00) is Available
 ✓ src/booking.test.ts > X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable
 ✓ src/booking.test.ts > X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available
 × src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
   → expected false to be true // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:13:34
     11| 
     12| test('T01 AC4: a request that starts when B1 ends (11:00-12:00) is Ava…
     13|   expect(canBook(req(660, 720))).toBe(true);
       |                                  ^
     14| });
     15| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:17:34
     15| 
     16| test('T02 AC4: a request that ends when B2 starts (12:00-13:00) is Ava…
     17|   expect(canBook(req(720, 780))).toBe(true);
       |                                  ^
     18| });
     19| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:79:81
     77|   const bookings = fresh();
     78|   const before = structuredClone(bookings);
     79|   expect(canBook({ start: 660, end: 720, now: NOW, blocked: false, boo…
       |                                                                                 ^
     80|   expect(bookings).toEqual(before);
     81| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯

 Test Files  1 failed (1)
      Tests  3 failed | 14 passed (17)
   Start at  16:52:18
   Duration  264ms (transform 39ms, setup 0ms, collect 35ms, tests 11ms, environment 0ms, prepare 64ms)

```

### 2.3 One failing test per bug

Add the two regression tests from README Part 1, step 5: one named `BUG-A` and one named `BUG-B`.
Run them **on the buggy code**. Both must fail here. That is the evidence that each test can see
its bug.

```text

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 × src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
   → expected false to be true // Object.is equality
 × src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
   → expected false to be true // Object.is equality
 ✓ src/booking.test.ts > T03 AC1: start equal to end is Unavailable
 ✓ src/booking.test.ts > T04 AC1: a reversed interval is Unavailable
 ✓ src/booking.test.ts > T05 AC1: a request in the past (07:00-07:30) is Unavailable
 ✓ src/booking.test.ts > T06 AC1: a request that starts exactly now is Unavailable
 ✓ src/booking.test.ts > T07 AC2: exactly 120 minutes (15:00-17:00) is Available
 ✓ src/booking.test.ts > T08 AC2: 121 minutes is Unavailable
 ✓ src/booking.test.ts > T09 AC4: a request inside B1 (10:10-10:50) is Unavailable
 ✓ src/booking.test.ts > T10 AC4: a request covering B1 (09:50-11:10) is Unavailable
 ✓ src/booking.test.ts > T11 AC4: a request overlapping the start of B1 (09:30-10:10) is Unavailable
 ✓ src/booking.test.ts > T12 AC4: a request identical to B1 is Unavailable
 ✓ src/booking.test.ts > T13 AC3: a blocked room is Unavailable even for a free slot
 ✓ src/booking.test.ts > T14 AC4: a free slot away from every booking (15:00-16:00) is Available
 ✓ src/booking.test.ts > X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable
 ✓ src/booking.test.ts > X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available
 × src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
   → expected false to be true // Object.is equality
 × src/booking.test.ts > BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:00) is Available
   → expected false to be true // Object.is equality
 × src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged
   → expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:13:34
     11| 
     12| test('T01 AC4: a request that starts when B1 ends (11:00-12:00) is Ava…
     13|   expect(canBook(req(660, 720))).toBe(true);
       |                                  ^
     14| });
     15| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:17:34
     15| 
     16| test('T02 AC4: a request that ends when B2 starts (12:00-13:00) is Ava…
     17|   expect(canBook(req(720, 780))).toBe(true);
       |                                  ^
     18| });
     19| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:79:81
     77|   const bookings = fresh();
     78|   const before = structuredClone(bookings);
     79|   expect(canBook({ start: 660, end: 720, now: NOW, blocked: false, boo…
       |                                                                                 ^
     80|   expect(bookings).toEqual(before);
     81| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  src/booking.test.ts > BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:84:34
     82| 
     83| test('BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:…
     84|   expect(canBook(req(660, 780))).toBe(true);
       |                                  ^
     85| });
     86| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged
AssertionError: expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]

- Expected
+ Received

  Array [
    Object {
      "end": 660,
      "start": 600,
    },
    Object {
      "end": 840,
      "start": 780,
    },
+   Object {
+     "end": 1140,
+     "start": 1080,
+   },
  ]

 ❯ src/booking.test.ts:91:20
     89|   const before = structuredClone(bookings);
     90|   expect(canBook({ start: 1080, end: 1140, now: NOW, blocked: false, b…
     91|   expect(bookings).toEqual(before);
       |                    ^
     92| });
     93| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯

 Test Files  1 failed (1)
      Tests  5 failed | 14 passed (19)
   Start at  16:52:29
   Duration  327ms (transform 65ms, setup 0ms, collect 54ms, tests 20ms, environment 0ms, prepare 62ms)

```

---

## 3. Defect log

One row per defect. At least **BUG-A and BUG-B**. "Suspected cause" is your hypothesis
**before** you ask any assistant: the line and why.

| Defect | Test ID | Input | Expected | Actual | Suspected cause (line and why) |
| --- | --- | --- | --- | --- | --- |
| BUG-A | T01, T02, AC5, `BUG-A` | `BUG-A`: start 660, end 780 (11:00–13:00), now 480, not blocked, bookings 600–660 and 780–840 | `true` (touching endpoints are not an overlap, AC4) | `false` | Line 13 of the provided function, `if (start <= b.end && end >= b.start) return false;`. The comparisons are inclusive: with start 660 and B1 ending at 660, `660 <= 660` is true, and `780 >= 780` is true for B2, so a request that only touches is counted as a conflict. It should be strict: `start < b.end && end > b.start`. T01 and T02 fail the same way, one endpoint each. |
| BUG-B | `BUG-B` (and AC5, see below) | `BUG-B`: start 1080, end 1140 (18:00–19:00), now 480, not blocked, bookings 600–660 and 780–840 | `true`, and `bookings` still equal to the copy taken before the call (AC5) | `true`, but `bookings` now has 3 entries: `{ start: 1080, end: 1140 }` was appended | Line 17, `bookings.push({ start, end });`, after the loop. The comment calls it "keeping the list current", but `canBook` is only a check (AC5: return Available / Unavailable without changing booking data). The push edits the caller's array in place, so the page's bookings would grow every time someone only checks. The line should be removed, not replaced. |


**One bug hid another (AC5).** The Week 07 AC5 test uses a request that touches B1, so BUG-A returns `false` before the loop ends and the push on line 17 never runs. AC5 fails, but for BUG-A's reason, not BUG-B's. It could not detect BUG-B, which is why `BUG-B` uses 18:00–19:00, which touches nothing. Hypothesis: after the BUG-A fix, AC5 will still fail, this time on `toEqual(before)`. Input: start 660, end 720 (11:00–12:00), bookings 600–660 and 780–840.

**TypeScript.** `npx tsc --noEmit` stayed clean on the buggy code: the pasted function brings its own parameter type `{ start: number; end: number }[]` (not `readonly`), so the compiler did not see the `push`. Only a test could.

---

## 4. Tasks 2–3 — the skill

**The checks from the deck, before you zip it.** Answer each one yes / no:

| Check | yes / no |
| --- | --- |
| The file is plain UTF-8 text, named exactly `SKILL.md` (not `SKILL.md.txt`) | yes |
| The first and the closing YAML delimiter are exactly three hyphens: `---` | yes |
| `name` is lowercase with hyphens, and `description` says WHEN to use it | yes |
| I read the whole file once: no passwords, API keys or private student data | yes |

**The contents of `skills/bug-detector.zip`.** Paste the listing (Windows: open the ZIP and copy
the paths; macOS/Linux: `unzip -l skills/bug-detector.zip`):

```text
$ unzip -l skills/bug-detector.zip
Archive:  bug-detector.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2026-12-07 16:52   bug-detector/
      570  2026-12-07 16:52   bug-detector/SKILL.md
---------                     -------
      570                     2 files
```

**Installation.** Where you uploaded it, what the upload said, and whether a new chat showed the
skill as enabled. If upload was not available, write `prompt-only simulation` and say why.
Screenshot of the result: `evidence/install.png`.

<!-- Write below this line -->

**prompt-only simulation.** I did not upload the ZIP to a Claude or ChatGPT account. The diagnosis chats were
run as fresh Claude sessions without a skills library, so installing the skill was not possible
there. Following the deck's fallback, the second chat started with the full text of `SKILL.md`,
introduced as "This is a prompt-only simulation, not an installed skill". The diagnosis question
and the input were sent as the second message. `evidence/install.png` shows that chat: the
simulation message, the question, and the start of the reply. Because nothing was installed, no
badge or "using bug-detector" line could appear. `skill.environment` is declared `prompt-only`.
The ZIP was still built and checked: `bug-detector/SKILL.md` inside, byte-identical to the
committed file (K7).

---

## 5. Task 4 — without the skill

A **fresh chat, with no skill enabled**. Paste exactly what you sent: the deck's question, then
the same input you will use in section 6 (AC1–AC6, the failing test output, the code of
`canBook`):

```text
Find the root cause of the failed room-booking test. Propose minimal patch and regression test. Do not edit code.

Acceptance criteria (Smart Campus room availability, one room, fictional bookings, fixed time, Boolean decision):
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Preserve clear UI feedback on desktop and mobile.

Failing test output (Vitest v2.1.9; times are minutes after midnight, now = 480, bookings = [{ start: 600, end: 660 }, { start: 780, end: 840 }]):

 FAIL  src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:13:34
     11| 
     12| test('T01 AC4: a request that starts when B1 ends (11:00-12:00) is Ava…
     13|   expect(canBook(req(660, 720))).toBe(true);
       |                                  ^
     14| });

Code of canBook (as provided):

export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start <= b.end && end >= b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  bookings.push({ start, end });
  return true;
}
```

**The assistant's answer, pasted unedited:**

````text
Root cause: the overlap check in canBook uses closed intervals. `if (start <= b.end && end >= b.start) return false;` treats a booking as occupying [start, end] including both endpoints, so a request that starts exactly when a booking ends counts as overlapping it. For T01 (660-720 against B1 600-660), 660 <= 660 && 720 >= 600 is true, so the function returns false. Half-open intervals [start, end) fix this: a slot ending at 660 does not conflict with one starting at 660.

Second defect (AC5): canBook mutates the caller's bookings array with bookings.push({ start, end }). This violates "return Available/Unavailable without changing booking data." It also makes the function non-idempotent: the same request returns true, then false, because it now overlaps itself. A shared test array could leak state between tests.

Minimal patch (not applied):
- Replace `if (start <= b.end && end >= b.start) return false;` with `if (start < b.end && end > b.start) return false;`
- Delete `bookings.push({ start, end });`. Persisting an accepted booking belongs in the caller, after it receives true.
With this patch T01 passes: 660 < 660 is false, and 720 > 780 is false.

Regression tests (Vitest), using a fresh copy of bookings per request:

```ts
import { describe, test, expect } from 'vitest';
import { canBook } from './booking';

const BOOKINGS = [{ start: 600, end: 660 }, { start: 780, end: 840 }];
const req = (start: number, end: number) => ({
  start, end, now: 480, blocked: false,
  bookings: BOOKINGS.map(b => ({ ...b })),
});

describe('AC4 overlaps with endpoint touching', () => {
  test('starts when B1 ends (660-720) is available', () => { expect(canBook(req(660, 720))).toBe(true); });
  test('ends when B1 starts (540-600) is available', () => { expect(canBook(req(540, 600))).toBe(true); });
  test('touches B2 at both ends (720-780 and 840-900) is available', () => {
    expect(canBook(req(720, 780))).toBe(true);
    expect(canBook(req(840, 900))).toBe(true);
  });
  test('starts inside B1 (630-690) is unavailable', () => { expect(canBook(req(630, 690))).toBe(false); });
  test('ends inside B1 (570-630) is unavailable', () => { expect(canBook(req(570, 630))).toBe(false); });
  test('encloses B1 (590-670) is unavailable', () => { expect(canBook(req(590, 670))).toBe(false); });
  test('identical to B1 (600-660) is unavailable', () => { expect(canBook(req(600, 660))).toBe(false); });
});

describe('AC5 no mutation of booking data', () => {
  test('an accepted request leaves bookings unchanged', () => {
    const r = req(660, 720);
    const before = JSON.stringify(r.bookings);
    canBook(r);
    expect(JSON.stringify(r.bookings)).toBe(before);
  });
  test('repeating the same request gives the same answer', () => {
    const r = req(660, 720);
    expect(canBook(r)).toBe(true);
    expect(canBook(r)).toBe(true);
  });
});

describe('AC2 duration limit', () => {
  test('exactly 120 minutes is allowed', () => { expect(canBook(req(900, 1020))).toBe(true); });
  test('121 minutes is rejected', () => { expect(canBook(req(900, 1021))).toBe(false); });
});
```

Open points (not changed by the patch):
- AC1 boundary: `start > now` rejects a request starting exactly at now (480). If now should be allowed, use `start < now` and add a test. The spec wording suggests this may be the intent, but it needs a decision.
- AC3 (blocked room) and the start/end validity checks look correct in the code.
- AC6 (UI feedback on desktop and mobile) is outside canBook and is not covered by these tests; it needs its own check.
- Check whether the existing test file shares one bookings array across tests; copying per test is safer.

No code was edited.
````

---

## 6. Task 5 — with the skill

**Another fresh chat, with `bug-detector` enabled.** Send exactly the same input as in section 5.
Only the question changes, to the deck's skill question:

```text
Use the bug-detector skill to diagnose the failed room-booking test.

Acceptance criteria (Smart Campus room availability, one room, fictional bookings, fixed time, Boolean decision):
AC1 Reject start ≥ end and requests in the past.
AC2 Enforce the maximum allowed duration (120 minutes).
AC3 Reject a blocked room.
AC4 Reject overlaps; allow bookings that only touch at endpoints.
AC5 Return Available / Unavailable without changing booking data.
AC6 Preserve clear UI feedback on desktop and mobile.

Failing test output (Vitest v2.1.9; times are minutes after midnight, now = 480, bookings = [{ start: 600, end: 660 }, { start: 780, end: 840 }]):

 FAIL  src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ src/booking.test.ts:13:34
     11| 
     12| test('T01 AC4: a request that starts when B1 ends (11:00-12:00) is Ava…
     13|   expect(canBook(req(660, 720))).toBe(true);
       |                                  ^
     14| });

Code of canBook (as provided):

export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start <= b.end && end >= b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  bookings.push({ start, end });
  return true;
}
```

(Sent as the second message, right after the prompt-only simulation message that holds the whole `SKILL.md` text; see §4 and `evidence/install.png`. The input is the same file as in §5; only the question line differs.)

**The assistant's answer, pasted unedited:**

```text
Bug-detector report for the failed room-booking test (T01 AC4, src/booking.test.ts:13). I did not edit code, and the traces below were done by hand, not by running Vitest.

Confirmed defect 1 (AC4): the overlap check treats endpoint touches as overlaps.
- Evidence: with now = 480 and bookings [{600, 660}], req(660, 720) passes the range, past, duration and blocked checks. In the loop, start <= b.end is 660 <= 660 (true) and end >= b.start is 720 >= 600 (true), so canBook returns false. This matches the failing assertion at line 13.
- Root cause: the condition `start <= b.end && end >= b.start` is inclusive. Half-open intervals overlap only when `start < b.end && end > b.start`. The same bug also rejects req(540, 600) against {600, 660}, which AC4 says should be allowed.
- Fix: change the loop condition to `if (start < b.end && end > b.start) return false;`
- Test: T01 (req(660, 720) returns true) should pass after the fix. Add T02: req(540, 600) returns true.

Confirmed defect 2 (AC5): canBook mutates booking data.
- Evidence: `bookings.push({ start, end })` runs on every successful check. AC5 requires returning Available/Unavailable without changing booking data.
- Root cause: a check function also writes the booking. A second identical check on the same array now returns false, because the slot just "booked" overlaps itself, so results depend on call order and shared arrays.
- Fix: delete the push. If persistence is wanted, the caller should save the booking after a successful check.
- Test: T03: deep-clone bookings, call canBook for an available and an unavailable request, and assert the array equals the clone. T04: call canBook(req(660, 720)) twice on the same array and assert both return true.

Hypothesis, not confirmed (AC1): start equal to now.
- The code uses `start > now`, so a request starting exactly at now is rejected. AC1 says "requests in the past", which may or may not include the current minute. Confirm the intended spec, then add a test for start === now.

Checks that look correct: `0 <= start < end <= 1440` covers AC1 for start >= end; `end - start > 120` enforces AC2 (120 is allowed); the blocked check (AC3) works.

Minimal patch for the loop:
for (const b of bookings) { if (start < b.end && end > b.start) return false; }
return true;
(with the bookings.push line removed)

Suggested next step: run the Vitest suite before and after the patch to confirm the traces.
```

Did the environment show that the skill was invoked? not shown. It was a prompt-only simulation, so there was nothing to show. The reply calls itself a "Bug-detector report" and follows steps 4 and 7 (confirmed vs hypothesis; defect / evidence / root cause / fix / test).

---

## 7. Comparison — judged against the actual code

Do not assume the skill did better. Judge both answers against the code and against what your
tests showed. Write a short verdict in each cell, and give a reason where they differ.

| Criterion | No skill | With skill |
| --- | --- | --- |
| Correct root cause | Correct. The inclusive `start <= b.end && end >= b.start` on the loop line, traced with T01's numbers (660 <= 660). It also found BUG-B, the `bookings.push`, as a second defect. Both match the code and my §2.3 failures. | Correct, and the same two defects. BUG-A is traced with T01's numbers. BUG-B is labelled "confirmed", but only by reading the code: it says itself that nothing was run. In my run the claim held (`BUG-B` failed with 3 bookings). |
| Reproducible test | Partly. The AC4 tests are good: they fail on the buggy code and pass after the fix, which I ran. But its AC5 test, "an accepted request leaves bookings unchanged", uses 660–720, which touches B1, and never asserts the result. I ran it on the buggy code and it **passed**: BUG-A returns false before the push, so the test cannot see BUG-B. It is the same trap as my Week 07 AC5 test. Its "repeat twice" test does fail for BUG-B after the BUG-A fix. | Mostly. T02 (540–600) and T04 (660–720 twice, both true) fail on the buggy code, and T04 still fails after the BUG-A fix, so it isolates BUG-B. T03 does not say which "available request" to use. I picked 15:00–16:00, which made it work, but with a touching request it would have had the same blind spot as the no-skill test. T02 reuses an ID my suite already has. |
| Minimal proposed patch | Minimal: one changed comparison line and one deleted line. These are exactly the two lines I changed. It did not edit code. | Minimal and identical to the no-skill patch: the strict comparison and deleting the `push`. It did not edit code. It wrote the whole loop out again, but with the same single change. |
| Unsupported claims | "The spec wording suggests this may be the intent" (allowing a request at exactly `now`) has nothing behind it: AC1 says only "in the past". "With this patch T01 passes" was not run. It turned out true when I ran it (§8.1). | Fewer. It says the traces were done by hand, and it lists `start > now` as a **hypothesis, not confirmed**, which is step 4 of the skill. It calls BUG-B "confirmed" without running anything. That is a reading, not a reproduction (step 2 asks for one). |
| Clarity of explanation | Clear prose, but defects, tests and open points are mixed together, and the test file is long (11 tests, several outside the failure, e.g. AC2). | Clearer for review. Each defect is set out as evidence / root cause / fix / test (step 7), with confirmed defects kept apart from the hypothesis. It is shorter, and the proposed tests point at the two bugs. |

**Which bugs did each answer find?** (BUG-A, BUG-B, both, neither)

- No skill: **both**, BUG-A as the root cause of T01 and BUG-B as a second defect. But its own AC5 regression test cannot detect BUG-B. I ran it on the buggy code and it passed.
- With skill (simulation): **both**, each with its evidence, and a test (T04) that still fails after the BUG-A fix, so it detects BUG-B on its own.
- How I checked: I copied each answer's proposed tests (as written for the no-skill answer, and as described for the skill answer) into a scratch folder outside the repo and ran them on three versions of `canBook`: provided, BUG-A fixed only, and both fixed. Summary lines: buggy `8 failed | 7 passed (15)`; BUG-A fixed `4 failed | 11 passed (15)`; both fixed `15 passed (15)`. On the buggy code, the no-skill test "an accepted request leaves bookings unchanged" was **✓ (passed)**.
- The deciding difference was the tests, not the root cause: both answers found the same root cause and gave the same patch.

---

## 8. Task 6 — repair and regression

Review the proposed patch yourself, then make **one minimal change per bug**, one commit each.
Rerun the test that was failing, then the full suite.

### 8.1 The BUG-A patch

The change as a diff (`git diff`, or the old and the new line), then the real run:

```text
$ git diff app/src/booking.ts
diff --git a/week-08/app/src/booking.ts b/week-08/app/src/booking.ts
index b889c6a..70113dd 100644
--- a/week-08/app/src/booking.ts
+++ b/week-08/app/src/booking.ts
@@ -31,7 +31,7 @@ export function canBook({ start, end, now, blocked, bookings }: {
   if (end - start > 120) return false;
   if (blocked) return false;
   for (const b of bookings) {
-    if (start <= b.end && end >= b.start) return false;
+    if (start < b.end && end > b.start) return false;
   }
   // keep the room's list current with the slot that was just found free
   bookings.push({ start, end });

$ npx vitest run -t "BUG-A"

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 ✓ src/booking.test.ts > BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:00) is Available

 Test Files  1 passed (1)
      Tests  1 passed | 18 skipped (19)
   Start at  16:55:22
   Duration  243ms (transform 61ms, setup 0ms, collect 43ms, tests 2ms, environment 0ms, prepare 49ms)

$ npx vitest run

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 ✓ src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
 ✓ src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
 ✓ src/booking.test.ts > T03 AC1: start equal to end is Unavailable
 ✓ src/booking.test.ts > T04 AC1: a reversed interval is Unavailable
 ✓ src/booking.test.ts > T05 AC1: a request in the past (07:00-07:30) is Unavailable
 ✓ src/booking.test.ts > T06 AC1: a request that starts exactly now is Unavailable
 ✓ src/booking.test.ts > T07 AC2: exactly 120 minutes (15:00-17:00) is Available
 ✓ src/booking.test.ts > T08 AC2: 121 minutes is Unavailable
 ✓ src/booking.test.ts > T09 AC4: a request inside B1 (10:10-10:50) is Unavailable
 ✓ src/booking.test.ts > T10 AC4: a request covering B1 (09:50-11:10) is Unavailable
 ✓ src/booking.test.ts > T11 AC4: a request overlapping the start of B1 (09:30-10:10) is Unavailable
 ✓ src/booking.test.ts > T12 AC4: a request identical to B1 is Unavailable
 ✓ src/booking.test.ts > T13 AC3: a blocked room is Unavailable even for a free slot
 ✓ src/booking.test.ts > T14 AC4: a free slot away from every booking (15:00-16:00) is Available
 ✓ src/booking.test.ts > X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable
 ✓ src/booking.test.ts > X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available
 × src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
   → expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]
 ✓ src/booking.test.ts > BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:00) is Available
 × src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged
   → expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
AssertionError: expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]

- Expected
+ Received

  Array [
    Object {
      "end": 660,
      "start": 600,
    },
    Object {
      "end": 840,
      "start": 780,
    },
+   Object {
+     "end": 720,
+     "start": 660,
+   },
  ]

 ❯ src/booking.test.ts:80:20
     78|   const before = structuredClone(bookings);
     79|   expect(canBook({ start: 660, end: 720, now: NOW, blocked: false, boo…
     80|   expect(bookings).toEqual(before);
       |                    ^
     81| });
     82| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged
AssertionError: expected [ { start: 600, end: 660 }, …(2) ] to deeply equal [ { start: 600, end: 660 }, …(1) ]

- Expected
+ Received

  Array [
    Object {
      "end": 660,
      "start": 600,
    },
    Object {
      "end": 840,
      "start": 780,
    },
+   Object {
+     "end": 1140,
+     "start": 1080,
+   },
  ]

 ❯ src/booking.test.ts:91:20
     89|   const before = structuredClone(bookings);
     90|   expect(canBook({ start: 1080, end: 1140, now: NOW, blocked: false, b…
     91|   expect(bookings).toEqual(before);
       |                    ^
     92| });
     93| 

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

 Test Files  1 failed (1)
      Tests  2 failed | 17 passed (19)
   Start at  16:55:23
   Duration  267ms (transform 61ms, setup 0ms, collect 40ms, tests 17ms, environment 0ms, prepare 57ms)

```

The BUG-A test and T01/T02 now pass, and T09–T12 still reject real overlaps. Two tests still fail, as expected: `BUG-B`, and the Week 07 AC5 test. AC5 now fails on `toEqual(before)` (BUG-B), not on `toBe(true)` (BUG-A), which confirms the masking hypothesis in §3.

### 8.2 The BUG-B patch and the final run

The change as a diff, then the real output of the **full** suite. Every test must pass.

```text
$ git diff app/src/booking.ts
diff --git a/week-08/app/src/booking.ts b/week-08/app/src/booking.ts
index 70113dd..c778416 100644
--- a/week-08/app/src/booking.ts
+++ b/week-08/app/src/booking.ts
@@ -34,7 +34,6 @@ export function canBook({ start, end, now, blocked, bookings }: {
     if (start < b.end && end > b.start) return false;
   }
   // keep the room's list current with the slot that was just found free
-  bookings.push({ start, end });
   return true;
 }
 

$ npx vitest run -t "BUG-B"

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 ✓ src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged

 Test Files  1 passed (1)
      Tests  1 passed | 18 skipped (19)
   Start at  16:55:38
   Duration  250ms (transform 51ms, setup 0ms, collect 40ms, tests 3ms, environment 0ms, prepare 53ms)

$ npx vitest run

 RUN  v2.1.9 /home/claude/se-practice/week-08/app

 ✓ src/booking.test.ts > T01 AC4: a request that starts when B1 ends (11:00-12:00) is Available
 ✓ src/booking.test.ts > T02 AC4: a request that ends when B2 starts (12:00-13:00) is Available
 ✓ src/booking.test.ts > T03 AC1: start equal to end is Unavailable
 ✓ src/booking.test.ts > T04 AC1: a reversed interval is Unavailable
 ✓ src/booking.test.ts > T05 AC1: a request in the past (07:00-07:30) is Unavailable
 ✓ src/booking.test.ts > T06 AC1: a request that starts exactly now is Unavailable
 ✓ src/booking.test.ts > T07 AC2: exactly 120 minutes (15:00-17:00) is Available
 ✓ src/booking.test.ts > T08 AC2: 121 minutes is Unavailable
 ✓ src/booking.test.ts > T09 AC4: a request inside B1 (10:10-10:50) is Unavailable
 ✓ src/booking.test.ts > T10 AC4: a request covering B1 (09:50-11:10) is Unavailable
 ✓ src/booking.test.ts > T11 AC4: a request overlapping the start of B1 (09:30-10:10) is Unavailable
 ✓ src/booking.test.ts > T12 AC4: a request identical to B1 is Unavailable
 ✓ src/booking.test.ts > T13 AC3: a blocked room is Unavailable even for a free slot
 ✓ src/booking.test.ts > T14 AC4: a free slot away from every booking (15:00-16:00) is Available
 ✓ src/booking.test.ts > X1 AC1: a request that ends after midnight (23:20-24:01) is Unavailable
 ✓ src/booking.test.ts > X2 AC1: a request that ends exactly at midnight (23:00-24:00) is Available
 ✓ src/booking.test.ts > AC5: an Available check (11:00-12:00) leaves the bookings unchanged
 ✓ src/booking.test.ts > BUG-A AC4: a request touching B1 and B2 on both sides (11:00-13:00) is Available
 ✓ src/booking.test.ts > BUG-B AC5: an Available request that touches nothing (18:00-19:00) leaves the bookings unchanged

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  16:55:39
   Duration  293ms (transform 50ms, setup 0ms, collect 45ms, tests 10ms, environment 0ms, prepare 60ms)

```

All 19 pass: T01–T14, X1, X2, AC5, `BUG-A`, `BUG-B`. What the deck asks is now true: the booking data stays unchanged (AC5, `BUG-B`) and the endpoint-touch cases pass (T01, T02, `BUG-A`). `npx tsc --noEmit` is also clean. The comment above the deleted line, "keep the room's list current…", now describes nothing. I left it, because each bug gets exactly one changed line. It should be removed in a separate cleanup commit.

---

## 9. What still fails, and what AI-assisted debugging cannot do

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The final checker run is clean (31 PASS). Earlier runs showed B6 FAIL only because my local working copy had `app/node_modules/` from `npm install`. It is in `.gitignore` and was never committed, and I deleted it before the final run. |

### 9.2 One limitation of AI-assisted debugging

<!-- Use something that actually happened in sections 5-8. 20 words or more. -->
- An assistant can name the right root cause and still propose a test that proves nothing. The no-skill answer
  correctly found BUG-B (`bookings.push`), but its own AC5 regression test ("an accepted request leaves bookings
  unchanged", 660–720) **passed on the buggy code** when I ran it. That request touches B1, BUG-A rejects it
  first, and the push never runs. Neither answer ran anything: the skill answer called BUG-B "confirmed" from
  reading alone. Only running the proposed tests against the buggy code and the half-fixed code showed which
  tests could see which bug. A diagnosis is a hypothesis until a test that fails for the right reason backs it.

---

## 10. Conclusion (80–150 words)

<!-- Answer both, in your own words, without the assistant (3-5 sentences, as the deck asks):
     (a) Did the skill help? Show it with one row of section 7.
     (b) What did your tests actually prove - and what did they not?
     Worthless: "The skill made the AI much better at debugging."
     Worth everything: "Both answers found BUG-A from the T01 failure. Only the skill answer
     separated BUG-B as a hypothesis instead of a fact, because step 4 told it to. BUG-B was only
     visible after the BUG-A patch: the AC5 test had been failing for the wrong reason." -->

<!-- Write your conclusion below this line -->

The skill helped a little, and not where I expected. Both answers found the same root causes, BUG-A on the
inclusive comparison and BUG-B on the `push`, and proposed the same two-line patch. The difference was in
the "Reproducible test" row of section 7. The no-skill AC5 test passed on the buggy code, because its touching
request let BUG-A hide BUG-B. The skill answer's repeat-call test (T04) still failed after the BUG-A fix, so it
isolated BUG-B. It also marked `start > now` as a hypothesis, as step 4 asks. My tests proved that touching
requests are Available and that the bookings are unchanged for the cases I wrote. They did not prove the page
(AC6), nor every possible input.
