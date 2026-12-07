# AI Usage Disclosure — Week 07

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code sub-agent (fresh, no edit tools) | claude-haiku-5-5 (Claude Haiku 5.5) | the first test suite (Task 3): the deck's generation prompt, as pasted in lab-report §4 | none itself; its answer was saved by the main session, unedited, to `suites/first/booking.test.ts` (and copied to `app/src/booking.test.ts`); `git status` showed no other change |
| Claude Code sub-agent (a second fresh one, no edit tools) | claude-haiku-5-5 (Claude Haiku 5.5) | the improvement prompt (Task 5), as pasted in lab-report §6.2 | none itself; the accepted proposals were applied by the main session (§6.2 table) |
| Claude (main session, with access to my computer, browser and GitHub; Level D, "computer use and all other plugins are permitted") | claude-opus-5-5 (Claude Opus 5.5) | the whole lab on my behalf: the branch, the extraction, the plan and its reasons (§3), the review (§5), every run, the final suite, the mutants, the UI checks (headless Chrome driven by a Playwright script, not my own hands), all of lab-report.md including §9 and §10, this file, `submission.yml`, the commits and the PR | everything in `week-07/` except `README.md`, `starter/`, `tests/` and `suites/first/` (which holds Haiku's file) |

**I used an assistant to extract `canBook` (Task 1), or to fix a defect in it:** yes
<!-- Claude Opus 5.5 moved the decision block from App.tsx into app/src/booking.ts, copied character for character
     (room.bookings -> bookings, setResult(ok) -> return ok). Checked by: npm run build and tsc passing, the first suite
     (written against the plan, not the code) passing 17/17, and the page giving Available / Unavailable as expected in
     U1, U2, U5. No defect fix was needed: booking.ts was never changed after the extraction (except the three mutants,
     each restored with git checkout). -->

**I used another assistant as well (to explain a failure, to draft text in lab-report.md, …):** yes
<!-- Claude Opus 5.5 (claude-opus-5-5), the main session, drafted EVERY section of lab-report.md, including the reasons in §3,
     §9 and the conclusion in §10. §9 and §10 are therefore NOT written without the assistant, which the README asks for.
     I (Muhammad) must read them and rewrite §10 in my own words before this is graded. -->

**`suites/first/` holds the assistant's first test file exactly as it generated it:** yes

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
<!-- Captured with tee/grep in the cloud workspace and inserted by script. The mutant runs in §7 are filtered with
     grep -E 'FAIL|Tests |RUN' (said so in §7). The improvement answer in §6.2 is indented by 4 spaces (said so there),
     because its own "### 1." headings broke the checker's section parsing; the words are unchanged. -->

**I can explain every test in my final suite — its input, its expected result and the AC behind
it — without the assistant:** no
<!-- To be changed to yes only after I have read app/src/booking.test.ts and lab-report §3 myself. -->

**Anything I accepted from the AI without fully understanding it:**
- `week-07/app/` starts from the provided `starter/`, because this repository has no `week-06` branch; it is not my own Week 06 Bolt project.
- Vitest is pinned to 2.1.9 because Vitest 5.1.2 would not install next to the starter's Vite 5 (peer-dependency conflict).
- The UI evidence (`evidence/ui-1.png` … `ui-5.png`) comes from a scripted headless browser, not from clicking in my own browser.

Signed: Muhammad Ismoilov
Date: 7 December 2026
