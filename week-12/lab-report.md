# Week 12 — Lab report

**Name:** Muhammad Ismoilov
**Group:** (to fill in)
**Date:** 7 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | new |
| Baseline commit — Part 1, step 5 | b2f7a3c |
| Code-based stack (language, framework, test runner) | JavaScript (ES modules), plain HTML/CSS, no framework; Node 22 built-in test runner (`node --test`) |
| Low-code builder | LibreOffice Calc 24.2.7.2 (spreadsheet formulas only, free and open source) |
| Assistant (tool) | Claude Code (cloud session driven by the Claude app) |
| Its exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Where the code build ran (Bolt.new / my computer / Codespace) | Claude Code cloud container (Linux, Node 22.23.5), served on 127.0.0.1:8012; headless Chrome for the page checks |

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
| `start` | time `HH:MM`, same day | time picker `<input type="time" id="start">` | cell B4 (text `HH:MM`, sheet `Checker`) |
| `durationMinutes` | whole number of minutes (1-120 valid) | `<input type="text" id="durationMinutes" inputmode="numeric">` (text so that `abc` and `-5` reach validation) | cell B5 (any value typed) |
| `roomBlocked` | yes / no | `<select id="roomBlocked">` no / yes | cell B6, data-validation dropdown `yes,no` |
| `now` | time `HH:MM` (09:00 in tests) | time picker `<input type="time" id="now" value="09:00">` | cell B7 (text `HH:MM`, 09:00) |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00; never changed | frozen array `BOOKINGS` in `bookings.js` (Object.freeze), listed on the page | sheet `Bookings`, rows 2-3 (id, start, end); read only by formulas |
| `isAvailable` | true / false | `#isAvailable` text in the result box | cell B10 formula (TRUE/FALSE) |
| `reasonCode` | one of the six codes | `#reasonCode` text in the result box | cell B11 formula |
| `message` | a clear sentence | `#message` text in the result box (textContent) | cell B12 formula |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validate.js` — `validateRequest()` | Rules 1-3 in order: `invalid_time` (start/now unreadable, duration not whole, ≤ 0, end after 24:00), `past_time`, `too_long`. Pure function, no DOM. |
| Availability calculation | `app/src/availability.js` — `checkAvailability()` (data in `app/src/bookings.js`) | Calls validation, then rules 4-6: `room_blocked`, `overlap` (start < b.end and end > b.start), `available`; returns `{isAvailable, reasonCode, message}`. Reads the frozen `BOOKINGS`, never writes them. |
| UI display | `app/src/ui.js` — `init()`, `show()` with `app/index.html` and `app/styles.css` | Reads the form, calls `checkAvailability`, writes the three outputs with `textContent`, re-renders the bookings list after each check. |

### 4.2 How to run it

```text
cd week-12/app
npm test                                   # node --test tests/*.test.js  (no dependencies to install)
python3 -m http.server 8012                # ES modules need http://, not file://
# open http://localhost:8012/index.html
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in plain HTML/JavaScript (ES modules, no framework) in week-12/app of my se-practice repository, tested with Node's built-in test runner. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

[attached: README.md section 3 (3.1-3.5) of the Week 12 kit, the common contract, as context]
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented in week-12/app, in three parts plus data:
- src/bookings.js: the fixed fictional data (Room A-101, B1 10:00-11:00, B2 14:00-15:00) as a frozen array,
  MAX_DURATION = 120, and toMinutes()/toHHMM() helpers. B2 is new (it makes T7 possible).
- src/validate.js: validateRequest({start, durationMinutes, now}) applies rules 1-3 in the contract's order:
  invalid_time (start or now not HH:MM, duration not a whole number, <= 0, or end after 24:00), past_time
  (start <= now), too_long (> 120). Pure, no DOM, no clock: now is an input.
- src/availability.js: checkAvailability(request, bookings) calls validation, then room_blocked, overlap
  (start < b.end && end > b.start, so touching is not overlapping), available. Returns
  {isAvailable, reasonCode, message}; messages name the overlapping booking.
