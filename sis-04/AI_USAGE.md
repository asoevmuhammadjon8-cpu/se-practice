# AI Usage Disclosure — SIS #04

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

**How this SIS was produced.** I (Muhammad) asked Claude in the claude.ai app, with access to my
GitHub repository and a Linux cloud workspace, to carry out the whole assignment and open the pull
request. The agent did every step: baseline, analysis, code, tests, screenshots, diagrams, report and
this file. It sent the analysis/plan and the implementation prompts to separate, fresh Claude
sessions that saw only those messages (report §8). Its commits are pushed from my account and carry
a `Co-Authored-By: Claude` trailer.

| Tool | Exact model / plan | Date | Used for | Which files it touched |
| --- | --- | --- | --- | --- |
| Claude (claude.ai agent session) | Claude Opus 5.5 (claude-opus-5-5) | 2026-12-09 | all of SIS #04: baseline, analysis, plan, feature, refactoring, tests, screenshots, diagrams, report, reflection (§10, instructor allowed Claude) | everything under `sis-04/` except `README.md`, `starter/`, `tests/` |
| Claude, fresh sub-session (report §8.1–8.2) | Claude Opus 5.5 | 2026-12-09 | codebase analysis (Task 1) and improvement plan | none directly; its answers are in report §8.1–8.2 |
| Claude, fresh sub-session (report §8.3) | Claude Opus 5.5 | 2026-12-09 | feature extension (Task 2): `filterRooms`, `checkRoom` | `app/src/filter.ts`, `app/src/booking.ts` (`checkRoom`) |
| Playwright + headless Chrome (run by the agent) | — | 2026-12-09 | the five screenshots in `evidence/` | `evidence/*.png` |

No Agent Skill and no extra MCP server was used for the code; the agent used the GitHub connector
only to read my branches and open the pull request.

**The assistant wrote, or helped write, tests in `app/`:** yes
All tests in `filter.test.ts`, `room.test.ts` and `App.test.tsx` were written by the agent; in
`booking.test.ts` it only renamed titles (added B1–B4, replaced the booking names "B1"/"B2" with
"booking 1"/"booking 2"). Expected values come from F1–F5 and AC1–AC5 applied to the fixed catalog
at the top of each file; the tests were run and seen failing before `filter.ts`/`checkRoom` existed,
and two mutations of `filterRooms` (report §6.1) made them fail.

**Every run pasted in report.md was produced by my code on my machine (or Codespace), unedited:** yes — produced unedited in the agent's cloud workspace (Node v22.23.5), not on my own laptop.

**Every number in report.md section 7 was measured the way its row says:** yes

**I shared no credentials, keys or private data with any tool:** yes

**Everything I submitted, I can explain and defend in class — including filterRooms, checkRoom and
why each module exists:** (to be confirmed by Muhammad after reading the code)

**Anything I accepted from the AI without fully understanding it:**
Report §10 (reflection) was also written by Claude, with my instructor's permission to use Claude
for it; it describes what was actually done and checked in this work.

Signed: Asoev Muhammadjon (via the Claude agent; to be confirmed)
Date: 2026-12-09
