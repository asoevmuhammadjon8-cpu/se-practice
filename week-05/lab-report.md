# Week 05 — Lab report

**Name:** Asoev Muhammadjon
**Group:** (fill in)
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings** — the checker and the
grader find your answers by them. Add rows to any table; never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant (tool) | Claude (a fresh Claude session with no tools, run by the Claude agent that did this lab for me — see AI_USAGE.md) |
| **Exact** model name | Claude Opus 5.5 |
| Language and version | Python 3.13.18 |
| Path | A |
| My Week 04 declaration for touching bookings | did not submit |

There is no `week-04` branch or folder in this repository, so there is no Week 04 declaration to compare with AC4.

<!-- If your Week 04 model said touching bookings are NOT allowed: AC4 now says they are.
     One sentence here on what that changes in your Week 04 diagrams. This is a finding, not a penalty. -->

---

## 2. Task 1 — the plan

**The assistant's plan, pasted unedited:**

```text
## Implementation plan for `can_book` (Python 3, no code yet)

### Checks in order
Each check returns `False` as soon as it fails, so the function stops early. The order doesn't change the result. It puts the cheap checks first and the loop over `existing` last.

1. **Time range (AC1):** `0 <= start < end <= 1440`. This rejects negative times, times after midnight, zero-length bookings and reversed intervals.
2. **Future start (AC1):** `start > now`. The comparison is strict, so starting exactly at `now` is rejected.
3. **Duration (AC2):** `end - start <= 120`.
4. **Room blocked (AC3):** if `blocked` is true, return `False`.
5. **Overlap (AC4):** go through `existing` and compare each `(s, e)` with `start < e and s < end`. The first clash returns `False`. Only read the list. Don't sort it in place, remove items or append the new booking.
6. **Accept (AC5):** if every check passed, return `True`.

### Assumptions
- `start` and `end` are integers, as the contract says. Their values may be invalid, which is what AC1 catches, but I won't add type validation.
- `now` is always valid (0–1439), so it isn't checked.
- `blocked` is a real Boolean, so `if blocked:` is enough.
- Every tuple in `existing` is valid (`s < e`, within the day) and belongs to this room's active bookings. No filtering is needed.
- `existing` can be empty and can be in any order. The loop must not assume it is sorted.
- Everything happens on one date, with no bookings across midnight. `end == 1440` means "until midnight" and is allowed.
- Saving and confirming the booking happen elsewhere. This function only decides.

### Boundary cases
Unless a case says otherwise: `now = 480`, `blocked = False`, `existing = [(600, 660)]`.

| # | Case | Input (start, end) | Expected | Catches |
|---|------|-------------------|----------|---------|
| 1 | Starts exactly at `now` | (480, 540) | False | `>=` used instead of `>` |
| 2 | Starts one minute after `now` | (481, 541) | True | check too strict |
| 3 | `start == end` | (700, 700) | False | `<=` used instead of `<` |
| 4 | Reversed interval | (720, 700) | False | missing order check (negative duration passes AC2) |
| 5 | Ends exactly at midnight | (1320, 1440) | True | `end < 1440` used |
| 6 | Ends past midnight | (1400, 1441) | False | missing upper bound |
| 7 | Negative start, `now = 0` | (-10, 30) | False | missing lower bound |
| 8 | `start = 0` | (0, 60) | False always | since `now >= 0`, this can never be valid |
| 9 | Exactly 120 minutes | (700, 820) | True | `<` used instead of `<=` |
| 10 | 121 minutes | (700, 821) | False | limit off by one |
| 11 | Valid slot but room blocked | (700, 760), `blocked=True` | False | AC3 ignored |
| 12 | Touches the end of a booking | (660, 720) | True | closed-interval logic |
| 13 | Touches the start of a booking | (540, 600) | True | closed-interval logic |
| 14 | Overlaps by one minute at the start | (659, 720) | False | overlap test too loose |
| 15 | Overlaps by one minute at the end | (540, 601) | False | overlap test too loose |
| 16 | New booking sits inside an existing one | (610, 650) | False | only endpoints compared |
| 17 | New booking covers an existing one | (590, 670) | False | only "endpoint inside" checked |
| 18 | Same interval as an existing booking | (600, 660) | False | strict inequality mistakes |
| 19 | Empty `existing` | (700, 760), `existing=[]` | True | crash, or default `False` |
| 20 | Fits exactly in a gap | (660, 720), `existing=[(600,660),(720,780)]` | True | touching rule across several bookings |
| 21 | Unsorted list, clash is the last item | (700, 760), `existing=[(900,960),(600,660),(730,790)]` | False | early `return True` inside the loop, or assuming sorted input |
| 22 | Input left unchanged | any case above | `existing` is the same before and after (compare with a copy) | in-place sort, append or removal |

Cases 21 and 22 are the most likely to catch a solution that looks right: a loop that returns `True` too early, or code that sorts or appends to `existing`.

Shall I write the implementation and the tests next?
```

