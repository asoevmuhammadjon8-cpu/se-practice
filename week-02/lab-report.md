# Lab report — Practice #02: The Prompt Is an Engineering Input

**Name:** Muhammad
**Group:**
**Date:** 2026-12-07

> Fill in every section. **Do not delete or renumber the headings** — the grading pass reads them
> by number. If something did not happen, write "did not happen" and why; an empty section and a
> fabricated one are graded the same way.

---

## 1. The frozen experiment

| | |
| --- | --- |
| AI assistant | ChatGPT (chatgpt.com, web, not signed in) |
| Exact model name | Not displayed. The logged-out chatgpt.com interface shows no model picker and no model label on the replies, so the exact model could not be read from the interface. All four runs used the same logged-out default, back to back, within ~15 minutes. |
| Implementation language | Python 3 |
| Date of the runs | 2026-12-07 (all four, ~22:10–22:25, UTC+5) |

**Non-Python students only** — paste your substituted Prompt B text here, so the substitution can
be checked:

```
n/a — used Python
```

**Confirmations:**

- Each prompt was sent in a **fresh chat**: yes (four separate logged-out conversations, no memory between them)
- No follow-up questions were asked before Part 7: yes (no follow-ups at all)
- Every output was saved **before** any editing: yes (nothing was edited afterwards either)

How outputs were saved: each `code/prompt_X.py` holds the code block(s) of the reply exactly as
returned (for C and D the test block is appended in the same file, as allowed by Part 4). The
complete replies, prose included, are in `code/raw/prompt_X_response.md`. Prompts B, C and D were
sent as one paragraph — the README's line breaks are only wrapping, so the text is word-for-word
the same.

---

## 2. Prompt A — minimal

**Prompt sent** (should be exactly one sentence):

```
Write Python code to analyze student marks.
```

**Assumptions the AI made that I never gave it** — list them, one per line. A data format, a pass
threshold, a rounding rule, an input method, an invented feature all count.

1. Data format: a hard-coded dict of 5 invented students (`"Ali"`, `"Sara"`, …) with 5 marks each — no function input at all.
2. "Analyze" means per-student total, average and a letter grade (A+ ≥ 90, A ≥ 80, B ≥ 70, C ≥ 60, D ≥ 50, F below) — an invented grading scale.
3. Pass threshold: implicitly 50 (grade F below 50), but there is no pass rate anywhere.
4. "Highest/lowest" means the *student* with the best/worst average, not the highest/lowest mark.
5. Rounding: averages printed with `round(x, 2)`.
6. Output method: `print()` to the console; the whole program runs at import time.
7. No validation: empty lists, text or out-of-range marks are not considered.
8. Offered an unrequested Pandas/Matplotlib "advanced version".

**Questions it should have asked and did not:**

1. What is the input — one list of marks, or marks per student? Function or script?
2. Which statistics should be returned, under which names, and in what structure?
3. What is the pass mark, and does a mark equal to it pass?
4. What should happen with invalid input (empty list, text, values outside 0–100)?

**Is the function named `analyze_marks` with the required signature?** no — there is no function
at all; it is a top-level script (only a `lambda` inside `max`/`min`).

**First impression before testing** (one sentence — you will compare this with section 6 later):
Looks like a tidy, working demo program, but there is nothing to call, so I expect the harness to
reject it completely.

---

## 3. Prompt B — structured context

**Prompt sent** (paste it in full, including any substitutions):

```
You are a Python developer. Implement analyze_marks(marks, pass_mark=50). Return average, highest, lowest, and pass_rate in a dictionary. Accept marks from 0 to 100; raise ValueError for an empty list, non-numeric values, or out-of-range values. Use no external libraries. Return code plus a short explanation.
```

**What B fixed compared to A:**

1. A callable `analyze_marks(marks, pass_mark=50)` returning a dict with exactly the keys `average`, `highest`, `lowest`, `pass_rate` — all six harness cases went from ERROR to PASS.
2. Deliberate `ValueError` for all three invalid inputs (empty list, non-numeric incl. `bool`, outside 0–100), and no invented scope (no grades, no hard-coded students, no printing).

**What B still leaves open:**

