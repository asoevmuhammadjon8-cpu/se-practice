# AI Usage Disclosure — Week 05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (one fresh chat session with no tools, opened by the agent below; all four messages in the same session) | Claude Opus 5.5 | the plan (Task 1) | none — chat only; plan pasted into `lab-report.md` §2 |
| same session | Claude Opus 5.5 | the first version, v1 (Task 2) | `code/original/booking_v1.py` (its code block, saved exactly as returned) and the copy `code/booking.py` |
| same session | Claude Opus 5.5 | the critique (Task 5, the course's Prompt 4) | none — critique pasted into §6 |
| Claude (agent in the Claude app, with a shell and GitHub access) | Claude Opus 5.5 | carried out the whole lab for me on my request: created the branch, sent the spec and Prompts 1, 2 and 4 unchanged to the session above, saved v1, wrote all 25 tests, ran the suite and the checker, drafted every section of `lab-report.md` (including §2–§7, §9.2, §9.3 and the §10 conclusion), this file and `submission.yml`, made the commits and opened the PR | everything under `week-05/` except `README.md` and `tests/` (provided) |

Prompt 3 (debug) was not sent: no test or F check failed.

**The assistant wrote, or helped write, my tests in `code/`:** yes — Claude Opus 5.5 (the agent) wrote all 25 tests
in `code/test_booking.py`, several taken from the plan's boundary-case list (§2). Each expected value was derived
from AC1–AC5 before the suite was run, and the checker confirms it independently: every test except the
documented §9.2 one also passes on the checker's own exact implementation of AC1–AC5 (none is listed as
"not counted"), and the ten faulty versions are each caught (M1–M10).

**`code/original/` holds the assistant's first answer exactly as returned:** yes — the code block of the chat's
answer to Prompt 2, unedited, committed in `158cac6` before any test ran.

**Everything I submitted, I can explain and defend in class — including the overlap condition:** (to be answered by Muhammad after reading §3, §9 and §10)

**Anything I accepted from the AI without fully understanding it:**
(to be answered by Muhammad)

Signed: Asoev Muhammadjon (AI-assisted, see above)
Date: 2026-12-07
