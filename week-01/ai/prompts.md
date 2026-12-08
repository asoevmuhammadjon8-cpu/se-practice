# Week 01 — Rocket prompt log

**Tool:** Rocket (rocket.new), web version, free tier
**Session:** 10 September 2026, about 17:49–18:12 (times taken from the screenshot files)

---

## 1. Prompt I typed (exactly as given in the README)

```
Build a small program that processes a list of student marks and prints:
average, highest, lowest, and pass rate.
```

## 2. Rocket's first reaction — screenshot #1

`screenshots/01-prompt-score-and-question.png`

- **Agent detected prompt score: 63%**
- Rocket said the score was good enough to build, but offered questions to make the
  prompt more complete. It did not refuse to build.

## 3. Questions Rocket asked me, and my answers

| # | Rocket's question | Options offered | My answer |
| --- | --- | --- | --- |
| 1 | How do you want to enter the student marks? | Type them in manually · Upload a file (CSV/Excel) · Both options available · Other | **Type them in manually** ("Enter marks one by one or as a list in the app") |
| 2 | What the project is for (purpose / audience) | — (not captured in a screenshot) | **Personal / learning project** ("Just for practice or personal use, no real users"). This answer is visible in screenshot #2 |

Other questions between these two were not captured in screenshots.

**Note (requirements engineering):** Rocket asked how the data gets in and who it is
for. It never asked what counts as a valid mark, what the pass threshold is, how to
round, or what to do with an empty or invalid list. Those are exactly the rules from
Part 1 that decide correctness.

## 4. Rocket's rewritten / enhanced prompt — screenshot #2

`screenshots/02-rewritten-prompt-and-built-app.png`

Final prompt score: **80%**. Rocket's text, word for word:

> **Rocket Enhanced**
>
> A personal student marks calculator web app where you manually enter a list of marks
> and instantly see computed statistics — average score, highest mark, lowest mark, and
> pass rate — all displayed in a clean, easy-to-read results view.
>
> Building with Next.js and TypeScript.

### What Rocket added by itself (never asked for)

- **Tech stack:** a Next.js + TypeScript **web app**. I asked for "a small program".
- **A name and branding:** "MarksCalc — Student marks statistics calculator".
- **An adjustable pass threshold slider** (0–100, default 50). The spec fixes it at 50.
- **A grade distribution bar chart** with its own letter bands it invented:
  A (90–100), B (75–89), C (60–74), D (50–59), F (0–49).
- **Pass / Fail badges** on every mark, a "Clear all" button, and a summary bar
  (Total students / Passing / Failing / Pass threshold).
- **Decimal marks** accepted (e.g. 84.5).

## 5. Build and preview — screenshot #3

`screenshots/03-app-running-case-A.png`. The running app with case A entered.

## 6. Test results on the Rocket app

| Case | Input | What the app showed | Matches spec? |
| --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | Total students 5 · Average **67.0%** · Highest 92 · Lowest 23 · Pass rate 60.0% (3 passing · 2 failing) | **Partly.** Values are correct, but the average is shown with 1 decimal (spec: 2, `67.00`) and with a `%` sign, although an average mark is not a percentage |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | Not tested | — |
| C | `10, 20, 30` | Not tested | — |
| D | `abc, , xyz` | Not tested | — |

**Why B–D are hard to test here:** the app takes one mark at a time in a numeric field
labelled "Mark (0 – 100)". You cannot paste the list from case B or D, and a number
field may not even let you type `abc` or an empty value. Whether it rejects `-5` and
`101` or silently accepts them was not checked.

## 7. Follow-up fix prompt

Not done. No follow-up prompt was sent. The defect I would fix first is the average
format: `67.0%` should be `67.00`.

## 8. Code download

Not downloaded. Evidence is the screenshots above.

## 9. Later sign-in attempts (December)

When I came back to finish this week in December, Rocket's sign-in failed every time
("Something went wrong.", Google and email, two browsers). The network log showed no
sign-in request ever being sent. Screenshots: `screenshots/signin-errors-dec/`. So I
could not go back to test cases B–D or send the fix prompt.
