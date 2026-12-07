# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | |
| Baseline commit — Part 1, step 5 | |
| Code-based stack (language, framework, test runner) | |
| Low-code builder | |
| Assistant (tool) | |
| Its exact model (with its version, or `not displayed`) | |
| Where the code build ran (Bolt.new / my computer / Codespace) | |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 111105f (starting point `new`: the repository had only week-01, no week-08/10/11 app) |
| The availability function (file and name) | none yet: `app/index.html` is a static starting page with no availability function |
| The booking data the page holds now | Room A-101 (fictional), B1 10:00-11:00 shown as text only; no B2, no inputs |
| The behaviour I expect, in one sentence | The page only displays the room and B1; it cannot check any request because no rules exist yet. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: this is a new project (starting point `new`); there was no earlier Smart Campus app in the
repository, so no test suite or checks existed before the Week 12 build. Checks are added in Part 3.
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
`evidence/baseline.png` shows the static starting page `app/index.html` at 1280 px width in headless
Chrome: the title, the note that no earlier project existed, Room A-101 with B1 10:00-11:00, and the line
"No availability rules are implemented yet". No form, no B2, no result area.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to enter a start time and a duration for fictional Room A-101 and see whether
it is available, with a clear reason, so that I can choose a free slot without changing anyone's
existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `validate.js` `validateRequest()`: start ≤ now → `past_time`, message "Choose a start time later than now." shown in the result box. | Sheet `Checker`, reasonCode formula (cell B11) rule 2: start ≤ now → `past_time`; message cell B12 shows the same sentence. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `validate.js`: duration not a whole number, ≤ 0 or end after 24:00 → `invalid_time`; > 120 → `too_long` (rule 3, after past_time). Messages "Enter a duration from 1 to 120 minutes." / "A booking can last at most 120 minutes." | Same rules as nested IF branches in B11 (rule 1 `invalid_time`, rule 3 `too_long`); B12 shows the matching message. |
| SC3 | Overlapping bookings are unavailable. | `availability.js` `checkAvailability()`: `start < b.end && end > b.start` against B1 and B2 → `overlap`, message names the booking. | B11 uses COUNTIFS over sheet `Bookings` (start < end_b and end > start_b) → `overlap`; B12 names the overlapping booking via INDEX/MATCH. |
| SC4 | Blocked room is unavailable. | `<select id="roomBlocked">` = yes → `room_blocked` after rules 1-3, message "Room A-101 is blocked." | Dropdown cell B6 (list yes,no) = yes → `room_blocked` in B11, message in B12. |
| SC5 | Display a clear decision without changing existing bookings. | Result box shows `isAvailable`, `reasonCode` and message; the bookings list is rendered from a frozen array and re-read after each check (T8). | B10 isAvailable TRUE/FALSE, B11 reasonCode, B12 message; bookings live in a separate sheet `Bookings` that no formula writes to. |
| SC6 | Invalid input receives understandable feedback. | Every invalid input (empty, `abc`, `-5`, 0, 121, past time) gets one of the six codes and a plain sentence, set with `textContent`. | Every invalid input gets a code in B11 and a plain sentence in B12; text inputs like `abc` fall into `invalid_time` via ISNUMBER checks. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, same day | `<input type="time" id="start">` | cell B4 (text `HH:MM`, sheet `Checker`) |
| `durationMinutes` | whole number of minutes (1-120 valid) | `<input type="text" id="durationMinutes" inputmode="numeric">` (text so that `abc` and `-5` reach validation) | cell B5 (any value typed) |
| `roomBlocked` | yes / no | `<select id="roomBlocked">` no / yes | cell B6, data-validation dropdown `yes,no` |
| `now` | time `HH:MM` (09:00 in tests) | `<input type="time" id="now" value="09:00">` | cell B7 (text `HH:MM`, 09:00) |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00; never changed | frozen array `BOOKINGS` in `bookings.js` (Object.freeze), listed on the page | sheet `Bookings`, rows 2-3 (id, start, end); read only by formulas |
| `isAvailable` | true / false | `#isAvailable` text in the result box | cell B10 formula (TRUE/FALSE) |
| `reasonCode` | one of the six codes | `#reasonCode` text in the result box | cell B11 formula |
| `message` | a clear sentence | `#message` text in the result box (textContent) | cell B12 formula |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
