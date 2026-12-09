# Week 13 — Lab report

**Name:** Muhammad Ismoilov
**Group:** Monday 16:00-19:00
**Date:** 8 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 58ed856 |
| Stack (language, framework, test runner) | JavaScript (ES modules), no framework, Node.js built-in test runner (`node --test`), Node v22 |
| Test command | `cd week-13/app && npm test` |
| My GitHub username | asoevmuhammadjon8-cpu |
| My reviewer's GitHub username (reviews my PR) | nurassylgalym |
| The classmate whose PR I review (GitHub username) | nurassylgalym |
| AI chat for Parts 7–8 (tool) | Claude (a separate chat context, no tools, no file access) |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` (no dependencies: nothing to install) |
| Test command in `app/README.md` | `npm test` (runs `node --test tests/*.test.js`) |
| What `app/.gitignore` excludes | `.env` and `.env.*` (except `.env.example`), `node_modules/`, `dist/`, `build/`, `coverage/`, `.venv/`, `__pycache__/`, `*.log`, `.DS_Store` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:7:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test
> test
> node --test tests/*.test.js

TAP version 13
# Subtest: T1 valid free interval
ok 1 - T1 valid free interval
  ---
  duration_ms: 0.931622
  type: 'test'
  ...
# Subtest: T2 overlap with B1
ok 2 - T2 overlap with B1
  ---
  duration_ms: 0.216713
  type: 'test'
  ...
# Subtest: T3 blocked room
ok 3 - T3 blocked room
  ---
  duration_ms: 0.120766
  type: 'test'
  ...
# Subtest: T4 duration 0
ok 4 - T4 duration 0
  ---
  duration_ms: 0.061102
  type: 'test'
  ...
# Subtest: T5 duration 121
ok 5 - T5 duration 121
  ---
  duration_ms: 0.122827
  type: 'test'
  ...
# Subtest: T6 past start
ok 6 - T6 past start
  ---
  duration_ms: 0.054869
  type: 'test'
  ...
# Subtest: T7 adjacent to B2
ok 7 - T7 adjacent to B2
  ---
  duration_ms: 0.086756
  type: 'test'
  ...
# Subtest: T8 bookings unchanged after T1-T7
ok 8 - T8 bookings unchanged after T1-T7
  ---
  duration_ms: 0.629207
  type: 'test'
  ...
# Subtest: rule order: invalid_time before past_time (08:00, 0 min)
ok 9 - rule order: invalid_time before past_time (08:00, 0 min)
  ---
  duration_ms: 0.207252
  type: 'test'
  ...
# Subtest: rule order: past_time before too_long (08:00, 121 min)
ok 10 - rule order: past_time before too_long (08:00, 121 min)
  ---
  duration_ms: 0.243505
  type: 'test'
  ...
# Subtest: rule order: too_long before room_blocked
ok 11 - rule order: too_long before room_blocked
  ---
  duration_ms: 0.102497
  type: 'test'
  ...
# Subtest: rule order: room_blocked before overlap
ok 12 - rule order: room_blocked before overlap
  ---
  duration_ms: 0.077174
  type: 'test'
  ...
# Subtest: hostile or malformed durations are invalid_time
ok 13 - hostile or malformed durations are invalid_time
  ---
  duration_ms: 0.0802
  type: 'test'
  ...
# Subtest: end after 24:00 is invalid_time, ending exactly 24:00 is allowed
ok 14 - end after 24:00 is invalid_time, ending exactly 24:00 is allowed
  ---
  duration_ms: 0.066399
  type: 'test'
  ...
# Subtest: start equal to now is past_time
ok 15 - start equal to now is past_time
  ---
  duration_ms: 0.044601
  type: 'test'
  ...
# Subtest: ending exactly when B1 starts is not an overlap
ok 16 - ending exactly when B1 starts is not an overlap
  ---
  duration_ms: 0.045112
  type: 'test'
  ...
# Subtest: validateRequest is pure and returns minutes
ok 17 - validateRequest is pure and returns minutes
  ---
  duration_ms: 0.055722
  type: 'test'
  ...
1..17
# tests 17
# suites 0
# pass 17
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 62.88934
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #12 | #13 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | 11:30 + 121 min gives `too_long` with "A booking can last at most 120 minutes.": the limit, but not what was entered or what to do | no test pins the 121-minute message: T5 only checks `too_long` and a non-empty message |
| Expected behaviour | same `too_long`, message names 120, names 121 and says what to do (choose 120 or less, or split the booking) | a C3 test that fails if the code stops being `too_long` or the message stops naming 120 and 121 |
| Acceptance criteria | AC2 (121 still `too_long`, C2 120 still `available`); AC6 (message names 120, 121 and what to do); AC5 (C1-C7 codes unchanged, B1/B2 unchanged) | C3 checked (code, isAvailable, message naming 120 and 121); C2 still `available`; whole suite passes, bookings unchanged (AC5) |
| Owner (assignee) | asoevmuhammadjon8-cpu | asoevmuhammadjon8-cpu |
| Labels | enhancement | test |
| Status (board column or open / closed) | open | open |
| Linked to | #13 (and PR #14) | #12 ("Related to #12" in its body), and PR #14 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png` is the repository's issue list (filter `is:issue state:open`): 2 open, 0 closed. #13 "Add a regression test for 121 minutes" with the label `test`, and #12 "Improve feedback for invalid duration > 120" with the label `enhancement`, both opened by and assigned to asoevmuhammadjon8-cpu (avatar on the right).

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13, at the baseline 58ed856 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| f56109a | Explain the 120-minute limit for long requests (#12) | #12 |
| 031a1fa | Add the C3 regression test for 121 minutes (#13) | #13 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/availability.js | `too_long` message names the duration entered and `MAX_DURATION` (120) and says what to do; the message function receives the validation result | #12 |
| src/validate.js | the `too_long` result also carries `duration` (the parsed whole number); the rule and its order are unchanged | #12 |
| tests/duration-feedback.test.js | new: C3 (code, isAvailable, exact message), 150 min and text input '121', C2 boundary `available`, C7 bookings unchanged | #13 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. |
| After the merge (week-13, merge commit da702e4) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time · Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | invalid_time · Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | available | available · Room A-101 is available 11:30-13:30. | available · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | too_long, with the new message | too_long · A booking can last at most 120 minutes. | too_long · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. | PASS |
| C4 | 10:30, 60 min | overlap | overlap · Overlaps the booking B1 10:00-11:00. | overlap · Overlaps the booking B1 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked · Room A-101 is blocked. | room_blocked · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | available | available · Room A-101 is available 13:00-14:00. | available · Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | unchanged | unchanged · B1 10:00-11:00, B2 14:00-15:00 | unchanged · B1 10:00-11:00, B2 14:00-15:00 | PASS |

All seven were run with `now` 09:00 by calling `checkAvailability` in Node, on a checkout of the baseline 58ed856 and on fix/duration-feedback 031a1fa; C3 was also run in the page (5.3).

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`app/tests/duration-feedback.test.js`, test "C3: 121 minutes is too_long and says the limit" (with "C3: the message names the duration that was typed, not a fixed number", "C2: 120 minutes, the limit, is still available (ends 13:30)" and "C7: bookings unchanged after the C2 and C3 checks"). Run against the baseline code it fails 2 of 4 (both C3 tests), so it pins the change.

The test command and its **real** output on the branch:

```text
$ cd week-13/app && npm test
> test
> node --test tests/*.test.js

TAP version 13
# Subtest: T1 valid free interval
ok 1 - T1 valid free interval
  ---
  duration_ms: 0.873654
  type: 'test'
  ...
# Subtest: T2 overlap with B1
ok 2 - T2 overlap with B1
  ---
  duration_ms: 0.219691
  type: 'test'
  ...
# Subtest: T3 blocked room
ok 3 - T3 blocked room
  ---
  duration_ms: 0.089158
  type: 'test'
  ...
# Subtest: T4 duration 0
ok 4 - T4 duration 0
  ---
  duration_ms: 0.080646
  type: 'test'
  ...
# Subtest: T5 duration 121
ok 5 - T5 duration 121
  ---
  duration_ms: 0.237618
  type: 'test'
  ...
# Subtest: T6 past start
ok 6 - T6 past start
  ---
  duration_ms: 0.086636
  type: 'test'
  ...
# Subtest: T7 adjacent to B2
ok 7 - T7 adjacent to B2
  ---
  duration_ms: 0.147514
  type: 'test'
  ...
# Subtest: T8 bookings unchanged after T1-T7
ok 8 - T8 bookings unchanged after T1-T7
  ---
  duration_ms: 0.913284
  type: 'test'
  ...
# Subtest: rule order: invalid_time before past_time (08:00, 0 min)
ok 9 - rule order: invalid_time before past_time (08:00, 0 min)
  ---
  duration_ms: 0.261278
  type: 'test'
  ...
# Subtest: rule order: past_time before too_long (08:00, 121 min)
ok 10 - rule order: past_time before too_long (08:00, 121 min)
  ---
  duration_ms: 0.344392
  type: 'test'
  ...
# Subtest: rule order: too_long before room_blocked
ok 11 - rule order: too_long before room_blocked
  ---
  duration_ms: 0.203237
  type: 'test'
  ...
# Subtest: rule order: room_blocked before overlap
ok 12 - rule order: room_blocked before overlap
  ---
  duration_ms: 0.095556
  type: 'test'
  ...
# Subtest: hostile or malformed durations are invalid_time
ok 13 - hostile or malformed durations are invalid_time
  ---
  duration_ms: 0.083513
  type: 'test'
  ...
# Subtest: end after 24:00 is invalid_time, ending exactly 24:00 is allowed
ok 14 - end after 24:00 is invalid_time, ending exactly 24:00 is allowed
  ---
  duration_ms: 0.064147
  type: 'test'
  ...
# Subtest: start equal to now is past_time
ok 15 - start equal to now is past_time
  ---
  duration_ms: 0.056434
  type: 'test'
  ...
# Subtest: ending exactly when B1 starts is not an overlap
ok 16 - ending exactly when B1 starts is not an overlap
  ---
  duration_ms: 0.058921
  type: 'test'
  ...
# Subtest: validateRequest is pure and returns minutes
ok 17 - validateRequest is pure and returns minutes
  ---
  duration_ms: 0.077418
  type: 'test'
  ...
# Subtest: C3: 121 minutes is too_long and says the limit
ok 18 - C3: 121 minutes is too_long and says the limit
  ---
  duration_ms: 0.935949
  type: 'test'
  ...
# Subtest: C3: the message names the duration that was typed, not a fixed number
ok 19 - C3: the message names the duration that was typed, not a fixed number
  ---
  duration_ms: 0.205228
  type: 'test'
  ...
# Subtest: C2: 120 minutes, the limit, is still available (ends 13:30)
ok 20 - C2: 120 minutes, the limit, is still available (ends 13:30)
  ---
  duration_ms: 1.138657
  type: 'test'
  ...
# Subtest: C7: bookings unchanged after the C2 and C3 checks
ok 21 - C7: bookings unchanged after the C2 and C3 checks
  ---
  duration_ms: 0.654453
  type: 'test'
  ...
1..21
# tests 21
# suites 0
# pass 21
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 119.151029
```

The same suite on `week-13` **after the merge** of PR #14 (merge commit da702e4, run at ac086fc, which only adds the `.gitignore`/package-name fixes from the review on #15): 21 tests, 21 pass, 0 fail.

```text
$ cd week-13/app && npm test

> test
> node --test tests/*.test.js

TAP version 13
# Subtest: T1 valid free interval
ok 1 - T1 valid free interval
  ---
  duration_ms: 0.979119
  type: 'test'
  ...
# Subtest: T2 overlap with B1
ok 2 - T2 overlap with B1
  ---
  duration_ms: 0.171756
  type: 'test'
  ...
# Subtest: T3 blocked room
ok 3 - T3 blocked room
  ---
  duration_ms: 0.083567
  type: 'test'
  ...
# Subtest: T4 duration 0
ok 4 - T4 duration 0
  ---
  duration_ms: 0.065484
  type: 'test'
  ...
# Subtest: T5 duration 121
ok 5 - T5 duration 121
  ---
  duration_ms: 0.13359
  type: 'test'
  ...
# Subtest: T6 past start
ok 6 - T6 past start
  ---
  duration_ms: 0.091144
  type: 'test'
  ...
# Subtest: T7 adjacent to B2
ok 7 - T7 adjacent to B2
  ---
  duration_ms: 0.110376
  type: 'test'
  ...
# Subtest: T8 bookings unchanged after T1-T7
ok 8 - T8 bookings unchanged after T1-T7
  ---
  duration_ms: 2.113787
  type: 'test'
  ...
# Subtest: rule order: invalid_time before past_time (08:00, 0 min)
ok 9 - rule order: invalid_time before past_time (08:00, 0 min)
  ---
  duration_ms: 0.467467
  type: 'test'
  ...
# Subtest: rule order: past_time before too_long (08:00, 121 min)
ok 10 - rule order: past_time before too_long (08:00, 121 min)
  ---
  duration_ms: 0.485884
  type: 'test'
  ...
# Subtest: rule order: too_long before room_blocked
ok 11 - rule order: too_long before room_blocked
  ---
  duration_ms: 0.253565
  type: 'test'
  ...
# Subtest: rule order: room_blocked before overlap
ok 12 - rule order: room_blocked before overlap
  ---
  duration_ms: 0.137326
  type: 'test'
  ...
# Subtest: hostile or malformed durations are invalid_time
ok 13 - hostile or malformed durations are invalid_time
  ---
  duration_ms: 0.198991
  type: 'test'
  ...
# Subtest: end after 24:00 is invalid_time, ending exactly 24:00 is allowed
ok 14 - end after 24:00 is invalid_time, ending exactly 24:00 is allowed
  ---
  duration_ms: 0.11346
  type: 'test'
  ...
# Subtest: start equal to now is past_time
ok 15 - start equal to now is past_time
  ---
  duration_ms: 0.078809
  type: 'test'
  ...
# Subtest: ending exactly when B1 starts is not an overlap
ok 16 - ending exactly when B1 starts is not an overlap
  ---
  duration_ms: 0.079724
  type: 'test'
  ...
# Subtest: validateRequest is pure and returns minutes
ok 17 - validateRequest is pure and returns minutes
  ---
  duration_ms: 0.094088
  type: 'test'
  ...
# Subtest: C3: 121 minutes is too_long and says the limit
ok 18 - C3: 121 minutes is too_long and says the limit
  ---
  duration_ms: 1.073008
  type: 'test'
  ...
# Subtest: C3: the message names the duration that was typed, not a fixed number
ok 19 - C3: the message names the duration that was typed, not a fixed number
  ---
  duration_ms: 0.173188
  type: 'test'
  ...
# Subtest: C2: 120 minutes, the limit, is still available (ends 13:30)
ok 20 - C2: 120 minutes, the limit, is still available (ends 13:30)
  ---
  duration_ms: 1.970352
  type: 'test'
  ...
# Subtest: C7: bookings unchanged after the C2 and C3 checks
ok 21 - C7: bookings unchanged after the C2 and C3 checks
  ---
  duration_ms: 0.720573
  type: 'test'
  ...
1..21
# tests 21
# suites 0
# pass 21
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 132.563594
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both are the real page (`index.html`, served with `python3 -m http.server`) after entering start 11:30, duration 121, room blocked no, now 09:00 and pressing Check availability; a yellow label at the top names the build. `before.png` (baseline 58ed856): Unavailable, isAvailable false, reasonCode too_long, message "A booking can last at most 120 minutes." `after.png` (fix/duration-feedback 031a1fa): the same decision and reason code, with the message "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking." The bookings list shows B1 and B2 unchanged in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit in the 121-minute message (#12, #13) |
| Issues linked | #12 and #13 |

The description as it stands on GitHub, pasted:

```text
## Problem
Addresses #12 and #13. The base is `week-13`, not `main`, so both issues are closed by hand after a merge.

- **#12** - for 11:30 + 121 min the checker answered `too_long` with "A booking can last at most 120 minutes.": it named the limit but not what the student typed or what to do (AC6).
- **#13** - no test pinned that message, so it could regress silently.

The reason code stays `too_long`. No booking decision, rule order or booking (B1 10:00-11:00, B2 14:00-15:00) changes (AC2, AC5).

## Changed files
| File | Change | Issue |
| --- | --- | --- |
| `week-13/app/src/availability.js` | `too_long` message now: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking." (uses `MAX_DURATION`, not a literal 120) | #12 |
| `week-13/app/src/validate.js` | the `too_long` result also returns `duration`, so the message can name it; the rule itself is unchanged | #12 |
| `week-13/app/tests/duration-feedback.test.js` | new: C3 (code + exact message, names 120 and 121), a second duration (150), C2 boundary still `available`, C7 bookings unchanged | #13 |

3 files, +42 / -6. Nothing outside `week-13/app/`.

## Test evidence
`cd week-13/app && npm test` on this branch: **21 tests, 21 pass, 0 fail** (17 existing + 4 new). The new test file fails 2 of 4 on the baseline `58ed856`, so it really pins the change.

| Case | Input | Before (58ed856) | After (this branch) |
| --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` |
| C2 | 11:30, 120 min | `available` 11:30-13:30 | `available` 11:30-13:30 |
| C3 | 11:30, 121 min | `too_long` "A booking can last at most 120 minutes." | `too_long` "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking." |
| C4 | 10:30, 60 min | `overlap` (B1) | `overlap` (B1) |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` |
| C6 | 13:00, 60 min | `available` 13:00-14:00 | `available` 13:00-14:00 |
| C7 | after C1-C6 | unchanged: B1, B2 | unchanged: B1, B2 |

Every reason code is the same before and after; only C3's message changed.

Before:
![before](https://github.com/asoevmuhammadjon8-cpu/se-practice/blob/week-13/week-13/evidence/before.png?raw=true)

After:
![after](https://github.com/asoevmuhammadjon8-cpu/se-practice/blob/week-13/week-13/evidence/after.png?raw=true)

## Risks
- `validateRequest` now returns an extra `duration` field for `too_long`. Only `availability.js` reads it; any other caller that compared the whole object would see a new key (none in this repo).
- The message is built from the parsed whole number, not the raw text, so input such as `+121` is shown as `121`. Non-numeric input never reaches this message (it is `invalid_time` first).
- The page shows the message with `textContent`, so the duration cannot inject markup.
- Low risk overall: one message, no rule order or data change; rollback is reverting the two commits.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | nurassylgalym |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | In `duration-feedback.test.js`, the two `assert.match` lines after the exact `assert.equal` on the message don't add anything — the equal already pins both numbers. Could drop them or keep them as documentation, either way. | Agreed that they are redundant while the exact `assert.equal` (line 15) stays. Kept on purpose: they document which part of the sentence is the limit (`120 minutes`) and which is what was typed (`^121 minutes`), and they still guard both if the exact sentence is ever relaxed. A new commit would also have landed after the approval at 031a1fa. ([reply on #14](https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#issuecomment-7526777814)) | no: kept as documentation (the reviewer allowed either); the merged commit is exactly the approved 031a1fa |
| 2 | The base is `week-13`, so #12 and #13 won't auto-close — don't forget to close them by hand after the merge, like you wrote. | Agreed: after merging I close both by hand with "Fixed by #14". ([reply on #14](https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#issuecomment-7526777814)) | no code change: #12 and #13 closed by hand with "Fixed by #14" right after the merge da702e4 |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->

Diff is small, focused, nothing outside `week-13/app/`. Approving.

([review on #14](https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#pullrequestreview-6246254731), APPROVED at 031a1fa, 8 December 2026. Before approving he ran `npm test` on the branch, 21/21, and checked C3, the C2 boundary, the rule order and the inputs `'0121'`, `'+121'` and `99999`.)

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/nurassylgalym/se-practice/pull/21 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | `check.test.ts` lines 73–74: the two `toContain` lines add nothing after the exact `toBe` on line 72, and on their own they are weak (`toContain('120')` passes for "1200" or "11:20"); drop them or word-bound them, e.g. `toMatch(/\b120 minutes\b/)` and `toMatch(/^121 minutes\b/)`. Not blocking. | Agreed the exact `toBe` already pins both numbers and `toContain('120')` would pass on "1200"; kept them out of #21 so the merged commit stays the approved 7823527, and moved the word-bounded `toMatch` version into follow-up #24. ([reply](https://github.com/nurassylgalym/se-practice/pull/21#discussion_r4845948821)) | no in #21: moved to follow-up issue #24 |
| 2 | `check.test.ts` line 76: C2 is the boundary, but only the code, `isAvailable` and the message length are checked; pin the exact `Room A-101 is available 11:30-13:30.` so an off-by-one in `end` would be caught. | Agreed C2 is the boundary and only checks the code; he got the same `Room A-101 is available 11:30-13:30.`; not changed so the approved commit doesn't move, pinning the exact C2 message is the first item in #24. ([reply](https://github.com/nurassylgalym/se-practice/pull/21#discussion_r4845951034)) | no in #21: first item of follow-up #24 |
| 3 | `rules.ts` line 20: the number is the parsed duration (`'0121'` and `' 121 '` give "121 minutes", 150 gives "150 minutes"), good; but `120` is now a literal in the message and separately in `booking.ts` line 21 (`end - start > 120`), so the rule and the message could drift with no failing test; a shared `MAX_DURATION` would prevent it. Not blocking for #19. | Agreed he hadn't noticed the separate `120` in `booking.ts`; one `MAX_DURATION` used by both would stop them drifting, but it touches `availabilityReason`, which #19 deliberately didn't, so it is its own change in #24. ([reply](https://github.com/nurassylgalym/se-practice/pull/21#discussion_r4845951737)) | no in #21: separate change in follow-up #24 |
| 4 | (review summary) `'+121'` is `invalid_time` "Enter a duration from 1 to 120 minutes." on both branches because `validation.ts` uses `/^-?\d+$/`; unchanged by the PR, but is it intended? If not, a separate issue. | Intended for this week: rule 1 (README 3.3) requires a whole number and `validation.ts` has used `/^-?\d+$/` since Week 12, so `+121` was `invalid_time` before and after; changing it would change C1-style inputs; whether to accept a leading `+` is the last item in #24. ([reply](https://github.com/nurassylgalym/se-practice/pull/21#issuecomment-7527513870)) | no: behaviour intended for Week 13; question recorded in #24 |

What I ran before deciding: `cd week-13/app && npm ci && npm test` on `week-13` (dba9eb9): 3 files, 86 passed; on `fix/duration-feedback` (7823527): 3 files, 88 passed; `tsc --noEmit` clean. C1–C7 by calling `checkRoom` on both branches: identical reason codes (C1 `invalid_time`, C2 `available` 11:30-13:30, C3 `too_long`, C4 `overlap`, C5 `room_blocked`, C6 `available` 13:00-14:00, C7 B1/B2 unchanged), only C3's message new. Unusual inputs: `'0121'` → `too_long` "121 minutes…", `'+121'`, `'1.5'` and `''` → `invalid_time`, all the same codes as on `week-13`. `booking.ts` (rule order) and `data.ts` (B1/B2) are not in the diff.

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->

All 88 tests pass, every C1–C7 reason code is identical before and after, and the diff is two focused files inside `week-13/app/src/check/` that change only the C3 message and add its regression test.

([review on #21](https://github.com/nurassylgalym/se-practice/pull/21#pullrequestreview-6246896352), APPROVED at 7823527 with three inline comments. He answered all four points on 8 December and merged #21 himself at exactly 7823527, the commit I approved. On his submission PR #22 I also left a COMMENT review ([link](https://github.com/nurassylgalym/se-practice/pull/22#pullrequestreview-6246936588)): `.gitignore` only covers `app/`, the package name `vite-react-typescript-starter`, a stale `app/AGENTS.md`, the A4 check failing after `npm ci`, the report and `submission.yml` now out of date after the review, and §10 disclosed as written by the assistant.)

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Attached: evidence/fix.diff (pasted in full below the prompt)

diff --git a/week-13/app/src/availability.js b/week-13/app/src/availability.js
index 8350e6b..ac360c9 100644
--- a/week-13/app/src/availability.js
+++ b/week-13/app/src/availability.js
@@ -1,12 +1,13 @@
 // Part 2 of 3: AVAILABILITY CALCULATION. Rules 4-6 of README section 3.3.
 // Deterministic: same input -> same output. Reads the bookings, never writes them.
-import { BOOKINGS, ROOM, toMinutes, toHHMM } from './bookings.js';
+import { BOOKINGS, ROOM, MAX_DURATION, toMinutes, toHHMM } from './bookings.js';
 import { validateRequest } from './validate.js';
 
 const MESSAGES = {
   invalid_time: () => 'Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.',
   past_time: () => 'Choose a start time later than now.',
-  too_long: () => 'A booking can last at most 120 minutes.',
+  too_long: (v) => `${v.duration} minutes is too long: a booking can last at most ${MAX_DURATION} minutes. `
+    + `Choose ${MAX_DURATION} minutes or less, or split the booking.`,
   room_blocked: () => `${ROOM} is blocked.`,
   overlap: (b) => `Overlaps the booking ${b.id} ${b.start}-${b.end}.`,
   available: (s, e) => `${ROOM} is available ${toHHMM(s)}-${toHHMM(e)}.`,
@@ -17,7 +18,7 @@ const MESSAGES = {
 export function checkAvailability(request, bookings = BOOKINGS) {
   const v = validateRequest(request);
   if (!v.ok) {
-    return { isAvailable: false, reasonCode: v.reasonCode, message: MESSAGES[v.reasonCode]() };
+    return { isAvailable: false, reasonCode: v.reasonCode, message: MESSAGES[v.reasonCode](v) };
   }
   const blocked = request.roomBlocked === true || String(request.roomBlocked).toLowerCase() === 'yes';
   // Rule 4: room_blocked
diff --git a/week-13/app/src/validate.js b/week-13/app/src/validate.js
index b774ee1..2ecc24e 100644
--- a/week-13/app/src/validate.js
+++ b/week-13/app/src/validate.js
@@ -2,7 +2,7 @@
 // Pure function: no DOM, no clock, no booking data.
 import { toMinutes, MAX_DURATION, DAY_END } from './bookings.js';
 
-// Returns { ok: true, start, end, duration } or { ok: false, reasonCode }.
+// Returns { ok: true, start, end, duration } or { ok: false, reasonCode } ({ ok: false, reasonCode, duration } for too_long).
 export function validateRequest({ start, durationMinutes, now }) {
   const startMin = toMinutes(start);
   const nowMin = toMinutes(now);
@@ -19,9 +19,9 @@ export function validateRequest({ start, durationMinutes, now }) {
   if (startMin <= nowMin) {
     return { ok: false, reasonCode: 'past_time' };
   }
-  // Rule 3: too_long - more than 120 minutes
+  // Rule 3: too_long - more than 120 minutes (the duration is returned so the message can name it)
   if (duration > MAX_DURATION) {
-    return { ok: false, reasonCode: 'too_long' };
+    return { ok: false, reasonCode: 'too_long', duration };
   }
   return { ok: true, start: startMin, end: startMin + duration, duration };
 }
diff --git a/week-13/app/tests/duration-feedback.test.js b/week-13/app/tests/duration-feedback.test.js
new file mode 100644
index 0000000..c6a3dde
--- /dev/null
+++ b/week-13/app/tests/duration-feedback.test.js
@@ -0,0 +1,35 @@
+// Regression tests for Issue #13 (the 121-minute message of Issue #12). Run: npm test
+// C2 and C3 of the Week 13 README section 3.4: now 09:00, room not blocked, bookings B1 and B2.
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { checkAvailability } from '../src/availability.js';
+import { BOOKINGS } from '../src/bookings.js';
+
+const run = (start, durationMinutes) =>
+  checkAvailability({ start, durationMinutes, now: '09:00', roomBlocked: 'no' });
+
+test('C3: 121 minutes is too_long and says the limit', () => {
+  const result = run('11:30', 121);
+  assert.equal(result.reasonCode, 'too_long');
+  assert.equal(result.isAvailable, false);
+  assert.equal(result.message,
+    '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.');
+  assert.match(result.message, /\b120 minutes\b/); // the limit
+  assert.match(result.message, /^121 minutes\b/); // what was entered
+});
+
+test('C3: the message names the duration that was typed, not a fixed number', () => {
+  assert.match(run('11:30', 150).message, /^150 minutes is too long/);
+  assert.equal(run('11:30', '121').reasonCode, 'too_long'); // the form sends text
+});
+
+test('C2: 120 minutes, the limit, is still available (ends 13:30)', () => {
+  const result = run('11:30', 120);
+  assert.equal(result.reasonCode, 'available');
+  assert.equal(result.isAvailable, true);
+  assert.equal(result.message, 'Room A-101 is available 11:30-13:30.');
+});
+
+test('C7: bookings unchanged after the C2 and C3 checks', () => {
+  assert.deepEqual(BOOKINGS.map((b) => `${b.id} ${b.start}-${b.end}`), ['B1 10:00-11:00', 'B2 14:00-15:00']);
+});
```

The answer, unedited (each line indented by two spaces so its numbered headings stay inside this block):

```text
  ## Review of evidence/fix.diff (read-only)

  Scope note: the diff hides lines 9–18 of `validate.js`, where `durationMinutes` is parsed and rule 1 (`invalid_time`) is checked. Any finding that depends on that code is marked "conditional".

  ---

  ### 1. Security reviewer (permissions, secrets, input risks)

  No permission changes, secrets or new dependencies are in the diff.

  | # | File:line | Severity | Finding and evidence |
  |---|---|---|---|
  | S1 | `src/availability.js:9` (with `src/validate.js:24`) | Low (conditional) | **User input now appears in the output message.** The `too_long` message puts `${v.duration}` into the text the user sees. This is only safe if `duration` is the parsed number and not the raw `durationMinutes`. The test at `tests/duration-feedback.test.js:23` shows the form sends text (`'121'`). If the hidden parsing step returns the raw string, the user's own text is echoed back. That matters if the UI renders `message` with `innerHTML`. Check that `duration` is a `Number` at that point (for example, `Number.isInteger(duration)` was already enforced), and that the UI uses `textContent`. |
  | S2 | `src/availability.js:21` | Low | **The lookup is indexed by a string and passes the whole validation object.** `MESSAGES[v.reasonCode](v)` throws a TypeError for any `reasonCode` that is not in the table. This was already true before the change. Now every message function also receives the full validation result. The risk is low today because `reasonCode` only comes from `validateRequest`. A guard such as `(MESSAGES[v.reasonCode] ?? MESSAGES.invalid_time)(v)` would make it robust. |

  ---

  ### 2. Performance reviewer (unnecessary work, regressions)

  No meaningful performance impact. The template string is built only on the failure path. Passing `v` costs nothing, and no loops or I/O were added.

  | # | File:line | Severity | Finding and evidence |
  |---|---|---|---|
  | P1 | `src/availability.js:7` vs `:9` | Low (consistency, not speed) | The `too_long` message now uses `MAX_DURATION`, but `invalid_time` on line 7 still hard-codes "1 to 120 minutes". If the limit changes, the two messages will disagree. Using `${MAX_DURATION}` on line 7 too would fix that. |

  ---

  ### 3. Test reviewer (missing cases, weak assertions)

  | # | File:line | Severity | Finding and evidence |
  |---|---|---|---|
  | T1 | `tests/duration-feedback.test.js:23` | Medium | **The text-input case only checks `reasonCode`.** This is the realistic path, because the form sends a string, and it is the one where S1 could go wrong. The message itself is never checked. Add `assert.match(run('11:30','121').message, /^121 minutes is too long/)`. It would also be worth testing odd inputs like `' 121 '`, `'121.0'` and `'1e3'`, to show which number the message actually displays. |
  | T2 | No test exists | Medium (conditional) | **No test for an over-long booking that also runs past midnight.** For example, start `23:00` with 121 minutes (it would end at 25:01). Depending on rule order in the hidden lines 9–18, this may hit `invalid_time` and show the old generic text, not the new specific one. Issue #13 is about this message, so there should be a test that pins down which message wins. |
  | T3 | No test exists | Low | **Rule precedence is untested.** No test covers `too_long` together with `past_time` (for example, start `08:00` with 121 minutes, where `now` is 09:00), or `too_long` with `roomBlocked: 'yes'`. These tests would show that the new `duration` field does not change rule order. |
  | T4 | No test exists | Low | **The changed contract of `validateRequest` has no unit test.** `validate.js` now returns `{ ok:false, reasonCode:'too_long', duration }`, but it is only tested indirectly through `checkAvailability`. A direct test should assert that the `duration` field exists and that it is a number. |
  | T5 | No test exists | Low | **Other messages are not checked after the signature change.** Every message function is now called with `(v)`. Nothing confirms that the `invalid_time` and `past_time` texts stayed the same. One assertion each would catch an accidental change. |
  | T6 | `tests/duration-feedback.test.js:15-18` | Low | **Redundant assertions.** After the exact `assert.equal` on the message, the two `assert.match` calls can never fail independently. They do no harm but add nothing. |
  | T7 | `tests/duration-feedback.test.js:33-35` | Low | **The C7 check is weak.** It would pass even if no checks had run before it. It also only compares `id`, `start` and `end`, so a change to any other field of a booking would go unnoticed. A stronger version would take a snapshot with `structuredClone(BOOKINGS)` before calling `run(...)` inside the same test, then use `deepEqual` on the whole array. |
  | T8 | `tests/duration-feedback.test.js:30` | Low | **The room name is hard-coded.** `'Room A-101'` is written into the expected text, while the code builds it from `ROOM`. This is acceptable as a check against the spec, but it is brittle if the fixture changes. |
  | T9 | No test exists | Low | **No test for a fractional duration just over the limit.** A value like `120.5` is not tested, so it is unclear whether it gives `too_long` or `invalid_time`, and what number the message would show. |

  ---

  ### Summary
  - **Security:** nothing high. The one item to check is that `duration` is a number, not the raw form string, before it is put into the message (S1).
  - **Performance:** no regressions. One small consistency fix for the hard-coded 120 (P1).
  - **Tests:** the main cases (120 still allowed, 121 rejected) are covered and the exact message is checked. The main gaps are the message for text input (T1) and the case of a booking that is both too long and ends after 24:00 (T2).
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S1: the duration typed by the user is echoed into the message, unsafe if it is the raw string and rendered with innerHTML | src/availability.js:9 (with src/validate.js:24) | low | unsupported | validate.js:10-11 only accepts `/^[+-]?\d+$/` and returns `Number(raw)`, so `v.duration` is always a whole number; I ran ' 121 ' (shows "121 minutes"), '121.0', '1e3' and '120.5' (all `invalid_time`, never reach this message); ui.js:23 sets the message with `textContent` |
| performance | P1: `invalid_time` on line 7 still hard-codes "1 to 120 minutes" while `too_long` now uses `MAX_DURATION` | src/availability.js:7 | low | confirmed | read line 7 on the branch: the literal 120 is there; not speed, but the two messages would disagree if MAX_DURATION changed; out of scope for #12 (it would change C1's message), noted as a follow-up |
| tests | T1: the text-input case only checks the reason code, not the message | tests/duration-feedback.test.js:23 | medium | confirmed | line 23 asserts only `reasonCode` for '121'; I ran it and the message is the new one, but no assertion would catch a regression there |
| tests | T2: no test for 121 minutes that also ends after 24:00 (23:00 + 121) | tests/duration-feedback.test.js:1 | medium | confirmed | ran 23:00 + 121 on the branch: `invalid_time` with the generic message (rule 1 comes before rule 3, Week 12 order); correct, but nothing in the new test file pins which message wins |
| tests | T3: rule precedence of too_long against past_time and room_blocked is untested | tests/contract.test.js:38 | low | unsupported | contract.test.js:38-43 already has "rule order: past_time before too_long (08:00, 121 min)" and "rule order: too_long before room_blocked"; both pass on the branch (21/21) |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (repository se-practice, folder week-13/app/):
week-13/app/.gitignore
week-13/app/README.md
week-13/app/index.html
week-13/app/package.json
week-13/app/package-lock.json
week-13/app/styles.css
week-13/app/src/availability.js
week-13/app/src/bookings.js
week-13/app/src/ui.js
week-13/app/src/validate.js
week-13/app/tests/contract.test.js

Test command: cd week-13/app && npm test   (runs: node --test tests/*.test.js, no dependencies)
The issue for the test is GitHub issue #13 "Add a regression test for 121 minutes". The shared branch is week-13; main is the default branch.
```

The answer, unedited:

```text
## Background-agent task: Regression test for a 121-minute booking (issue #13)

**Goal**
Add a regression test that checks how the app handles a booking that lasts 121 minutes, as described in GitHub issue #13 "Add a regression test for 121 minutes". The task is finished when that test exists and `npm test` passes.

**Branch (isolated)**
- Create `test/issue-13-121-minutes` from the shared branch `week-13`.
- Never commit to `week-13` or `main`, and never force-push.
- Open the PR against `week-13`, not `main`.

**Scope: allowed actions only**
1. **Inspect the repo (read-only):** `week-13/app/src/validate.js`, `bookings.js`, `availability.js`, `tests/contract.test.js`, `README.md` and the text of issue #13.
2. **Make focused edits:** add or extend tests in `week-13/app/tests/`. Change `src/validate.js` only if the new test shows a real bug, and keep that change as small as possible.
3. **Run tests locally:** `cd week-13/app && npm test`

**Not allowed**
- Installing packages, or editing `package.json` or `package-lock.json`
- Changing `ui.js`, `index.html`, `styles.css` or `.gitignore`
- Touching other week folders
- Network calls, secrets, CI or workflow changes
- Merging, deploying or publishing

**Test data**
Use only fictional data. For example: customer "Test User A", resource "Room T1", the date 2030-01-15, a start time of 10:00 and a duration of 121 minutes. Add boundary cases at 120 and 122 minutes. Do not use real names, emails or phone numbers.

**Before you write the test**
- Find the actual duration rule in `validate.js` and write down which file and line it is on.
- Decide what 121 minutes should do, accept or reject, based on the code and issue #13. Don't assume.
- If the code and the issue disagree, stop and report the disagreement. Don't change the rule yourself.

**Return**
1. **Diff:** the complete `git diff week-13...HEAD`
2. **Test output:** the full `npm test` output from before and after the change
3. **PR description, containing:**
   - Summary and link to #13 ("Refs #13")
   - The rule that was found, with file and line
   - The test cases added (120, 121 and 122 minutes) and the expected result for each
   - Any source change, with the reason for it (or "none")
   - How to verify: `cd week-13/app && npm test`
   - Risks and open questions
   - The note "Fictional test data only"

**Limits**
- Time: about 30 minutes of agent work.
- Keep the diff small: aim for no more than about 3 files changed and about 80 lines.
- If tests still fail after 3 fix attempts, stop and report.

**Human gate**
The agent opens the PR as a **draft** and stops there. A person reviews the diff and test output and approves before anything is merged. There is no deployment at any stage.

**Stop and ask if:**
- Issue #13 is unclear.
- The fix needs files outside the allowed scope.
- Existing tests were already failing before any change.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #13: add a regression test that pins C3 (11:30, 121 min → `too_long`, message naming 120 and 121) and keeps C2 (120 min) `available`. Tests only: the message itself is #12's job |
| Allowed files | read: week-13/app/src/validate.js, src/availability.js, src/bookings.js, tests/contract.test.js, README.md; write: only week-13/app/tests/duration-feedback.test.js (new). Not src/validate.js: the AI allowed it, I removed it, a test task must not change behaviour |
| Allowed commands | `git checkout -b agent/issue-13-c3-test week-13`, `git status`, `git diff`, `git add`, `git commit`, `git push -u origin agent/issue-13-c3-test`, `cd week-13/app && npm test` (node --test). No `npm install` of anything, no other network |
| Runtime limit | 20 minutes wall clock, at most 3 test-fix attempts, at most 2 files and 80 changed lines; stop and report when hit |
| Sandbox | a fresh disposable clone in an isolated container, no credentials except a token scoped to push its own branch and open a draft PR in se-practice; fictional data only: Room A-101, B1 10:00-11:00, B2 14:00-15:00, now 09:00 (the AI's "Room T1, 2030-01-15, Test User A" is wrong: the contract's data is fixed) |
| Forbidden | reading or writing secrets, keys, tokens or `.env`; production access of any kind; deployment or publishing; a direct push or merge into `main` or `week-13`; force-push; changing src/, package.json, other week folders, CI; changing B1/B2 or any reason code |
| Must return | the branch `agent/issue-13-c3-test`, its `git diff week-13...HEAD`, test logs of `npm test` before and after (must show 0 fail), and a draft pull request into week-13 with Problem (#13), Changed files, Test evidence (C1-C7), Risks |
| Human approval | the author (asoevmuhammadjon8-cpu) reads the diff and the logs, then a classmate reviewer approves on GitHub; only the author merges, only after the five gates of 9.3 are yes. The agent never approves or merges |
| Rollback | close the draft PR and delete the branch `agent/issue-13-c3-test`; if it was already merged, `git revert -m 1 <merge commit>` on week-13 and push, then rerun `npm test` and C1-C7 |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #12 and #13 each have current and expected behaviour and acceptance criteria; PR #14's Problem section names both, and both issues show the PR link |
| Diff is focused; no secrets or unrelated changes | yes | evidence/fix.diff: 3 files, all in week-13/app/, +42/-6; no key-like strings; booking logic and B1/B2 untouched; the reviewer confirmed "nothing outside `week-13/app/`" |
| Required tests pass and evidence is visible | yes | `npm test` on the branch: 21 tests, 21 pass, 0 fail (5.2), confirmed by the reviewer's own run; C1-C7 before and after in 5.1 and in the PR; before.png and after.png; after the merge `week-13` also passes 21/21 (5.2) |
| Reviewer questions are answered | yes | both points of the review on #14 answered in https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#issuecomment-7526777814 (7.1); the five points of his review on #15 (https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/15#pullrequestreview-6246235303) answered in https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/15#issuecomment-7526835724, two fixed in ac086fc, two left with the reason |
| Human reviewer approves before merge | yes | nurassylgalym APPROVED PR #14 at 031a1fa on 8 December 2026: https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#pullrequestreview-6246254731; merged afterwards at exactly that head, no commit after the approval |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | da702e4 (Merge pull request #14 from asoevmuhammadjon8-cpu/fix/duration-feedback, a regular merge commit into week-13); #12 and #13 then closed by hand with "Fixed by #14" |
| Blocker and next step (if NO MERGE) | none: every gate is yes |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* ac086fc week-13: untrack tests/__pycache__, ignore it one level up, rename package to smart-campus-week-13 (review on #15)
*   da702e4 Merge pull request #14 from asoevmuhammadjon8-cpu/fix/duration-feedback
|\  
| * 031a1fa Add the C3 regression test for 121 minutes (#13)
| * f56109a Explain the 120-minute limit for long requests (#12)
* | 3612f24 week-13: record the reviewer nurassylgalym (invited as a collaborator)
* | e998e5e week-13: submission.yml from the checker run at 5e5a2bd
* | 5e5a2bd week-13: lab report sections 1-9, AI review and agent task, NO MERGE until the classmate review, AI disclosure
* | abe4145 week-13: evidence - issues #12/#13, the 121-minute message before and after, fix.diff
|/  
* 58ed856 week-13: baseline with README and .gitignore
* ce87bef Create week-01
* b453cd7 Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #12, #13 (both closed by hand: "Fixed by #14") |
| Branch | fix/duration-feedback (from week-13 at 58ed856) |
| Commit IDs | f56109a (#12), 031a1fa (#13), merge commit da702e4 |
| Pull request | #14 https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14 (week-13 ← fix/duration-feedback) |
| Reviewer | nurassylgalym, approve: https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#pullrequestreview-6246254731 |
| Test result | 21 tests, 21 pass, 0 fail on the branch and on week-13 after the merge; C1-C7 7/7 PASS, reason codes unchanged |
| Final merge status | merged into week-13 as da702e4 |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the run is clean: 21 PASS / 0 FAIL / 0 ERROR |

A1, L1, L4, L7, L8 and L13 from earlier runs now PASS: PR #14 was merged after the classmate's approval (da702e4), sections 1, 7.1 and 7.2 hold the real reviews, and section 10 is written.

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

The review caught what my own checks missed. On PR #15 nurassylgalym found `week-13/tests/__pycache__/check_workflow.cpython-313.pyc` committed: my `.gitignore` lived in `app/` and did not cover the folder above it, although my PR description called the `.gitignore` verified. I fixed it in ac086fc. His comment that #12 and #13 would not auto-close, because the base is `week-13`, made me close them by hand after da702e4. Gate 5 also changed my order of work: PR #14 stayed NO MERGE until he approved 031a1fa, and I merged exactly that commit instead of adding changes after the approval. Reviewing his PR #21 showed me the other side: his C2 test checked only the reason code, so an off-by-one in the end time would still pass. Next time I pin the boundary message, not only the code.