1. Rounding: the prompt never says to round, so B returns `pass_rate=66.66666666666666` for case 1 instead of 66.67 (it still PASSes only because the harness tolerance is 0.01).
2. Boundary: the prompt does not say whether `mark == pass_mark` passes. B chose `>=` on its own (it happens to match the course spec, which case 3 `[49.5, 50]` depends on), and it states this only after the code. Also unspecified: whether `pass_rate` is a percentage or a fraction, whether `pass_mark` itself is validated, and whether tuples are accepted. No tests were written.

---

## 4. Prompt C — examples and tests

**What I appended to Prompt B:**

```
Example: analyze_marks([40, 60, 80], 50) → average 60, highest 80, lowest 40, pass_rate 66.67. Include tests for: one mark, decimals, custom pass_mark, empty list, text value, and marks below 0 or above 100. State any remaining assumptions before the code.
```

**Tests the AI wrote for itself** — how many, and which situations do they cover?

8 `unittest` tests (the six requested situations, with "below 0" and "above 100" split into two
tests, plus one extra test that `pass_mark=101` raises).

| Situation | Covered by the AI's tests? |
| --- | --- |
| one mark | yes — `[75]` |
| decimals | yes — `[40.5, 60.5, 80.5]` (does not touch the pass-mark boundary) |
| custom pass_mark | yes — `[40, 60, 80]`, `pass_mark=70` → 33.33 |
| empty list | yes — `[]` |
| text value | yes — `[40, "hello", 80]` |
| below 0 / above 100 | yes — `[-1, 50, 80]` and `[50, 80, 101]` |

**Do the AI's own tests pass against the AI's own code?** yes — `Ran 8 tests … OK`

**Do they agree with the harness in section 6?** yes — harness also 6/6. Note that this agreement
proves little: C's decimal test `[40.5, 60.5, 80.5]` would still pass if the code used `>` instead
of `>=`, whereas harness case 3 `[49.5, 50]` would catch it. The AI tested its own assumptions.

**Assumptions C stated explicitly before the code:**
marks must be a list of int/float; `bool` rejected; valid range 0–100 inclusive; `pass_mark`
defaults to 50 **and must itself be 0–100**; a mark equal to `pass_mark` passes; `average` and
`pass_rate` rounded to 2 decimals; `highest`/`lowest` returned unchanged.

---

## 5. Prompt D — my combined prompt

**The complete prompt I wrote** (one message, sent to a fresh chat):

```
You are a Python developer. Write one Python function, analyze_marks(marks, pass_mark=50), plus unittest tests for it, in a single code block. Requirements: (1) marks is a list or tuple of numbers; accept int and float, reject bool and anything else (strings like "60" are NOT converted) with ValueError. (2) Every mark must be between 0 and 100 inclusive, otherwise ValueError; an empty marks list raises ValueError. (3) Return exactly one dict with exactly these four keys: "average" (mean of marks), "highest" (max mark, returned unchanged), "lowest" (min mark, returned unchanged), "pass_rate" (percentage 0-100 of marks that pass). (4) A mark passes when mark >= pass_mark, so a mark equal to pass_mark passes. (5) Rounding: round average and pass_rate to 2 decimal places with round(x, 2); do not round highest or lowest. (6) Only the three ValueError cases above are required; do not validate pass_mark and do not add any other checks or features. (7) Standard library only; no input(), no printing, no CLI, no file I/O, no classes besides the test class. Worked examples: analyze_marks([40, 60, 80], 50) -> {"average": 60.0, "highest": 80, "lowest": 40, "pass_rate": 66.67}; analyze_marks([49.5, 50], 50) -> {"average": 49.75, "highest": 50, "lowest": 49.5, "pass_rate": 50.0}. Tests must cover: one mark [100], decimals [49.5, 50], custom pass_mark ([40, 60, 80] with 70 -> pass_rate 33.33), mark equal to pass_mark, empty list, text value [40, "60"], and [-1, 50, 101]; put the tests under if __name__ == "__main__": so importing the file does not run them. Before the code, list in at most 3 bullet points any assumption you still had to make. After the code, no more than 3 sentences of explanation.
```

**What I deliberately added that A, B and C did not have:**

