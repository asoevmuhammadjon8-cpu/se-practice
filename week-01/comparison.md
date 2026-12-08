# Week 01 — Manual vs AI: Comparison

**Name:** Asoev Muhammadjon
**Group:** Monday 16:00-19:00
**Date:** 2026-12-08

---

## 1. Facts

| | Manual (Part 1) | Rocket (Part 2) |
| --- | --- | --- |
| Language / stack used | Python 3 console script, standard library only (`statistics`) | Next.js + TypeScript web app (Rocket chose this) |
| Time to first version that ran | 12 min | ~9 min (prompt 17:49 → running app on screen 17:58) |
| Time to all 4 test cases passing | 20 min | Never. Only case A was tested, and its average format is wrong |
| Number of attempts / prompts needed | 1 program. Claude Code helped write it (see `AI_USAGE.md`) | 1 prompt + answers to Rocket's clarifying questions (score 63% → 80%). No follow-up prompt |
| Lines of code you actually wrote | 23 non-blank lines in `marks.py`, written with Claude Code's help | 0 |
| Did it handle invalid marks (case B)? | Yes. `-5`, `101`, `abc` and the empty value are skipped | Not tested. Input is one numeric field, so the list can't be pasted |
| Did it handle an empty list (case D)? | Yes. Prints `No valid marks.` | Not tested |
| Did it use the ≥ 50 pass threshold? | Yes (`s >= 50`) | Yes by default (50), but it is a slider the user can change |
| Output format matches the spec? | Yes. Average 2 decimals, pass rate 1 decimal with `%` | No. Average is shown as `67.0%` (1 decimal plus a `%` sign). Pass rate `60.0%` is correct |
| Can you explain every line of it? | Yes | No. I never saw or downloaded the generated Next.js code |

## 2. Test results

| Case | Input | Manual output | Rocket output | Spec says | Match? |
| --- | --- | --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | 5 · 67.00 · 92 · 23 · 60.0% | 5 · **67.0%** · 92 · 23 · 60.0% | avg 67.00 · high 92 · low 23 · pass 60.0% | Manual ✅ · Rocket ⚠️ average format |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | 5 · 71.60 · 100 · 47 · 80.0% | not tested | avg 71.60 · high 100 · low 47 · pass 80.0% | Manual ✅ · Rocket — |
| C | `10, 20, 30` | 3 · 20.00 · 30 · 10 · 0.0% | not tested | avg 20.00 · high 30 · low 10 · pass 0.0% | Manual ✅ · Rocket — |
| D | `abc, , xyz` | `No valid marks.` | not tested | clear message, no crash | Manual ✅ · Rocket — |

## 3. What the AI added that I never asked for

- A whole **web app in Next.js + TypeScript**, branded "MarksCalc", when I asked for a small program.
- An **adjustable pass-threshold slider** (0–100). The spec says the pass mark is fixed at 50.
- A **grade distribution chart** with letter bands it made up: A 90–100, B 75–89, C 60–74, D 50–59, F 0–49.
- Pass/Fail badges per mark, a "Clear all" button, a Total/Passing/Failing summary bar, and support for decimal marks.

## 4. What the AI got wrong or silently skipped

- **Average format:** case A shows `67.0%`. The spec wants `67.00`, with 2 decimals and no `%`.
  An average of marks is not a percentage.
- **Input model:** marks are entered one at a time in a numeric field, so a list
  like `88, 47, -5, 101, abc, 73, 50, , 100` can't be given as one input. The spec's
  "process a list" behaviour can't be checked directly.
- **Never asked about the rules that matter:** Rocket's questions were about input method and
  purpose. It never asked what a valid mark is, the pass threshold, rounding, or what to do
  with no valid marks.
- **Unknown on B/C/D:** I don't know whether it rejects `-5`/`101`, or what it shows for zero
  valid marks. It is unverified, not proven correct.

## 5. The defect I asked Rocket to fix

**Prompt I used:** none. I did not send a follow-up prompt. When I came back in December,
Rocket's sign-in failed every time (`ai/screenshots/signin-errors-dec/`).

**Result:** not fixed.

**What this tells me:** the prompt I would have sent is *"Show the average as a number with
exactly 2 decimals and no % sign, e.g. 67.00."* A defect that small still needs a human to spot
it, because the app looks polished and the number is almost right.

---

## 6. Reflection (200–300 words)

*Drafted with Claude's help from my notes and results. See `AI_USAGE.md`.*

**1. What did the AI genuinely speed up?** Rocket went from a one-line prompt to a
running, good-looking web app in about 9 minutes. That includes a chart and a threshold
slider I could never build by hand that fast. For Part 1, Claude Code got me to a working
script in 12 minutes, with all four cases passing at 20.

**2. Where did it look right but wasn't?** Case A in Rocket shows "Average 67.0%". It looks
correct at a glance, but the spec says 67.00 with no percent sign. Rocket also invented a
grading scale and an adjustable pass mark that nobody asked for. Its clarifying questions
were about how to enter data, never about what counts as a valid mark, so the hardest
cases (B and D) were not even possible to test as given.

**3. Which would I put my name on?** The manual script. It is short, tested on all four
cases plus edge cases, and I can explain every line. I can't explain Rocket's Next.js
code because I never saw it. A UI I can't read is not something I can defend.

**4. What must a human still be responsible for?** Writing down the real rules before
prompting, testing every case against the spec instead of trusting a nice UI, deciding
which extra features are scope creep, and being honest about which parts the AI wrote.
