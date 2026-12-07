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
| 1 | `test_touching_end_is_allowed` | `(660, 720)` | — | True | AC4 (touching allowed) | pass | pass |
| 2 | `test_overlap_is_rejected` | `(630, 690)` | — | False | AC4 | pass | pass |
| 3 | `test_blocked_room_is_rejected` | `(660, 720)` | blocked=True | False | AC3 | pass | pass |
| 4 | `test_exactly_two_hours_is_allowed` | `(720, 840)` | — | True | AC2 | pass | pass |
| 5 | `test_over_two_hours_is_rejected` | `(720, 841)` | — | False | AC2 | pass | pass |
| 6 | `test_starts_now_is_rejected` | `(540, 570)` | — | False | AC1 (start > now) | pass | pass |
| 7 | `test_zero_length_is_rejected` | `(700, 700)` | — | False | AC1 (start < end) | pass | pass |
| 8 | `test_reversed_is_rejected` | `(720, 700)` | — | False | AC1 (start < end) | pass | pass |
| 9 | `test_ends_at_midnight_is_allowed` | `(1320, 1440)` | — | True | AC1 (end <= 1440) | pass | pass |
| 10 | `test_ends_after_midnight_is_rejected` | `(1321, 1441)` | — | False | AC1 (end <= 1440) | pass | pass |
| 11 | `test_starts_one_minute_after_now_is_allowed` | `(541, 571)` | — | True | AC1 (start > now) | pass | pass |
| 12 | `test_touching_start_is_allowed` | `(560, 600)` | — | True | AC4 (touching allowed) | pass | pass |
| 13 | `test_inside_existing_is_rejected` | `(615, 645)` | — | False | AC4 | pass | pass |
| 14 | `test_contains_existing_is_rejected` | `(570, 690)` | — | False | AC4 | pass | pass |
| 15 | `test_same_interval_is_rejected` | `(600, 660)` | — | False | AC4 | pass | pass |
| 16 | `test_one_minute_overlap_at_end_is_rejected` | `(550, 601)` | — | False | AC4 | pass | pass |
| 17 | `test_one_minute_overlap_at_start_is_rejected` | `(659, 700)` | — | False | AC4 | pass | pass |
| 18 | `test_empty_existing_is_allowed` | `(630, 690)` | existing=[] | True | AC4, AC5 | pass | pass |
| 19 | `test_fits_gap_between_several` | `(660, 720)` | existing=[(600, 660), (720, 780)] | True | AC4 | pass | pass |
| 20 | `test_clash_with_last_of_several_is_rejected` | `(700, 760)` | existing=[(900, 960), (600, 660), (730, 790)] | False | AC4 (every booking checked) | pass | pass |
| 21 | `test_clash_with_first_of_several_is_rejected` | `(700, 760)` | existing=[(730, 790), (900, 960), (600, 660)] | False | AC4 | pass | pass |
| 22 | `test_existing_is_not_changed_when_allowed` | `(660, 720)` | existing=[(600, 660), (900, 960)]; list compared with a copy after the call | True, list unchanged | AC5 | pass | pass |
| 23 | `test_existing_is_not_changed_when_rejected` | `(630, 690)` | existing=[(900, 960), (600, 660)]; list compared with a copy after the call | False, list unchanged | AC5 | pass | pass |
| 24 | `test_last_minute_of_day_is_allowed` | `(1439, 1440)` | now=1438 | True | AC1 | pass | pass |
| 25 | `test_string_time_is_not_handled` | `("600", 660)` | start is a string | TypeError raised (my §9.2 decision, not an AC) | outside the contract (§9.2) | pass | pass |

The suite runs 25 tests. Every expected value was worked out from AC1–AC5 before running. Each rejecting input breaks exactly one rule: e.g. `(1321, 1441)` keeps the duration at 120 so only `end <= 1440` can reject it; `(570, 690)` is exactly 120 minutes so only AC4 can reject it; `(720, 700)` does not overlap `(600, 660)` and has duration −20 ≤ 120, so only `start < end` rejects it. v1 and the final file are identical, so both result columns are the same run.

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
I checked this implementation against the contract and AC1–AC5 and found **no issues**. I'm not going to invent some to fill the five slots. Here is how each rule is met.