- src/ui.js + index.html + styles.css: form with start (time), durationMinutes (text, so abc and -5 reach
  validation), roomBlocked (select), now (time, default 09:00); result box with the three outputs written with
  textContent only; bookings list re-rendered after each check. Single column under 520 px.
- tests/contract.test.js: T1-T8 plus rule-order and edge cases (hostile durations, end at 24:00, start = now,
  touching B1). package.json: "npm test".
Limitations: one fixed room and day; time inputs are 24 h HH:MM only; no persistence, so nothing is ever
booked; the browser's time picker shows AM/PM in some locales while the code reads HH:MM values; the bookings
are frozen in code, so changing them is a code change. Test results: the first `npm test` failed because
`node --test tests/` does not accept a directory on Node 22; I changed the script to `node --test
tests/*.test.js`, after which 17 tests ran and 17 passed (output pasted in section 2/6 evidence).
```

Note: the same Claude Code session that carried out this whole lab for me also acted as the assistant for
this prompt, so the "answer" is that session's own summary of the files it wrote, recorded right after it ran
the tests.

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/bookings.js` | new: fixed data B1 + B2 (frozen), time helpers | accept | Matches §3.1 exactly; `Object.freeze` protects SC5/T8. |
| `app/src/validate.js` | new: rules 1-3 | accept | Order and conditions match §3.3; unreadable start/now mapped to `invalid_time`, which the contract does not forbid. |
| `app/src/availability.js` | new: rules 4-6 and messages | accept | Overlap uses strict `<`/`>` as §3.3 says (T7 must be available); no rule added or changed. |
| `app/src/ui.js` | new: form handling and display | accept | Uses `textContent` only (no `innerHTML`); keeps presentation out of the rules. |
| `app/index.html` | replaced the starting page with the form, result box, bookings list | accept | Start + duration (not start + end), all four inputs, three outputs. |
| `app/styles.css` | new: layout, single column under 520 px | accept | Needed for the narrow-screen requirement. |
| `app/tests/contract.test.js` | new: T1-T8 + rule-order and edge tests | accept | Expected values copied from §3.5, not from the code's output. |
| `app/package.json` | new: `npm test` script | modify | First version `node --test tests/` failed on Node 22 (directory not accepted); changed to `tests/*.test.js`. |
| `app/package-lock.json` | generated for `npm audit` | accept | No dependencies; needed so `npm audit` can run. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`evidence/code-desktop.png`: the page at 1280 px in headless Chrome after T1 (11:30, 60 min): green box
"Available", `isAvailable` true, `reasonCode` available, the message, and the bookings list B1 and B2.
`evidence/code-narrow.png`: the same page at 375 px (phone width) after T2 (10:30, 60 min): the form is one
column, red box "Unavailable", `overlap`, "Overlaps the booking B1 10:00-11:00.". For phone width the CSS
switches the form grid and the output list to a single column below 520 px.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | LibreOffice Calc 24.2.7.2 (desktop spreadsheet; the README allows a spreadsheet with formulas as the low-code build) |
| Plan (must be a free one: say so) | free: LibreOffice is free, open-source software (MPL 2.0), no account and no subscription |
| Built-in AI used (`no`, or `yes` and for what) | no (Calc has no built-in AI); the formulas were written by Claude Code, see `AI_USAGE.md` |
| Export (what is in `lowcode/`) | `smart-campus-lowcode.xlsx` and `.ods` (the whole build), `formulas.md` (every cell and formula), `bookings.csv` (the data), `tooling/` (the scripts that wrote and tested the workbook, disclosed) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Checker!B4`, text `HH:MM` (yellow input cell) |
| Duration control | `Checker!B5`, any value; parsed in helper `E5` |
| Room-status control | `Checker!B6`, data-validation dropdown `yes,no` |
| Current-time control | `Checker!B7`, text `HH:MM`, 09:00 |
| Bookings data (where B1 and B2 live) | separate sheet `Bookings` rows 2-3: id, start, end, startMin, endMin (plain values, no formulas); sheet protection on (no password). Requests are never written anywhere: they live only in B4-B7. |
| Availability workflow (the rules, in order) | one nested IF in `Checker!B11` (reasonCode): invalid_time → past_time → too_long → room_blocked → overlap → available; `B10` isAvailable = `B11="available"`; `B12` message from `B11`. |
| Expressions or scripts (paste each one) | E4 startMin: `=IF(ISNUMBER(B4),IF(AND(B4>=0,B4<1),ROUND(B4*1440,0),"bad"),IFERROR(IF(AND(LEN(TRIM(B4))=5,MID(B4,3,1)=":",VALUE(LEFT(B4,2))>=0,VALUE(LEFT(B4,2))<=23,VALUE(RIGHT(B4,2))>=0,VALUE(RIGHT(B4,2))<=59),VALUE(LEFT(B4,2))*60+VALUE(RIGHT(B4,2)),"bad"),"bad"))` · E5 durationWhole: `=IF(ISNUMBER(B5),IF(B5=INT(B5),B5,"bad"),IFERROR(IF(TRIM(B5)=TEXT(VALUE(TRIM(B5)),"0"),VALUE(TRIM(B5)),"bad"),"bad"))` · E6 endMin: `=IF(OR(E4="bad",E5="bad"),"bad",E4+E5)` · E7 nowMin: same as E4 on B7 · E8 overlapCount: `=IF(E6="bad",0,COUNTIFS(Bookings!E2:E3,">"&E4,Bookings!D2:D3,"<"&E6))` · E9 overlapWith: `=IF(E6="bad","",IF(AND(Bookings!E2>E4,Bookings!D2<E6),Bookings!A2&" "&Bookings!B2&"-"&Bookings!C2,IF(AND(Bookings!E3>E4,Bookings!D3<E6),Bookings!A3&" "&Bookings!B3&"-"&Bookings!C3,"")))` · B11 reasonCode: `=IF(OR(E4="bad",E7="bad",E5="bad"),"invalid_time",IF(OR(E5<=0,E6>1440),"invalid_time",IF(E4<=E7,"past_time",IF(E5>120,"too_long",IF(LOWER(TRIM(B6))="yes","room_blocked",IF(E8>0,"overlap","available"))))))` · B10: `=B11="available"` · B12: nested IF on B11 building the message with `TEXT(E4/1440,"HH:MM")` (full text in `lowcode/formulas.md`). |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| A real form/UI for the student (a page, not a grid) | The `Checker` sheet is the form: yellow input cells, blue output cells. No separate form front end. |
| Keeping the user out of the logic (separating "builder" from "user") | Not possible in a plain workbook: anyone who can type in B4-B7 can also edit the formulas. Recorded as a security issue in §8. |
| Overlap against "any number" of bookings | The `overlapWith` name lookup (E9) is written for exactly two rows (B1, B2); COUNTIFS covers E2:E3. Adding a booking means editing formulas. Accepted because the contract fixes two bookings. |
| Message for a request ending exactly at 24:00 | `TEXT(1440/1440,"HH:MM")` prints `00:00`, so 23:00 + 60 min says "available 23:00-00:00". Left as an unresolved defect (not one of T1-T8). |
| Version history and review of changes | A binary .xlsx/.ods has no readable diff; I export `formulas.md` so a change is visible in git. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
No result is mocked: every output in §6 was calculated by LibreOffice Calc's formula engine from the input
cells. Two things are not what a student would do by hand and are disclosed: (1) the formulas were written
into the workbook by a Python script (openpyxl, `lowcode/tooling/build_sheet.py`) instead of typed in the Calc
window; (2) T1-T8 were run by a script that typed each case's inputs into B4-B7 of one workbook, let headless
Calc recalculate and save it, and read B10-B12 and the `Bookings` sheet back (`lowcode/tooling/test_sheet.py`).
The `evidence/lowcode-*.png` images are LibreOffice's own print rendering of the sheet (PDF → PNG), not a
screen capture of the Calc window, because the build ran in a headless cloud container.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

Code side: observed on the running page (headless Chrome, inputs typed into the form, outputs read from the
result box), and again by `npm test`. Low-code side: Calc's own recalculation of one workbook, case after case.
The raw outputs of both runs are pasted under the table.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · true · `available` · "Room A-101 is available 11:30-12:30." | PASS | TRUE · `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · false · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS | FALSE · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · false · `room_blocked` · "Room A-101 is blocked." | PASS | FALSE · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · false · `invalid_time` · "Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00." | PASS | FALSE · `invalid_time` · same message | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · false · `too_long` · "A booking can last at most 120 minutes." | PASS | FALSE · `too_long` · same message | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · false · `past_time` · "Choose a start time later than now." | PASS | FALSE · `past_time` · same message | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · true · `available` · "Room A-101 is available 13:00-14:00." | PASS | TRUE · `available` · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | bookings list after T1-T7 (and 3 hostile inputs): B1 10:00-11:00, B2 14:00-15:00 · `unchanged` | PASS | `Bookings` sheet after T1-T7 (+4 extra runs) on the same workbook: identical rows B1 600-660, B2 840-900 · `unchanged` | PASS |