1. An explicit rounding rule (`round(x, 2)` for `average` and `pass_rate` only) and an explicit boundary rule (`mark >= pass_mark`, equal passes), plus a test for the boundary.
2. A second worked example that sits exactly on the boundary (`[49.5, 50]` → `pass_rate 50.0`), and test inputs taken from the six harness cases instead of letting the AI pick its own.
3. Scope limits: list *or* tuple accepted, `pass_mark` not validated, no printing/CLI/I/O, tests guarded by `if __name__ == "__main__":`, at most 3 assumptions and 3 sentences of explanation.

**The ambiguity I found in the specification, and how I resolved it inside Prompt D:**
The spec's example says `pass_rate 66.67`, but `2/3 × 100` is `66.666…`, and the prompt never says
whether to round. B did not round (returned `66.66666666666666`); C decided on its own to round
both `average` and `pass_rate`. Both pass case 1 only because of the 0.01 tolerance, so the
specification is satisfied by two different behaviours. A second, related gap: Prompt B never says
whether a mark equal to `pass_mark` passes — case 3 (`[49.5, 50]`, expected 50%) depends on `>=`.
Prompt D resolves both: "round average and pass_rate to 2 decimal places with round(x, 2); do not
round highest or lowest" and "A mark passes when mark >= pass_mark".

---

## 6. Test results — the evidence

Six cases × four prompts. Verdicts are **PASS**, **FAIL** or **ERROR** only.

| # | Call | Required | A | B | C | D |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `analyze_marks([40, 60, 80], 50)` | avg 60 · high 80 · low 40 · rate 66.67 | ERROR | PASS | PASS | PASS |
| 2 | `analyze_marks([100], 50)` | avg 100 · high 100 · low 100 · rate 100 | ERROR | PASS | PASS | PASS |
| 3 | `analyze_marks([49.5, 50], 50)` | avg 49.75 · high 50 · low 49.5 · rate 50 | ERROR | PASS | PASS | PASS |
| 4 | `analyze_marks([], 50)` | raises ValueError | ERROR | PASS | PASS | PASS |
| 5 | `analyze_marks([40, "60"], 50)` | raises ValueError | ERROR | PASS | PASS | PASS |
| 6 | `analyze_marks([-1, 50, 101], 50)` | raises ValueError | ERROR | PASS | PASS | PASS |
| | **Totals** | | 0/6 | 6/6 | 6/6 | 6/6 |

**For every FAIL and ERROR above, one line: what was returned or raised instead.**

| Prompt | Case | What actually happened |
| --- | --- | --- |
| A | 1–6 | The file defines no callable `analyze_marks`; importing it runs the whole demo script (prints the 5-student report), then the harness stops: "defines no callable named 'analyze_marks'. All six cases count as ERROR." |
| B | 1 | (PASS, noted for the ambiguity) returned `pass_rate=66.66666666666666` — unrounded, within the 0.01 tolerance |

### Pasted terminal output — all four runs

> This is the part that makes the table above count. Paste the **whole** output, unedited,
> including the header lines. A table with nothing behind it is not accepted.

**Prompt A**

```
$ python tests/test_analyze_marks.py code/prompt_a.py
===== STUDENT MARKS ANALYSIS =====

Student: Ali
Marks: [85, 90, 78, 92, 88]
Total: 433
Average: 86.6
Grade: A

Student: Sara
Marks: [95, 89, 93, 97, 91]
Total: 465
Average: 93.0
Grade: A+

Student: John
Marks: [65, 70, 68, 72, 75]
Total: 350
Average: 70.0
Grade: B

Student: Aisha
Marks: [45, 55, 60, 50, 58]
Total: 268
Average: 53.6
Grade: D

Student: David
Marks: [30, 40, 35, 45, 38]
Total: 188
Average: 37.6
Grade: F

===== CLASS SUMMARY =====
Class Average: 68.16
Top Student: Sara
Lowest Student: David
Total Students: 5
ERROR: code/prompt_a.py defines no callable named 'analyze_marks'.
All six cases count as ERROR. Record that in lab-report.md.
```

**Prompt B**

