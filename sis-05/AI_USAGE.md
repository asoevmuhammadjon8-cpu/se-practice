# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude sub-agent "Explore" (read-only tools: no Edit or Write) | claude-opus-5-5 (started from the agent session below) | read-only risk review (Task 4) | none — "do not modify files"; `git status` afterwards showed no change in `project/` |
| Claude (claude.ai agent session: a Linux shell, my GitHub) | claude-opus-5-5 | the whole SIS on my instruction: choosing ClassSpot from my SIS 06 as the project, the baseline commit, every command and test run (Node 22, 18 and 20, headless Chromium), `AGENTS.md`, the pattern decision, checking each review finding, the register, the audit, both mitigations (tests first), the safeguards, the release decision, `report.md` §1-§11 including the reflection (§10, at my request; my instructor allowed Claude for it), this file, `submission.yml`, every commit on `sis-05` and the pull request | everything in `sis-05/` except `README.md` and `tests/` |

The commits on `sis-05` carry my name and e-mail because the agent committed with my git identity,
at my request; I did not type them.

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes — the sub-agent had no Edit/Write tool; it had a shell, and the prompt forbade any change; `evidence/review-verification.txt`

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — Claude ran every check listed in §5.2 and set the labels; I still have to go through them myself

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no — Claude reviewed and committed the diffs (`evidence/R1.diff`, `evidence/R2.diff`); I review them before the defence
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
Neither exactly: Claude wrote it and kept working from it in the same session; the read-only
reviewer was told in its prompt to read it. It was not loaded automatically.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no — Claude drafted the weaknesses, acceptance criteria, labels, L × I scores, the pattern decision, the audit answers, the safeguards and the release decision (marked "draft" in report.md), and Claude also wrote the reflection (§10) at my request, with my instructor's permission

**Every output in report.md was pasted from a real run, unedited:** yes — the raw files are in `evidence/`; one planted-bug log was re-run because a shell mistake printed the wrong exit code (report §11.2)

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — the names in the app (Aigerim, Daniyar, Asel, İsa…) are invented test data

**Anything I accepted from the AI without fully understanding it:**
The Unicode parts: the `nameKey()` regex with U+0307 in `project/src/logic.js` (R2), the
Unicode-version difference between Node 18 and 22 (R7), and the Node 18 CommonJS/ESM failure (R3).
I will go through them before the defence.

Signed: Asoev Muhammadjon
Date: 2026-12-09
