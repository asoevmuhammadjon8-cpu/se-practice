# Week 01 — Manual vs AI: Comparison

**Name:** Asoev Muhammadjon
**Group:** Monday 16:00-19:00
**Date:** 2026-12-08

---

## 1. Facts

| | Manual (Part 1) | Rocket (Part 2) |
| --- | --- | --- |
| Language / stack used | Python 3 console script, standard library only (`statistics`) | Unknown. Never got past sign-in |
| Time to first version that ran | 12 min | — (no version) |
| Time to all 4 test cases passing | 20 min | — (never ran) |
| Number of attempts / prompts needed | 1 program. Claude Code helped write it (see `AI_USAGE.md`) | 0 prompts submitted. 5 sign-in attempts over two days, all failed |
| Lines of code you actually wrote | 23 non-blank lines in `marks.py`, written with Claude Code's help | 0 |
| Did it handle invalid marks (case B)? | Yes. `-5`, `101`, `abc` and the empty value are skipped | Not testable |
| Did it handle an empty list (case D)? | Yes. Prints `No valid marks.` | Not testable |
| Did it use the ≥ 50 pass threshold? | Yes (`s >= 50`) | Not testable |
| Output format matches the spec? | Yes. Average 2 decimals, pass rate 1 decimal with `%` | Not testable |
| Can you explain every line of it? | Yes | Nothing to explain. No code was produced |

Rocket: no code download and no preview link exist. The evidence is the 4 screenshots in
`ai/screenshots/` and the attempt log in `ai/prompts.md`.

## 2. Test results

| Case | Input | Manual output | Rocket output | Spec says | Match? |
| --- | --- | --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | 5 · 67.00 · 92 · 23 · 60.0% | not run | avg 67.00 · high 92 · low 23 · pass 60.0% | Manual ✅ · Rocket — |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | 5 · 71.60 · 100 · 47 · 80.0% | not run | avg 71.60 · high 100 · low 47 · pass 80.0% | Manual ✅ · Rocket — |
| C | `10, 20, 30` | 3 · 20.00 · 30 · 10 · 0.0% | not run | avg 20.00 · high 30 · low 10 · pass 0.0% | Manual ✅ · Rocket — |
| D | `abc, , xyz` | `No valid marks.` | not run | clear message, no crash | Manual ✅ · Rocket — |

Extra manual checks: empty input → `No valid marks.`; `nan, inf, 50` → only `50` counted.

## 3. What the AI added that I never asked for

- Rocket: cannot be observed, because no app was generated.
- Claude Code (Part 1 helper): used Python's `statistics` module and the `:=` walrus
  operator. I did not ask for either. Both work, but the walrus operator means
  Python 3.8+ is required, so I wrote that in `manual/README.md`.

## 4. What the AI got wrong or silently skipped

- Rocket, sign-in: "Continue with Google" opened a blank `about:blank` pop-up and then
  showed "Something went wrong." Email sign-in showed the same message in Chrome and in
  a clean browser with no extensions. The network log shows no sign-in request is ever
  sent, so the tool fails before it does anything, and it gives the user no reason.
- Rocket, building: nothing to report, because no app was built.

## 5. The defect I asked Rocket to fix

**Prompt I used:** none. There was no app to fix.

**Result:** not applicable.

**What this tells me:** an AI builder that is a hosted service can simply be unavailable
to you because of region, network or account issues, with no error you can act on. A
script on my own machine does not have that dependency.

---

## 6. Reflection (200–300 words)

*Drafted with Claude's help from my notes and results. See `AI_USAGE.md`.*

**1. What did the AI genuinely speed up?** In Part 1, Claude Code got me to a working
program quickly. The first version ran after 12 minutes, and all four cases passed at
20 minutes. It handled the hard parts, case B and case D, with a `try/except` around
`float()` and an empty-list check. I would probably have missed those on my first try.

**2. Where did the AI cost me time, or look right but wasn't?** Rocket cost me the most
time and gave me nothing. Over two evenings I tried Google sign-in, email sign-in,
Chrome and a clean browser. Every time it said "Something went wrong." It never says
why, and the network log shows the request is never even sent. The marketing page looked
ready to use, but the product was not usable from my network.

**3. Which artefact would I put my name on?** The manual script. It is short, I have run
it on all four required cases plus edge cases like `nan` and `inf`, and I can explain
every line. But it was not written without AI, so I disclosed that.

**4. What must a human engineer still be responsible for?** Checking the result against
the specification myself: running every test case, not trusting that "it runs" means
"it's correct". Also knowing which parts the AI wrote, and being honest about it.
Finally, having a plan B when the AI tool is down, because the deadline doesn't move.