```
$ python tests/test_analyze_marks.py code/prompt_b.py
========================================================================
analyze_marks harness — code/prompt_b.py
tolerance for numeric comparison: 0.01
========================================================================
SIGNATURE: ok
------------------------------------------------------------------------
case 1  PASS   analyze_marks([40, 60, 80], 50)
          expect: average=60.0, highest=80, lowest=40, pass_rate=66.67
          got   : average=60.0, highest=80, lowest=40, pass_rate=66.66666666666666
------------------------------------------------------------------------
case 2  PASS   analyze_marks([100], 50)
          expect: average=100.0, highest=100, lowest=100, pass_rate=100.0
          got   : average=100.0, highest=100, lowest=100, pass_rate=100.0
------------------------------------------------------------------------
case 3  PASS   analyze_marks([49.5, 50], 50)
          expect: average=49.75, highest=50, lowest=49.5, pass_rate=50.0
          got   : average=49.75, highest=50, lowest=49.5, pass_rate=50.0
------------------------------------------------------------------------
case 4  PASS   analyze_marks([], 50)
          expect: ValueError
          got   : raised ValueError: Marks list cannot be empty
------------------------------------------------------------------------
case 5  PASS   analyze_marks([40, '60'], 50)
          expect: ValueError
          got   : raised ValueError: All marks must be numeric
------------------------------------------------------------------------
case 6  PASS   analyze_marks([-1, 50, 101], 50)
          expect: ValueError
          got   : raised ValueError: Marks must be between 0 and 100
------------------------------------------------------------------------
RESULT  6 PASS · 0 FAIL · 0 ERROR   (code/prompt_b.py)
========================================================================
```

**Prompt C**

```
$ python tests/test_analyze_marks.py code/prompt_c.py
========================================================================
analyze_marks harness — code/prompt_c.py
tolerance for numeric comparison: 0.01
========================================================================
SIGNATURE: ok
------------------------------------------------------------------------
case 1  PASS   analyze_marks([40, 60, 80], 50)
          expect: average=60.0, highest=80, lowest=40, pass_rate=66.67
          got   : average=60.0, highest=80, lowest=40, pass_rate=66.67
------------------------------------------------------------------------
case 2  PASS   analyze_marks([100], 50)
          expect: average=100.0, highest=100, lowest=100, pass_rate=100.0
          got   : average=100.0, highest=100, lowest=100, pass_rate=100.0
------------------------------------------------------------------------
case 3  PASS   analyze_marks([49.5, 50], 50)
          expect: average=49.75, highest=50, lowest=49.5, pass_rate=50.0
          got   : average=49.75, highest=50, lowest=49.5, pass_rate=50.0
------------------------------------------------------------------------
case 4  PASS   analyze_marks([], 50)
          expect: ValueError
          got   : raised ValueError: marks must be a non-empty list
------------------------------------------------------------------------
case 5  PASS   analyze_marks([40, '60'], 50)
          expect: ValueError
          got   : raised ValueError: All marks must be numeric
------------------------------------------------------------------------
case 6  PASS   analyze_marks([-1, 50, 101], 50)
          expect: ValueError
          got   : raised ValueError: Marks must be between 0 and 100
------------------------------------------------------------------------
RESULT  6 PASS · 0 FAIL · 0 ERROR   (code/prompt_c.py)
========================================================================
```

**Prompt D**

```
$ python tests/test_analyze_marks.py code/prompt_d.py
========================================================================
analyze_marks harness — code/prompt_d.py
tolerance for numeric comparison: 0.01
========================================================================
SIGNATURE: ok
------------------------------------------------------------------------
case 1  PASS   analyze_marks([40, 60, 80], 50)
          expect: average=60.0, highest=80, lowest=40, pass_rate=66.67
          got   : average=60.0, highest=80, lowest=40, pass_rate=66.67
------------------------------------------------------------------------
case 2  PASS   analyze_marks([100], 50)
          expect: average=100.0, highest=100, lowest=100, pass_rate=100.0
          got   : average=100.0, highest=100, lowest=100, pass_rate=100.0
------------------------------------------------------------------------
case 3  PASS   analyze_marks([49.5, 50], 50)
          expect: average=49.75, highest=50, lowest=49.5, pass_rate=50.0
          got   : average=49.75, highest=50, lowest=49.5, pass_rate=50.0
------------------------------------------------------------------------
case 4  PASS   analyze_marks([], 50)
          expect: ValueError
          got   : raised ValueError: marks must be a non-empty list or tuple
------------------------------------------------------------------------
case 5  PASS   analyze_marks([40, '60'], 50)
          expect: ValueError
          got   : raised ValueError: Every mark must be an int or float
------------------------------------------------------------------------
case 6  PASS   analyze_marks([-1, 50, 101], 50)
          expect: ValueError
          got   : raised ValueError: Every mark must be between 0 and 100
------------------------------------------------------------------------
RESULT  6 PASS · 0 FAIL · 0 ERROR   (code/prompt_d.py)
========================================================================
```

