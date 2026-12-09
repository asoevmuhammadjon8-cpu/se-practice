# AI Usage Disclosure — SIS #03

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched | Reused from |
| --- | --- | --- | --- | --- |
| Claude (fresh chat session with no tools, opened by the agent below) | Claude Opus 5.5 | the plan (stage A), exchange B1 | none: chat only, pasted into `report.md` §11 | this SIS |
| same session | Claude Opus 5.5 | Python v1 (stage B), exchange B2 | `code/original/booking_v1.py` (its code block, saved exactly as returned), copied unchanged to `code/booking.py` | this SIS |
| Bolt.new | not displayed ("Standard") | web prototype v1 (stage B) | `web/original/` | week-06 (copied unchanged from `week-06/original/`, with `evidence/web-v1.jpg` = `week-06/evidence/v1.jpg`) |
| Claude (a second fresh session, not the one that wrote v1) | Claude Opus 5.5 | critique (stage C), exchange B3 | none: chat only | this SIS |
| Bolt.new | not displayed ("Standard") | repair (stage D), exchanges B4–B6, Bolt versions 6–8 | `web/final/src/lib/rooms.ts`, `web/final/src/App.tsx` | this SIS (continuing the Week 06 project from version 5) |
| Claude (agent in the Claude app, with a shell, GitHub access to my repo, my Bolt session in the desktop app's built-in browser, and my Downloads folder after I approved it) | Claude Opus 5.5 | **carried out the whole SIS for me, at my request.** It wrote §2 (the baseline) and §10 (the reflection) as well as every other section of `report.md`, this file and `submission.yml`. It ran B1–B6, wrote and ran the tests, built both pages and ran T1–T12 with a Playwright script, took the screenshots, made the commits (under my GitHub identity, with a Co-Authored-By line) and opened the PR | everything under `sis-03/` except `README.md` and `tests/` (provided) | — |

**About §2 and §10.** The README asks for the baseline (§2) and the reflection (§10) to be written
without AI. I asked Claude to write both, because, as I told it, my instructor allowed me to use Claude
for this assignment. Each section says so in its own text. §2 was committed first (`facbc12`), before
B1, and has not changed since.

**The assistant wrote, or helped write, my tests in `code/`:** yes. The agent wrote all 30 tests in
`code/test_booking.py`. It started from my Week 05 suite, removed one test (the string-input test) and
added six for T7–T11 and an empty-list blocked case. The expected values come from AC1–AC5 and the
brief's table, not from running the code. The checker confirms this independently: the suite passes
on its reference implementation, and each of the ten faulty versions M1–M10 is caught.

**`code/original/` and `web/original/` hold the AI's first versions exactly as returned:** yes.
`booking_v1.py` is B2's code block, committed in `59f1c34` before any test ran. `web/original/` is
byte-identical to `week-06/original/`.

**Every result in report.md section 5 was actually run or seen, not assumed:** yes. The Python
columns come from the checker's own run. The page columns come from the Playwright script run on
2026-12-09 against locally built copies of both exports. "Not testable" marks every case the page
could not set up (§5).

**Everything I submitted, I can explain and defend in class — including the overlap condition
and what the agent did in section 9:** (to be answered by Muhammad after reading §3, §8, §9 and §10)

**Anything I accepted from the AI without fully understanding it:**
(to be answered by Muhammad)

Signed: Asoev Muhammadjon (AI-assisted, see above)
Date: 2026-12-09