Code-based page run (headless Chrome against http://127.0.0.1:8012/index.html), unedited:

```text
bookings before: ['B1 10:00-11:00', 'B2 14:00-15:00']
T1 | Available | isAvailable= true | reasonCode= available | message= Room A-101 is available 11:30-12:30. | img elements in result: 0
T2 | Unavailable | isAvailable= false | reasonCode= overlap | message= Overlaps the booking B1 10:00-11:00. | img elements in result: 0
T3 | Unavailable | isAvailable= false | reasonCode= room_blocked | message= Room A-101 is blocked. | img elements in result: 0
T4 | Unavailable | isAvailable= false | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | img elements in result: 0
T5 | Unavailable | isAvailable= false | reasonCode= too_long | message= A booking can last at most 120 minutes. | img elements in result: 0
T6 | Unavailable | isAvailable= false | reasonCode= past_time | message= Choose a start time later than now. | img elements in result: 0
T7 | Available | isAvailable= true | reasonCode= available | message= Room A-101 is available 13:00-14:00. | img elements in result: 0
XSS-abc | Unavailable | isAvailable= false | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | img elements in result: 0
XSS-neg | Unavailable | isAvailable= false | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | img elements in result: 0
XSS-img | Unavailable | isAvailable= false | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00. | img elements in result: 0
T8 bookings after: ['B1 10:00-11:00', 'B2 14:00-15:00']
dialogs: [] page errors: []
```

Code-based unit tests, `npm test` (summary lines of the real run, unedited):

```text
ok 1 - T1 valid free interval
ok 2 - T2 overlap with B1
ok 3 - T3 blocked room
ok 4 - T4 duration 0
ok 5 - T5 duration 121
ok 6 - T6 past start
ok 7 - T7 adjacent to B2
ok 8 - T8 bookings unchanged after T1-T7
ok 9 - rule order: invalid_time before past_time (08:00, 0 min)
ok 10 - rule order: past_time before too_long (08:00, 121 min)
ok 11 - rule order: too_long before room_blocked
ok 12 - rule order: room_blocked before overlap
ok 13 - hostile or malformed durations are invalid_time
ok 14 - end after 24:00 is invalid_time, ending exactly 24:00 is allowed
ok 15 - start equal to now is past_time
ok 16 - ending exactly when B1 starts is not an overlap
ok 17 - validateRequest is pure and returns minutes
# tests 17
# pass 17
# fail 0
```

Low-code run (one workbook, LibreOffice Calc 24.2.7.2 recalculating after each case), unedited:

```text
bookings before: [['id', 'start', 'end', 'startMin', 'endMin'], ['B1', '10:00', '11:00', 600, 660], ['B2', '14:00', '15:00', 840, 900]]
T1 | isAvailable= True | reasonCode= available | message= Room A-101 is available 11:30-12:30.
T2 | isAvailable= False | reasonCode= overlap | message= Overlaps the booking B1 10:00-11:00.
T3 | isAvailable= False | reasonCode= room_blocked | message= Room A-101 is blocked.
T4 | isAvailable= False | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.
T5 | isAvailable= False | reasonCode= too_long | message= A booking can last at most 120 minutes.
T6 | isAvailable= False | reasonCode= past_time | message= Choose a start time later than now.
T7 | isAvailable= True | reasonCode= available | message= Room A-101 is available 13:00-14:00.
DAST-abc | isAvailable= False | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.
DAST-neg | isAvailable= False | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.
DAST-img | isAvailable= False | reasonCode= invalid_time | message= Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.
EDGE-end24 | isAvailable= True | reasonCode= available | message= Room A-101 is available 23:00-00:00.
T8 bookings after: [['id', 'start', 'end', 'startMin', 'endMin'], ['B1', '10:00', '11:00', 600, 660], ['B2', '14:00', '15:00', 840, 900]] | unchanged: True
formula still in B11 after the runs: =IF(OR(E4="bad",E7="bad",E5="bad"),"invalid_time",IF(OR(E5<= ...
```

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

**Read this first:** these are the wall-clock minutes of the Claude Code agent that did both builds for me,
taken from timestamps it logged as it went and from the commit times (rounded to the nearest minute). They are
**not** a human's working time and are far shorter than a student would need. Seconds, from the log: code
setup 11:24:09-11:26:43 (154 s: branch, kit, starting page, baseline), implementation 11:27:06-11:27:51 (45 s),
debugging 11:27:51-11:28:01 (10 s: the `npm test` script fix), testing 11:28:01-11:28:16 (15 s: page run,
screenshots, `npm audit`). Low-code setup 11:28:16-11:29:06 (50 s: checking that LibreOffice was available),
implementation 11:29:06-11:29:08 (2 s, one build), debugging 11:29:08-11:29:19 (11 s: rebuilt the test run so
T8 uses one workbook instead of a fresh file per case), testing 11:29:19-11:29:58 (39 s). Not counted: about
1 minute (11:25, not timed exactly) spent trying Google Sheets in the browser, which stopped at the Google
sign-in page.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 1 |
| Implementation | 1 | 0 |
| Debugging | 0 | 0 |
| Testing | 0 | 1 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | git diff of readable `.js` files in a PR; `npm test` re-runs T1-T8 | the .xlsx/.ods is binary; a change is reviewed by re-exporting `formulas.md` and reading its diff, then re-running `test_sheet.py` |
| How it is exported | it is already plain files (`app/`); copy or clone the folder | Calc saves .xlsx/.ods; formulas exported to `formulas.md`, data to `bookings.csv` |
| How it is version-controlled | git, one commit per step on `week-12` | the workbook file is committed to git as a binary blob; history shows only that it changed, not what |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 of T1-T8 with the same reason codes and the same bookings afterwards. | measured |
| The code build's logic is 3 source files and 17 automated tests; the low-code logic is 9 formula cells (E4-E9, B10-B12), one of them a 6-level nested IF. | measured |
| Agent wall-clock for implementation + debugging was 55 s (code) against 13 s (low-code); both round to under 2 minutes, so this says nothing about a human's effort. | measured |
| The nested IF in B11 is harder to read and review than `availability.js`, and I would trust a change to it less. | impression |
| For a human, the spreadsheet would probably be faster to set up, because there is no server and no test runner. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Duration `abc`, `-5` and `<img src=x onerror=alert(1)>` typed into each build; searched the app source for `innerHTML` | ok | ok | Code: all three → `invalid_time`, 0 `<img>` elements in the result box, no dialog, no page error (output under §6); `ui.js` uses `textContent` only. Low-code: all three → `invalid_time` in B11; a cell shows text, it never renders HTML. |
| Permissions and public sharing | Who can open or change each build | ok | issue | Code: static files with no data and no secrets; the repo `se-practice` is public on GitHub, which is acceptable for fictional data; the page is served only on 127.0.0.1. Low-code: whoever has the file can edit the formulas as well as the inputs; the `Bookings` sheet protection has no password and can be switched off from the menu, so SC5 depends on trust, not on a control. |
| Secrets | grep of `app/` and `lowcode/` for key/token patterns; looked at all screenshots | ok | ok | No key, token or password anywhere; neither build calls a service that needs one; checker A2 also scans for key-like strings. |
| Connector access | grep for `fetch`, `XMLHttpRequest`, `http` in `app/src`; listed the parts of the .xlsx | n/a | n/a | Code: no network calls, no data source (n/a because there is nothing to connect). Low-code: the .xlsx holds only two worksheets, styles and theme, no `externalLinks` or `connections` part (n/a for the same reason). |
| Dependency and platform updates (SCA) | `npm audit` in `app/`; looked at what the workbook depends on | ok | issue | Code: `npm audit` → "found 0 vulnerabilities"; zero dependencies. Low-code: no SCA tool applies to formulas; the build depends on the LibreOffice 24.2.7.2 runtime, which The Document Foundation / the OS package maintainers patch, not me, and I did not check its CVE status. |
| Safe manual runtime checks (DAST) | The three hostile inputs on my own running builds only (local page on 127.0.0.1, local workbook) | ok | ok | Same runs as row 1: code → `invalid_time`, no script ran; Calc → `invalid_time`. No third-party system was scanned. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6, both raw outputs pasted there |
| Build and repair time | 1 min | 0 min | §7.1 implementation + debugging, agent wall-clock (55 s vs 13 s), not human time |
| Customization | full: any layout, messages, responsive CSS (code-narrow.png) | limited to cells, formats and a dropdown; no real form; formula for overlap name fixed to two rows | §4.5, §5.3 |
| Security controls | 5 ok + 1 n/a in §8 | 3 ok, 1 n/a, 2 issue (anyone with the file edits the logic; runtime patched by others) | §8 |
| Versioning / portability | text files in git, readable diffs; runs in any browser + Node | binary .xlsx/.ods; diff only through exported `formulas.md`; opens in Calc or Excel | §7.3, `lowcode/` |
| Ongoing cost | 0: static files, no hosting needed for local use | 0: LibreOffice is free; sharing it online would need a hosted service (not done) | §5.1 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

[pasted with it: lab-report.md §3 (contract), §6 (T1-T8 table and the raw outputs), §7 (minutes, counts,
review/versioning), §8 (security checklist), and lowcode/formulas.md]
```

The answer, unedited:

```text
Correctness. Both builds return the expected reasonCode for T1-T8 and leave B1/B2 unchanged, so on the
eight agreed cases they are equivalent. The code build has 17 automated tests including rule-order cases
(e.g. 08:00 + 0 min must be invalid_time, not past_time); the low-code build was only exercised on T1-T7, three
hostile durations and one 24:00 edge case. Its rule order is therefore verified only where T1-T8 happen to
probe it. Risk: an untested ordering bug in the nested IF. Evidence needed: run the rule-order cases
(08:00/0, 08:00/121, 11:30/121 blocked, 10:30/60 blocked) on the workbook. Known defect: a request ending at
24:00 is described as "23:00-00:00" in the low-code message.

Maintainability. The code separates validation, rules and display into three files with tests; the
spreadsheet keeps all logic in nine cells, one a six-level nested IF, and the overlap lookup is hard-wired to
two booking rows. Adding a third booking requires editing several formulas. Evidence: try adding B3 and see
how many cells must change.

Portability. The code is plain files in git and runs in any modern browser. The workbook is binary; it opens
in LibreOffice and probably in Excel, but functions such as COUNTIFS, TEXT format strings and data validation
may behave differently in Google Sheets or older Excel. Assumption to verify: open the .xlsx in Excel and
Google Sheets and re-run T1-T8.

Cost. Both cost nothing at this scale. The low-code side stays free only while it is a local file; sharing it
to students as a hosted app would need a platform whose free tier limits must be checked.

Security. The code build uses textContent and rejected hostile input; npm audit found 0 vulnerabilities, but it
has no dependencies, so that result says little. The spreadsheet's main risk is that users and logic share
one surface: anyone who can type an input can change the formulas or unprotect the Bookings sheet. Do not
assume the sheet protection is a control; verify by trying to edit B11 as a user. Also verify whether formula
injection is possible (typing =... into B5) and who patches the Calc version used.

Unsupported assumptions: that the minutes in §7.1 say anything about human effort (they are agent seconds);
that 8/8 on both means equal quality; that the code page is equally correct in every browser (only headless
Chrome was used).
```

Who answered: the same Claude Code session (claude-opus-5-5) that did the builds, given the pasted sections.
It is therefore not an independent reviewer; I treat every claim below as a hypothesis and checked three.

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "Both builds return the expected reasonCode for T1-T8 and leave B1/B2 unchanged." | Re-read the two raw outputs under §6: every reasonCode matches §3.5, and both T8 lines list B1 and B2 unchanged (`unchanged: True` on the low-code side). | confirmed |
| "A request ending at 24:00 is described as 23:00-00:00 in the low-code message." | The EDGE-end24 line of the low-code run shows "Room A-101 is available 23:00-00:00."; the code build shows 23:00-24:00 for the same input (unit test "end after 24:00 … ending exactly 24:00 is allowed" passes, and `toHHMM(1440)` gives 24:00). | confirmed |
| "Anyone who can type an input can change the formulas or unprotect the Bookings sheet." | Looked at `build_sheet.py`: only `Bookings` is protected, with no password, and `Checker` (inputs and formulas) is not protected at all. I did not open the Calc GUI to try it by hand. | plausible |
| "The workbook probably opens in Excel, but COUNTIFS/TEXT may behave differently in Google Sheets." | Not tested: I have no Excel or signed-in Google Sheets here. | plausible |
| "npm audit found 0 vulnerabilities, but it has no dependencies, so that result says little." | `package.json` has no `dependencies`; `npm audit` printed "found 0 vulnerabilities" after auditing 1 package (the app itself). | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
For this feature I recommend the code-based build. Both builds passed 8/8 of T1-T8 (§6), so correctness does
not decide it. The difference is everything around the result: the code build has 0 unresolved defects against
1 for the spreadsheet (the 24:00 message), 17 automated tests against none that ship with the workbook, 5 ok +
1 n/a security rows against 2 issues for the spreadsheet (anyone with the file can edit the logic; the runtime
is patched by others, §8), and readable git diffs instead of a binary file. The build-and-repair minutes
(1 vs 0, §7.1) are agent seconds and do not favour either side for a human.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run of `python tests/check_comparison.py` was clean (18 PASS); see `submission.yml`. |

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
Claude Code produced both builds: the JavaScript checker with its tests and the Calc workbook with its formulas.
Its first test script was wrong, `node --test tests/` does not accept a folder on Node 22, so nothing ran until
the script used a file pattern. It also first ran each low-code case in a fresh copy of the workbook, which would
have made T8 meaningless; the final run uses one workbook for T1-T7 and then compares the Bookings sheet. I
verified the outputs, not the explanations: T7 (13:00, 60 min) is available on both sides, so the strict
overlap comparison is right, and the extra 24:00 case showed a wrong "00:00" message in the spreadsheet only.
The minutes in §7 are the agent's, not mine, so I did not use them to judge effort.
