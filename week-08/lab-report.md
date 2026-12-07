# Week 08 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I debugged with (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Where the skill was installed (ChatGPT / Claude web / Claude Code / prompt-only simulation) | |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | |
| Vitest version (the `RUN  v…` line of a run) | |
| Language of my booking module (`ts` or `js`) — the file I copied from `buggy/` | |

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
| AC5 test hides BUG-B | AC5 | start 660, end 720 (11:00–12:00), bookings 600–660 and 780–840 | `true`, bookings unchanged | `false`: the test stops at its first `expect`, so it never reaches the bookings comparison | The Week 07 AC5 test uses a request that touches B1, so BUG-A returns `false` before the loop ends and the push on line 17 never runs. AC5 fails, but for BUG-A's reason, not BUG-B's. It could not detect BUG-B, which is why `BUG-B` uses 18:00–19:00, which touches nothing. Hypothesis: after the BUG-A fix, AC5 will still fail, this time on `toEqual(before)`. |

---

## 4. Tasks 2–3 — the skill

**The checks from the deck, before you zip it.** Answer each one yes / no:

| Check | yes / no |
| --- | --- |
| The file is plain UTF-8 text, named exactly `SKILL.md` (not `SKILL.md.txt`) | yes / no |
| The first and the closing YAML delimiter are exactly three hyphens: `---` | yes / no |
| `name` is lowercase with hyphens, and `description` says WHEN to use it | yes / no |
| I read the whole file once: no passwords, API keys or private student data | yes / no |

**The contents of `skills/bug-detector.zip`.** Paste the listing (Windows: open the ZIP and copy
the paths; macOS/Linux: `unzip -l skills/bug-detector.zip`):

```text
(paste here)
```

**Installation.** Where you uploaded it, what the upload said, and whether a new chat showed the
skill as enabled. If upload was not available, write `prompt-only simulation` and say why.
Screenshot of the result: `evidence/install.png`.

<!-- Write below this line -->

---

## 5. Task 4 — without the skill

A **fresh chat, with no skill enabled**. Paste exactly what you sent: the deck's question, then
the same input you will use in section 6 (AC1–AC6, the failing test output, the code of
`canBook`):

```text
(paste here)
```

**The assistant's answer, pasted unedited:**

```text
(paste here)
```

---

## 6. Task 5 — with the skill

**Another fresh chat, with `bug-detector` enabled.** Send exactly the same input as in section 5.
Only the question changes, to the deck's skill question:

```text
(paste here)
```

**The assistant's answer, pasted unedited:**

```text
(paste here)
```

Did the environment show that the skill was invoked? yes / no / not shown

---

## 7. Comparison — judged against the actual code

Do not assume the skill did better. Judge both answers against the code and against what your
tests showed. Write a short verdict in each cell, and give a reason where they differ.

| Criterion | No skill | With skill |
| --- | --- | --- |
| Correct root cause | | |
| Reproducible test | | |
| Minimal proposed patch | | |
| Unsupported claims | | |
| Clarity of explanation | | |

**Which bugs did each answer find?** (BUG-A, BUG-B, both, neither)

-

---

## 8. Task 6 — repair and regression

Review the proposed patch yourself, then make **one minimal change per bug**, one commit each.
Rerun the test that was failing, then the full suite.

### 8.1 The BUG-A patch

The change as a diff (`git diff`, or the old and the new line), then the real run:

```text
(paste here)
```

### 8.2 The BUG-B patch and the final run

The change as a diff, then the real output of the **full** suite. Every test must pass.

```text
(paste here)
```

---

## 9. What still fails, and what AI-assisted debugging cannot do

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

### 9.2 One limitation of AI-assisted debugging

<!-- Use something that actually happened in sections 5-8. 20 words or more. -->
-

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