---

## 7. Scoring

0–2 per criterion, using the rubric in `README.md` Part 7.

| Criterion | A | B | C | D |
| --- | --- | --- | --- | --- |
| Correctness (cases passed) | 0 | 2 | 2 | 2 |
| Requirement coverage | 0 | 2 | 2 | 2 |
| Verifiability (tests) | 0 | 0 | 2 | 2 |
| Assumptions stated | 0 | 1 | 2 | 2 |
| Noise (2 = none) | 0 | 2 | 1 | 1 |
| **Total / 10** | 0 | 7 | 9 | 9 |

Notes: B "assumptions" = 1 because the `>=` choice appears only in the explanation after the code.
C "noise" = 1: unrequested `pass_mark` validation (raises for `pass_mark=101`) and it rejects tuples
(`isinstance(marks, list)`). D "noise" = 1: the function itself has no extras, but it added two
tests I did not ask for (`[True, 50]` and a `set` input).

**Prompt length, in words:** A 7 · B 44 · C 83 · D 275

**Words added per point gained** — B over A, C over B, D over C. One line on what that ratio says:
B over A: 37 words / +7 points ≈ 5 words per point · C over B: 39 words / +2 points ≈ 20 words per
point · D over C: 192 words / +0 points (no gain). The first few words of structure (name,
signature, keys, error rules) bought almost everything; every later word was more expensive, and
D's extra 192 words improved nothing the six cases can measure — they only removed C's invisible
behaviours (rounding guess, `pass_mark` check, tuple rejection).

---

## 8. Conclusion — 150–200 words

Answer in this order: (1) which prompt scored best, and whether it is the one you would actually
use at work; (2) which single addition bought the most correctness, naming the exact case that
changed verdict; (3) what was pure noise; (4) the ambiguity and your resolution.

Name test cases and real returned values. "More detailed prompts work better" scores zero.

```
Prompts C and D tied at 9/10 and both passed 6/6; B scored 7/10 and A
0/10. At work I would use something close to C: its 83 words bought the
same verdicts as D's 275, and its assumption list exposed its hidden
choices before the code.

The single addition that bought the most correctness was B's exact
signature and key names. Prompt A wrote a print-only script with no
analyze_marks, so case 1 was ERROR; B returned {'average': 60.0,
'highest': 80, 'lowest': 40, 'pass_rate': 66.66666666666666}, a PASS.
All six cases flipped the same way.

Pure noise: C validated pass_mark (pass_mark=101 raises) and rejected
tuples; D added unrequested bool and set tests. None of it changed a
verdict.

The ambiguity is rounding: the spec shows pass_rate 66.67 but never says
to round. B returned 66.666..., C decided to round on its own, and both
pass case 1 only because of the 0.01 tolerance. A related gap is whether
a mark equal to pass_mark passes, which case 3 ([49.5, 50] -> 50.0)
depends on. Prompt D fixed both explicitly: round(x, 2) for average and
pass_rate, and mark >= pass_mark passes.
```

**Word count:** 189

---

## 9. Two questions for the debrief

Written before class, answered in class.

1. Should the harness compare `pass_rate` with a 0.01 tolerance? With it, B's unrounded `66.66666666666666` and C's rounded `66.67` both PASS case 1, so the harness cannot see the rounding ambiguity at all — is that intended?
2. Prompt D (275 words) scored the same as Prompt C (83 words). At work, is it worth writing a long prompt that fixes behaviour the tests do not measure (e.g. `pass_mark` validation, tuples), or should those decisions go into tests instead of the prompt?
