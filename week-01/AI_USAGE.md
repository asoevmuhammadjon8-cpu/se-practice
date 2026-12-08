# AI Usage Disclosure — Week 01

Required by the course academic policy (Generative AI use level **D** — AI-integrated).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Version / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Rocket (rocket.new) | free | Part 2: generated the "MarksCalc" Next.js web app from the one-line prompt (10 Sept). Code was not downloaded | `week-01/ai/` (screenshots only) |
| Claude Code | — | Part 1: helped write the marks-statistics program | `week-01/manual/marks.py` |
| Claude (claude.ai, Claude Opus 5.5) | — | Tested `marks.py` on the 4 cases and edge cases. Wrote `manual/README.md`, `ai/prompts.md` (from my screenshots), this file and the draft of `comparison.md` (including the reflection). Made the git commits and opened the PR on my behalf | `week-01/manual/README.md`, `week-01/ai/prompts.md`, `week-01/comparison.md`, `week-01/AI_USAGE.md`, `.gitignore` |

**Part 1 (`week-01/manual/`) was written without any AI assistance:** no
<!-- If "no", say exactly what was assisted. An honest "no" costs far less than an undisclosed "yes". -->
I used Claude Code to help write `marks.py`. Claude then tested it and wrote its README.

**Everything I submitted, I can explain and defend in class:** yes

**Anything I accepted from the AI without fully understanding it:**
- Rocket's generated Next.js/TypeScript code. I only used the running preview and never
  read or downloaded the source.
- `marks.py`: the walrus operator `:=` inside the list comprehension, and
  `statistics.mean` instead of `sum / len`. Both work and are tested.
- `comparison.md`: the reflection was drafted by Claude from my results. I reviewed it
  before submitting.

Signed: Asoev Muhammadjon
Date: 2026-12-08
