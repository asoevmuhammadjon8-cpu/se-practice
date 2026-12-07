# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, agent with my GitHub, browser and a shell) | claude-opus-5-5 | the change and the regression test (Parts 3–4), if an assistant wrote any of it — yes: it wrote the message change and the C3 test, and also ran Parts 0–5 (branch, app README and .gitignore, the two issues, C1–C7 runs, screenshots, fix.diff, PR #14), drafted this report's factual sections, the 8.2 checks and 9.2 | week-13/app/README.md, week-13/app/.gitignore, week-13/app/src/availability.js, week-13/app/src/validate.js, week-13/app/tests/duration-feedback.test.js, week-13/evidence/*, lab-report.md, AI_USAGE.md, submission.yml |
| Claude (a separate chat context with no tools and no file access) | claude-opus-5-5 | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude (a separate chat context with no tools and no file access) | claude-opus-5-5 | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
The assistant committed f56109a and 031a1fa (src/availability.js, src/validate.js, tests/duration-feedback.test.js). I read them before the review of PR #14.

**My pull request was approved by a classmate, never by me or by a second account of mine:** no
<!-- Not approved yet: PR #14 has no review, and the decision in 9.3 is NO MERGE. Nobody approved it. -->

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no
<!-- Not written yet: section 7.2 is still open. -->

**I classified every AI finding in §8.2 after checking it myself:** no
<!-- The assistant ran the checks in 8.2 (the code lines and the node runs) and proposed the classifications; I re-check them. -->

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- Claude, claude-opus-5-5 (the same assistant as row 1): it wrote issues #12 and #13 and the PR #14 description. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
<!-- The AI review answer in 8.1 is indented by two spaces per line so its numbered headings do not break the checker; the words are unchanged. -->

**Anything I accepted from the AI without fully understanding it:**
Nothing yet known.

Signed: Muhammad Ismoilov
Date: 8 December 2026
