# SIS #06 — Report

**Name:** Asoev Muhammadjon
**Group:** Monday 16:00-19:00
**Date:** 2026-12-08

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | ClassSpot - books spots in one small gym class ("Boxing Basics, Saturday 10:00", 12 places) |
| The feature (one line) | Book 1-4 spots for a member, with name and spot rules, one booking per member and no overbooking |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules), plain HTML page, no framework, no dependencies; Node.js runs the case script |
| Low-code platform and plan | Google Sheets (formulas only), free Google account |
| Assistant (tool) | Claude (claude.ai, agent session with a shell, GitHub and my computer's built-in browser) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Environment (OS, browser, editor, runtime versions) | code: Linux container of the Claude session, Node.js v22.23.5, Python 3.13.18, headless Chromium (Playwright) for the screenshot; low-code: Claude desktop app built-in browser on my computer |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

I go to boxing classes, and small gyms often take bookings for a group class through chat messages: people write "+2 for Saturday", nobody counts properly, the class gets overbooked, and the same person ends up booked twice. **ClassSpot** is a tiny app for the person who runs one class (the coach or an administrator): a member's name and a number of spots go in, and the app either books them or explains why not.

**The feature** is "book spots": a member asks for 1 to 4 spots (themselves plus up to three friends) in the class *Boxing Basics, Saturday 10:00*, which has 12 places. The app checks the name, checks the number of spots, refuses a second booking under the same name, and refuses a request that does not fit into the places left. Every answer shows the status, a message the user can act on, and how many places are left. A refused request changes nothing.

**In scope:** one class, its capacity of 12, two fictional seed bookings (Aigerim 4, Daniyar 3, so 5 places left), the five rules of the contract, and the list of bookings.

**Out of scope:** several classes or dates, cancelling or editing a booking, payments, accounts and log-in, e-mail or SMS, a real database, and any real member data. All names are fictional.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | From the seed state (5 left), `Asel`, 2 spots shows **BOOKED**, "Booked 2 spots for Asel. 3 spots left." and Asel appears in the list | normal | T1 on both sides |
| AC2 | 4 spots is accepted and 5 spots shows "Choose 1 to 4 spots." with places left unchanged | normal | T2, T3 |
| AC3 | An empty, too short or non-letter name shows "Enter a name of 2-30 letters." and an invalid spot count (empty, 0, 5, 2.5, text) shows "Choose 1 to 4 spots."; nothing is added | invalid input | T3, T4, T5, T8 |
| AC4 | A second request under a name already booked (case and spaces ignored) shows "Asel already has a booking." and places left stay the same | invalid input | T6 |
| AC5 | A request for more spots than are left shows **REJECTED**, "Only 1 spot left." (or "Only N spots left.") and books nothing | failure | T7 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text; after trimming outer spaces 2-30 characters, only letters (any alphabet), single spaces and hyphens. `spots`: whole number 1-4, given as text (`"2"`); `""`, `"0"`, `"5"`, `"2.5"`, `"two"` are invalid. State: capacity 12; seed bookings Aigerim 4, Daniyar 3 (5 spots left). |
| Outputs | `status`: `BOOKED` or `REJECTED`; `message`: one sentence; `left`: places left after the request (whole number). On BOOKED the booking (name, spots) is added to the list. |
| Rules | Checked in this order, the first that fails decides: R1 name valid; R2 spots valid; R3 no booking yet under the same name (compared trimmed, case-insensitive); R4 spots <= places left; R5 otherwise book it. A REJECTED request changes nothing. |
| Error feedback | R1: "Enter a name of 2-30 letters." R2: "Choose 1 to 4 spots." R3: "<Name> already has a booking." R4: "Only N spots left." ("Only 1 spot left." for one; "The class is full." for zero). Success: "Booked N spots for <Name>. M spots left." (singular "spot" for 1). |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | seed state; `Asel`, `2` | BOOKED, "Booked 2 spots for Asel. 3 spots left.", left 3 |
| 2 | seed state; `Asel`, `5` | REJECTED, "Choose 1 to 4 spots.", left 5 |
| 3 | after Bek 4 (1 left); `Mira`, `2` | REJECTED, "Only 1 spot left.", left 1 |
| 4 | seed state; `aigerim `, `1` | REJECTED, "Aigerim already has a booking.", left 5 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | seed state; `Asel`, `2` | BOOKED, "Booked 2 spots for Asel. 3 spots left.", left 3 | (to run) |  | (to run) |  |
| T2 | boundary | seed state; `Timur`, `4` (largest allowed) | BOOKED, "Booked 4 spots for Timur. 1 spot left.", left 1 | (to run) |  | (to run) |  |
| T3 | boundary | seed state; `Timur`, `5` (one past the largest) | REJECTED, "Choose 1 to 4 spots.", left 5 | (to run) |  | (to run) |  |
| T4 | invalid | seed state; name empty, `1` | REJECTED, "Enter a name of 2-30 letters.", left 5 | (to run) |  | (to run) |  |
| T5 | invalid | seed state; `Asel`, `2.5` | REJECTED, "Choose 1 to 4 spots.", left 5 | (to run) |  | (to run) |  |
| T6 | repeated | seed state; `Asel`, `2`, then the same `Asel`, `2` again | 1st BOOKED (left 3); 2nd REJECTED, "Asel already has a booking.", left 3, Asel listed once | (to run) |  | (to run) |  |
| T7 | error | seed state; `Bek`, `4` (left 1), then `Mira`, `2` | Bek BOOKED (left 1); Mira REJECTED, "Only 1 spot left.", left 1 | (to run) |  | (to run) |  |
| T8 | error | seed state; `<b>Ali</b>`, `1` (markup in the name) | REJECTED, "Enter a name of 2-30 letters.", left 5, no markup rendered | (to run) |  | (to run) |  |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