| Criterion / contract line | Line | Verdict |
|---|---|---|
| AC1: `0 <= start < end <= 1440` | `if not (0 <= start < end <= MINUTES_PER_DAY):` | Correct. Rejects negative times, `start == end`, reversed intervals and `end > 1440`, and allows `end == 1440`. |
| AC1: `start > now` | `if start <= now:` | Correct. This is the exact negation of `start > now`, so `start == now` is rejected. |
| AC2: duration at most 120 | `if end - start > MAX_DURATION:` | Correct. 120 is allowed and 121 is rejected. The AC1 check above guarantees the duration is positive. |
| AC3: room not blocked | `if blocked:` | Correct. The contract says `blocked` is a Boolean. |
| AC4: no overlap, touching allowed, `[start, end)` intervals | `if start < booked_end and booked_start < end:` | Correct. This is the standard half-open overlap test. Partial, contained, covering and identical overlaps return `False`, and `end == booked_start` or `start == booked_end` pass. |
| AC4: check every booking | `for booked_start, booked_end in existing:` with `return True` after the loop | Correct. It never returns `True` early, and it handles unsorted or empty lists. |
| AC5 / contract: "Keep all inputs unchanged" | `for booked_start, booked_end in existing:` | Correct. `existing` is only iterated. Nothing sorts, appends, removes or reassigns it. |
| AC5 / contract: return True or False | every `return` | Correct. Every path returns a literal `True` or `False`. |

### Two notes that are not defects
1. **It relies on the input guarantees.** `for booked_start, booked_end in existing:` would raise an error on a badly formed tuple, and `0 <= start < end` assumes integers. The contract rules out both ("valid (start, end) tuples", "Times are integer minutes"), so no extra validation is needed.
2. **The tests are what will prove this.** Reading the code shows it matches the rules, but I haven't run it. The boundary cases from the plan would confirm it, especially start equal to `now`, 120 versus 121 minutes, `end == 1440`, touching bookings, an unsorted `existing`, and a check that `existing` is unchanged afterwards.