**What the plan invented or changed.** One row for every rule in the plan that is not in the
contract or in AC1–AC5, or that says something different from them. If you found none, write one
row saying which lines of the plan you checked against which AC.

| # | What the plan said | What the contract or the AC says | What I did |
| --- | --- | --- | --- |
| 1 | No invented rule found. Checked each step: step 1 and step 2 against AC1 (`0 <= start < end <= 1440`, `start > now`); step 3 against AC2 (`<= 120`); step 4 against AC3; step 5 against AC4 and "Intervals include the start and exclude the end" (`start < e and s < end`); step 6 and "Only read the list" against AC5 and "Keep all inputs unchanged". | Every step has a line of the specification behind it. | Nothing to drop. I told the assistant nothing needed changing before asking for the code. |
| 2 | Assumption: "Everything happens on one date, with no bookings across midnight." | Contract: "Times are integer minutes after midnight on one date." | Not a new rule — it restates the contract. Kept, no action. |
| 3 | Boundary-case table uses base `now = 480`. | The lab's base input is `now=540` (README Part 3). | Not a rule change, but my tests use `now=540`; I re-checked every kept case's expected value at `now=540` against the ACs. |
| 4 | Case 8: `(0, 60)` is "False always". | AC1 `start > now` with `now` in 0-1439 means `start = 0` can never pass. | Correct; it is the §9.3 question. Not kept as a separate test because `start > now` alone already rejects it. |

**Boundary cases the assistant suggested that I kept as tests:**

- Case 3 `start == end` and case 4 reversed interval → `test_zero_length_is_rejected`, `test_reversed_is_rejected`
- Case 5 ends exactly at midnight, case 6 ends past midnight → `test_ends_at_midnight_is_allowed`, `test_ends_after_midnight_is_rejected`
- Case 2 starts one minute after now → `test_starts_one_minute_after_now_is_allowed`
- Case 13 touches the start of a booking → `test_touching_start_is_allowed`
- Cases 14–18 the other overlap relationships → `test_inside_existing_is_rejected`, `test_contains_existing_is_rejected`, `test_same_interval_is_rejected`, `test_one_minute_overlap_at_end_is_rejected`
- Case 19 empty `existing`, case 20 gap, case 21 unsorted list with the clash last → `test_empty_existing_is_allowed`, `test_fits_gap_between_several`, `test_clash_with_last_of_several_is_rejected`
- Case 22 input unchanged → `test_existing_is_not_changed`

---

## 3. Task 2 — the first version (v1), read before it was run

v1 is saved as `code/original/booking_v1.<ext>`, exactly as the assistant returned it: yes

**AC map.** One row per condition in v1. Quote the line.

| # | Line in v1 | AC it implements | Correct as written? If not, why |
| --- | --- | --- | --- |
| 1 | `if not (0 <= start < end <= MINUTES_PER_DAY): return False` | AC1 (day bounds and `start < end`) | Yes. `0 <=` rejects negative starts, `start < end` rejects zero-length and reversed, `<= 1440` lets a booking end at midnight. `MINUTES_PER_DAY = 1440`. |
| 2 | `if start <= now: return False` | AC1 (`start > now`) | Yes. It is the exact negation of `start > now`, so starting at `now` is rejected. |
| 3 | `if end - start > MAX_DURATION: return False` | AC2 (at most 120 minutes) | Yes. `MAX_DURATION = 120`; `>` lets exactly 120 through and rejects 121. |
| 4 | `if blocked: return False` | AC3 (room not blocked) | Yes. `blocked` is a Boolean by contract. |
| 5 | `for booked_start, booked_end in existing: if start < booked_end and booked_start < end: return False` | AC4 (no overlap, touching allowed) | Yes. Half-open overlap test; strict `<` on both sides lets `end == booked_start` and `start == booked_end` through. Every booking is examined before `True`; the list is only iterated. |
| 6 | `return True` | AC5 (True only when AC1–AC4 hold) | Yes. Reached only after all four checks pass; returns the Boolean `True`, and `existing` is never written. |

