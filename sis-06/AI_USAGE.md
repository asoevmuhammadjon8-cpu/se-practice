# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai agent session: shell, my GitHub, the Claude desktop app's built-in browser) | claude-opus-5-5 | the whole build on my instruction: requirements, contract and test cases, code-based implementation (Task 2), the Google Sheets version (Task 3), running all tests, checking the review findings, the two fixes, SAST/DAST/SCA, the factual sections of report.md, this file, submission.yml, every commit on branch sis-06 and the pull request | everything in sis-06/ except README.md and tests/; my Google Sheet "ClassSpot - low-code (SIS 06)" |
| Claude sub-agent "Explore" (read-only tools) | not displayed (started from the claude-opus-5-5 session) | read-only code review (Task 5) | none — "do not modify files" |

The commits on sis-06 carry my name and e-mail because the agent committed with my git identity,
at my request; I did not type them.

**The low-code platform's built-in AI:** not used. Gemini in Google Sheets was not opened. The
sheet's rows and formulas were pasted in by Claude through the built-in browser after I had signed
in to Google myself.

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no — Claude opened the files and ran every check listed in §6.2; I still have to go through them myself

**The eight test cases in report.md §5 were written before I built either version:** yes — committed in ca1e492, before the first code in 63e5a17 (written by Claude)

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no — Claude drafted all of them except the reflection, which I wrote myself (report §10, pasted unchanged); the drafted sections are marked in report.md and I must review and rewrite them before the deadline

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
The Sheets formula in column D (lowcode/FORMULAS.md: SUMPRODUCT/EXACT/MID/SEQUENCE) and the
Unicode normalization in code/src/validate.js (fix 1). I will go through both before the defence.

Signed: Asoev Muhammadjon
Date: 2026-12-08
