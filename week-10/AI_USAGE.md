# AI Usage Disclosure — Week 10

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (`Plan` sub-agent, no edit tools) | claude-opus-5-5 (Claude Opus 5.5) | read-only risk review (Task 2), and the read-AGENTS.md prompt (Part 1) | none — "WITHOUT editing files"; `git status` clean afterwards |
| Claude Code (`Plan` sub-agent, no edit tools) | claude-opus-5-5 | AGENTS.md review and patch draft (Task 6) | none itself; `app/AGENTS.md` was then patched with only the approved findings (§6.2) |
| Claude Code (general-purpose sub-agent) | claude-opus-5-5 | the R2 refactor (Task 8, prompt 3), after showing its file plan and waiting for approval | `app/src/availability.ts` (new), `app/src/booking.ts`, `app/README.md` |
| Claude (main session, computer/GitHub access, Level D "computer use permitted") | claude-opus-5-5 | the whole lab on my behalf: reconstructing the Week 08 starting app (none existed in the repo), running every command, checking the AI's claims, the register, the audit, the regression test, the screenshots (headless Chrome), this report, `submission.yml`, the commits and the PR | everything in `week-10/` except `README.md`, `provided/`, `tests/` |

**The review in Task 2 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every claim in lab-report.md §3.2 after opening the cited file myself:** yes
<!-- Each label in §3.2 was checked against the file or a real run (Node call, npm audit, git rev-parse, npm run build) by the main Claude session, not copied from the reviewer. -->

**Every change to `app/` was reviewed by me as a diff before I accepted it:** yes
<!-- Rejected: in §6.2 rows 10-12 and the new "## You must not" heading; in §8.2 the "fail closed on malformed stored bookings" change. The review was done by the main Claude session acting for me; I (Muhammad) must still read the diffs before the PR is graded. -->

**I used another assistant as well (to explain a risk, to draft text in lab-report.md, …):** yes
<!-- The same model, Claude Opus 5.5 (claude-opus-5-5), in the main session drafted every section of lab-report.md, including §10. The conclusion in §10 was therefore NOT written without the assistant. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
<!-- Captured to files in the cloud container and inserted programmatically. The prompts carry one added "Project root: ..." line (and, for prompt 3, a context line about R2), shown in the report. -->

**I can explain every score in my register, and why my release decision follows from it, without
the assistant:** no
<!-- To be changed to yes only after I have read §4 and §10 myself. -->

**Anything I accepted from the AI without fully understanding it:**
- `week-10/app/` as a whole: the Week 08 starting point is a reconstruction written by Claude, because the
  repository had no week-08 (or week-07) branch. It is not my original Week 08 code.
- The strict time regex in `app/src/availability.ts` (`parseTime`).

Signed: Muhammad Ismoilov
Date: 7 December 2026