**Prediction before running:** I expect v1 to pass all six table cases and every F check. The places
I would watch are the `<=` in row 2 (Starts now) and the `>` in row 3 (exactly 2 hours), and both
are written the right way round.

**Anything in v1 that no AC asks for** (extra validation, a buffer between bookings, logging,
saving the booking, a different return type):

- Nothing. Two named constants (`MINUTES_PER_DAY`, `MAX_DURATION`) and a docstring, which change no behaviour. No type validation, no buffer, no saving, no sorting.

---

## 4. Task 3 — my tests

Base input for every row unless the row says otherwise: `now=540, blocked=False, existing=[(600, 660)]`.

| # | Test name | Request (start, end) | What differs from the base input | Expected | AC | Result on v1 | Result on final |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |
| 8 | | | | | | | |
| 9 | | | | | | | |
| 10 | | | | | | | |
| 11 | | | | | | | |

---

## 5. Task 4 — debugging with evidence

One row per defect you found — in v1, in a later version, or in your own tests. If v1 passed
everything, the row is the **new edge case you added**, with expected and actual equal, and the
cause column says why no change was needed.

| # | Input (the full call) | Expected | Actual | Cause (quote the line) | Fix | Who proposed the fix |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `can_book(1439, 1440, 1438, False, [(600, 660)])` — new edge case: the last minute of the day, with `now` one minute before it | `True` (AC1: `0 <= 1439 < 1440 <= 1440`, `1439 > 1438`; AC2: 1 minute; AC3 not blocked; AC4 no overlap) | `True` | No defect. v1 passed all 24 of my earlier tests and F1–F10 (checker line: "v1 … passes F1 … F10 - fails nothing"). The two lines that decide this case, `if not (0 <= start < end <= MINUTES_PER_DAY):` and `if start <= now:`, already use `<=` on the 1440 side and the negation of `start > now`. | None needed — test `test_last_minute_of_day_is_allowed` added and green. | — |

**The debug prompt I sent, and the assistant's answer** (leave the block empty if you did not use it):

Not used: nothing failed, so there was no failing test to send.

```text
```

---

## 6. Task 5 — the critique

**The assistant's critique, pasted unedited:**

```text
(paste here)
```

| # | Suggestion | accept / reject | Reason — cite the AC or the contract line | Suite after the change |
| --- | --- | --- | --- | --- |
| 1 | | accept / reject | | |
| 2 | | accept / reject | | |

---

## 7. Change log — v1 to final

| # | What changed (the line, before → after) | Why | Evidence: the test or check that moved |
| --- | --- | --- | --- |
| 1 | | | |

---

## 8. Evidence — real output

### 8.1 My suite, final run

Paste the **complete** terminal output. For Python: everything `python -m unittest -v` printed.

```text
(paste here)
```

### 8.2 The checker, final run

Paste the **complete** output of `python tests/check_booking.py`. Paste it **last**: if you edit
this file afterwards, run the checker again and paste again.

```text
(paste here)
```

### 8.3 Path B only — three faults I planted myself

Break your own function on purpose, one line at a time, run your suite, restore the line.

| # | Line I changed (before → after) | AC it breaks | Test that failed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

The three failing runs (Path A students leave this block empty):

```text
```

---

## 9. What still fails, and what the contract does not say

### 9.1 Checks I am keeping as FAIL or ERROR

The same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

### 9.2 Outside the contract

The contract says times are integers. It does not say what `can_book` does when one is not —
`600.5`, or the string `"600"`. What does **your** function do, and why is that the right call?

-

### 9.3 A bound that never decides

One of the bounds written in AC1 can never be the *only* reason a request is rejected. Which one,
and why?

-

---

## 10. Conclusion (120–180 words)

<!-- Answer all three, in your own words, without the assistant:
     (a) Explain the overlap condition in your final code — why those two comparisons, and why
         they let touching bookings through.
     (b) Which fault did your tests miss the longest, and what did the missing test have in common
         with the ones you already had?
     (c) What did you have to decide that neither the contract nor the assistant decided for you?
     Worthless: "the AI made a mistake and I fixed it."
     Worth everything: "F7 failed on can_book(570, 600, ...): v1 compared with <= on the start
     side, so a booking that ends exactly when another begins was rejected." -->

<!-- Write your conclusion below this line -->
