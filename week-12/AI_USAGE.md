# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (cloud session started from the Claude app, with access to my GitHub repo) | claude-opus-5-5 (Claude Opus 5.5) | the code-based build, with the deck's implementation prompt (Task 3) | `app/` (all files), `evidence/baseline.png`, `evidence/code-*.png` |
| Claude Code, same session (LibreOffice Calc has no built-in AI) | claude-opus-5-5 (Claude Opus 5.5) | the low-code build: wrote the Calc formulas into the workbook with a script and ran T1-T8 on it (Task 4) | `lowcode/` (all files), `evidence/lowcode-*.png` |
| Claude Code, same session | claude-opus-5-5 (Claude Opus 5.5) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat (answer pasted in lab-report §9.2) |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no
<!-- Name anything you accepted without reading. -->
I asked Claude Code to do the whole practice for me end to end. The accept/modify/reject decisions in §4.4 were
made by the same Claude Code session, based on the tests and the contract, not by me reading every line. I must
review `app/src/*.js` and `lowcode/formulas.md` myself before this is graded.

**The contract and T1-T8's expected results were committed before either build:** yes (commit 3e8f01a, before ad3b29d and 5f7d168)

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** no
<!-- The §9.3 checks were done by the Claude Code session against the pasted outputs and files. -->
The checks in §9.3 were carried out by Claude Code against the recorded outputs and files; two claims it could
not check are labelled `plausible`, not `confirmed`.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
The same Claude Code session (claude-opus-5-5) wrote every section of lab-report.md, including §9.5 and the §10
reflection, plus this file, `submission.yml` and the PR description. The timings in §7.1 are that agent's
wall-clock time, not mine.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
(the `npm test` block keeps only the result and summary lines of the real TAP output; nothing in them was changed)

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The nested formulas in `lowcode/smart-campus-lowcode.xlsx` (cells E4, E5 and B11) and the openpyxl scripts in
`lowcode/tooling/`. Also the overlap/validation code in `app/src/validate.js` and `app/src/availability.js`,
which I accepted on the strength of the tests.

Signed: Muhammad Ismoilov
Date: 7 December 2026