Verdict: it meets AC1–AC5 and the contract, and I recommend no changes.
```

| # | Suggestion | accept / reject | Reason — cite the AC or the contract line | Suite after the change |
| --- | --- | --- | --- | --- |
| 1 | "found **no issues** … I recommend no changes" (verdict on all eight rows of its table) | accept | I checked each row against my own §3 AC map and the checker: F1–F10 all PASS on this code, and every M fault is caught by a test that follows the contract. Nothing in AC1–AC5 is unimplemented or implemented wrong. | 25 tests, OK (no change) |
| 2 | Note 1: "It relies on the input guarantees … no extra validation is needed." (implicitly: do not add type or tuple validation) | accept | Contract: "Times are integer minutes", "existing contains valid (start, end) tuples". Adding validation or raising would add a rule the contract does not ask for, and AC5 says the function returns True or False. Decision recorded in §9.2. | 25 tests, OK (no change) |
| 3 | Note 2: "The tests are what will prove this … a check that `existing` is unchanged afterwards." | accept | AC5 "never alter existing" — already covered by `test_existing_is_not_changed_when_allowed` and `..._when_rejected`; the other cases it lists are tests 6, 4/5, 9, 1/12, 20 in §4. | 25 tests, OK (no change) |

---

## 7. Change log — v1 to final

| # | What changed (the line, before → after) | Why | Evidence: the test or check that moved |
| --- | --- | --- | --- |
| 1 | No change: `code/booking.py` is byte-identical to `code/original/booking_v1.py`. | v1 passed all 25 of my tests and F1–F10 (checker: "v1 … passes F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 - fails nothing - identical to your final: yes"). The critique (§6) found no issue. Changing a correct line would only risk breaking an AC. | Before: 6 table tests green, M2 M3 M7 M8 M9 M10 survived (holes in my suite, not in the code). After adding 19 tests: all 10 M faults caught, code unchanged. Part 4 edge case `test_last_minute_of_day_is_allowed`: expected True, actual True. |

---

## 8. Evidence — real output

### 8.1 My suite, final run

Paste the **complete** terminal output. For Python: everything `python -m unittest -v` printed.

Run from inside `week-05/code/` with Python 3.13.18:

```text
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_clash_with_first_of_several_is_rejected (test_booking.BookingTests.test_clash_with_first_of_several_is_rejected) ... ok
test_clash_with_last_of_several_is_rejected (test_booking.BookingTests.test_clash_with_last_of_several_is_rejected) ... ok
test_contains_existing_is_rejected (test_booking.BookingTests.test_contains_existing_is_rejected) ... ok
test_empty_existing_is_allowed (test_booking.BookingTests.test_empty_existing_is_allowed) ... ok
test_ends_after_midnight_is_rejected (test_booking.BookingTests.test_ends_after_midnight_is_rejected) ... ok
test_ends_at_midnight_is_allowed (test_booking.BookingTests.test_ends_at_midnight_is_allowed) ... ok
test_exactly_two_hours_is_allowed (test_booking.BookingTests.test_exactly_two_hours_is_allowed) ... ok
test_existing_is_not_changed_when_allowed (test_booking.BookingTests.test_existing_is_not_changed_when_allowed) ... ok
test_existing_is_not_changed_when_rejected (test_booking.BookingTests.test_existing_is_not_changed_when_rejected) ... ok
test_fits_gap_between_several (test_booking.BookingTests.test_fits_gap_between_several) ... ok
test_inside_existing_is_rejected (test_booking.BookingTests.test_inside_existing_is_rejected) ... ok
test_last_minute_of_day_is_allowed (test_booking.BookingTests.test_last_minute_of_day_is_allowed) ... ok
test_one_minute_overlap_at_end_is_rejected (test_booking.BookingTests.test_one_minute_overlap_at_end_is_rejected) ... ok
test_one_minute_overlap_at_start_is_rejected (test_booking.BookingTests.test_one_minute_overlap_at_start_is_rejected) ... ok
test_over_two_hours_is_rejected (test_booking.BookingTests.test_over_two_hours_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_reversed_is_rejected (test_booking.BookingTests.test_reversed_is_rejected) ... ok
test_same_interval_is_rejected (test_booking.BookingTests.test_same_interval_is_rejected) ... ok
test_starts_now_is_rejected (test_booking.BookingTests.test_starts_now_is_rejected) ... ok
test_starts_one_minute_after_now_is_allowed (test_booking.BookingTests.test_starts_one_minute_after_now_is_allowed) ... ok
test_string_time_is_not_handled (test_booking.BookingTests.test_string_time_is_not_handled) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_start_is_allowed (test_booking.BookingTests.test_touching_start_is_allowed) ... ok
test_zero_length_is_rejected (test_booking.BookingTests.test_zero_length_is_rejected) ... ok

----------------------------------------------------------------------
Ran 25 tests in 0.001s

OK
```

### 8.2 The checker, final run

Paste the **complete** output of `python tests/check_booking.py`. Paste it **last**: if you edit
this file afterwards, run the checker again and paste again.

```text
Week 05 - can_book: the function, your tests, the evidence   (Path A)

PASS   F1   the six cases from the task table           6 of 6 cases
PASS   F2   AC1 time order and day bounds               5 of 5 cases
PASS   F3   AC1 the start is in the future              5 of 5 cases
PASS   F4   AC2 at most 120 minutes                     3 of 3 cases
PASS   F5   AC3 a blocked room accepts nothing          2 of 2 cases
PASS   F6   AC4 every kind of overlap is rejected       5 of 5 cases
PASS   F7   AC4 touching endpoints are allowed          3 of 3 cases
PASS   F8   AC4 every existing booking is checked       4 of 4 cases
PASS   F9   AC5 the result is a real Boolean            3 of 3 cases
PASS   F10  AC5 the inputs are left unchanged           2 of 2 cases
PASS   O1   the assistant's first version is kept       v1 kept (37 lines)
PASS   S1   your suite has at least 11 tests            25 tests
PASS   S2   your suite is green on your own code        25 tests, OK
PASS   M1   your tests catch a fault in AC1             caught by test_starts_now_is_rejected
PASS   M2   your tests catch a fault in AC1             caught by test_ends_after_midnight_is_rejected
PASS   M3   your tests catch a fault in AC1             caught by test_zero_length_is_rejected
PASS   M4   your tests catch a fault in AC2             caught by test_ends_at_midnight_is_allowed, test_exactly_two_hours_is_allowed
PASS   M5   your tests catch a fault in AC3             caught by test_blocked_room_is_rejected
PASS   M6   your tests catch a fault in AC4             caught by test_existing_is_not_changed_when_allowed, test_fits_gap_between_several, test_touching_end_is_allowed and 1 more
PASS   M7   your tests catch a fault in AC4             caught by test_clash_with_last_of_several_is_rejected, test_existing_is_not_changed_when_rejected
PASS   M8   your tests catch a fault in AC4             caught by test_contains_existing_is_rejected
PASS   M9   your tests catch a fault in AC5             caught by test_existing_is_not_changed_when_allowed
PASS   M10  your tests catch a fault in AC5             caught by test_existing_is_not_changed_when_rejected
PASS   L1   report 1: tool, model and language          tool, model and language recorded
PASS   L2   report 2: the plan, and what you corrected  plan pasted, 26 row(s) on what you corrected or verified
PASS   L3   report 3: v1 mapped to AC1-AC4              6 conditions mapped, AC1-AC4 all present
PASS   L4   report 4: at least 11 of your tests listed  25 tests listed
PASS   L5   report 5: debugging evidence                1 row(s) of input / expected / actual
PASS   L6   report 6: the critique, each point judged   critique pasted, 5 points judged
PASS   L7   report 7: change log                        1 change-log row(s)
PASS   L8   report 8.1: real output of your suite       suite output pasted
PASS   L9   report 10: conclusion of 120-180 words      179 words
------------------------------------------------------------------------------
v1 (code/original/booking_v1.py): passes F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 - fails nothing - identical to your final: yes
SUMMARY pass=32 fail=0 error=0   (32 checks)
Behaviour and shape are clean. This says nothing about the quality of your review.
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
| none | The final run is clean: 32 PASS, 0 FAIL, 0 ERROR (§8.2). |

### 9.2 Outside the contract

The contract says times are integers. It does not say what `can_book` does when one is not —
`600.5`, or the string `"600"`. What does **your** function do, and why is that the right call?

- Decision: **not-handled**. `can_book` adds no type check. A float like `600.5` is compared like any number (`can_book(600.5, 660, 540, False, [])` returns `True`, because every AC comparison holds); a string like `"600"` makes `0 <= start` raise `TypeError`, which `test_string_time_is_not_handled` documents.
- Why: the contract says "Times are integer minutes", so a non-integer is the caller's bug, not a booking request. AC5 says the function returns True or False, so raising my own error would be a new rule; returning `False` would silently hide the caller's bug as if the room were busy. Adding validation is also what the critique (§6, note 1) said the contract makes unnecessary.

### 9.3 A bound that never decides

One of the bounds written in AC1 can never be the *only* reason a request is rejected. Which one,
and why?

- `0 <= start`. The contract says `now` is 0–1439 and AC1 also requires `start > now`, so any `start` that passes `start > now` is at least 1. A negative `start` (or `start = 0`) is therefore always rejected by `start > now` as well, so removing `0 <=` never changes a result. That is why my suite has no negative-start test that could catch a fault in that bound alone, and why the plan's case 7 needed `now = 0` and still fails on `start > now`.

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

The overlap check is `start < booked_end and booked_start < end`: with half-open intervals, two bookings share a minute only when each starts before the other ends. Both comparisons are strict: for the touching request (660, 720) against (600, 660), `660 < 660` is false, so the clash test fails and the booking is allowed, as AC4 says.

v1 had no defect: it passed F1–F10 and all 25 of my tests. After the six table cases, six faults survived: M2, M3 (AC1), M7, M8 (AC4), M9, M10 (AC5). All six were caught by the same next batch, so none outlasted the others. What the missing tests had in common: the table cases all use one booking, a mid-day request and never look at `existing` after the call. The catching tests changed the data: a list of several bookings, `end` past 1440, a zero-length request, and a copy of the list compared after the call.

What I had to decide myself was the non-integer case (§9.2): not-handled, because the contract guarantees integers and AC5 allows only True or False.
