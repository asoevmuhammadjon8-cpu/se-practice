# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, agent with my GitHub, browser and a shell) | claude-opus-5-5 | the change and the regression test (Parts 3–4), if an assistant wrote any of it — yes: it wrote the message change and the C3 test, and also ran Parts 0–5 (branch, app README and .gitignore, the two issues, C1–C7 runs, screenshots, fix.diff, PR #14), drafted this report's factual sections, the 8.2 checks and 9.2 | week-13/app/README.md, week-13/app/.gitignore, week-13/app/src/availability.js, week-13/app/src/validate.js, week-13/app/tests/duration-feedback.test.js, week-13/evidence/*, lab-report.md, AI_USAGE.md, submission.yml |
| Claude (claude.ai, agent with my GitHub, a browser and a shell; a second session on 8 December) | claude-opus-5-5 | Parts 6 and 9 (review and merge): read nurassylgalym's reviews on #14 and #15, wrote and posted my replies on #14 and #15, merged PR #14 (da702e4) and closed #12/#13 with "Fixed by #14", made the fixes from the review on #15 (ac086fc), ran his tests and C1–C7 on both of his branches, wrote and posted my reviews on his PR #21 (APPROVE, 3 inline comments) and PR #22 (COMMENT), and updated sections 1, 4.4, 5.2, 7.1, 7.2 and 9.3–9.5 of this report, this file and submission.yml. On 9 December, in the same chat, it also wrote section 10 (the reflection) at my request (my instructor allowed using the assistant for it), filled the author's answers in 7.2, set 9.5 to none and updated submission.yml and the PR #15 description | week-13/.gitignore, week-13/app/package.json, week-13/app/package-lock.json, week-13/lab-report.md, week-13/AI_USAGE.md, week-13/submission.yml; on GitHub: comments on #14 and #15, the merge of #14, #12/#13 closed, reviews on nurassylgalym/se-practice #21 and #22 |
| Claude (a separate chat context with no tools and no file access) | claude-opus-5-5 | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude (a separate chat context with no tools and no file access) | claude-opus-5-5 | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
The assistant committed f56109a and 031a1fa (src/availability.js, src/validate.js, tests/duration-feedback.test.js). I read them before the review of PR #14. The assistant also committed ac086fc (week-13/.gitignore, the package name in app/package.json and package-lock.json) after the review on #15.

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes
<!-- PR #14 was approved by my classmate nurassylgalym (his own account) at 031a1fa on 8 December 2026: https://github.com/asoevmuhammadjon8-cpu/se-practice/pull/14#pullrequestreview-6246254731. It was merged at exactly that commit (da702e4). Nobody else approved it, and I did not approve it myself. -->

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes
<!-- `git log --all` has no commit by nurassylgalym; he only left reviews (APPROVE on #14, COMMENT on #15). The merge of #14 was done from my account. -->

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no
<!-- The review of nurassylgalym's PR #21 (APPROVE, 3 inline comments) and of his PR #22 (COMMENT) were written and posted from my account by the assistant (Claude, claude-opus-5-5, row 2), at my request, after it ran his tests and the C1–C7 checks itself. My replies on my own PRs #14 and #15 were written and posted the same way. The review comments I received (7.1, and the review on #15) were written by nurassylgalym and posted from his account; whether he used an assistant for them is his to disclose. -->

**I classified every AI finding in §8.2 after checking it myself:** no
<!-- The assistant ran the checks in 8.2 (the code lines and the node runs) and proposed the classifications; I re-check them. -->

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** yes
<!-- Claude, claude-opus-5-5 (the same assistant as rows 1 and 2): it wrote issues #12 and #13, the PR #14 description, and my replies to the reviews on #14 and #15. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
<!-- The AI review answer in 8.1 is indented by two spaces per line so its numbered headings do not break the checker; the words are unchanged. -->

**Anything I accepted from the AI without fully understanding it:**
Nothing yet known.

Signed: Muhammad Ismoilov
Date: 9 December 2026

<!-- Section 10 (the reflection) was written by the assistant (Claude, claude-opus-5-5), not by me, at my request: my instructor allowed using the assistant for it. Its facts (the .pyc caught on #15, #12/#13 closed by hand, gate 5 and 031a1fa, the C2 test on #21) are from the reviews and commits linked in sections 7 and 9. -->
