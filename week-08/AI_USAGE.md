# AI Usage Disclosure — Week 08

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (fresh session, started as a Claude subagent, no tools) | Claude Haiku 5.5 | diagnosis without the skill (Task 4) | none — "Do not edit code" |
| Claude (fresh session, prompt-only simulation of bug-detector) | Claude Haiku 5.5 | diagnosis with bug-detector (Task 5) | none — "Do not edit code" |
| Claude (agent in the Claude app, with a shell and GitHub access) | Claude Opus 5.5 | carried out the whole lab for me on my request: rebuilt the Week 07 app and suite, pasted the provided `canBook`, wrote the regression tests, wrote and zipped `SKILL.md`, ran both chats, made the two fixes, ran Vitest and the checker, drafted every section of `lab-report.md`, this file and `submission.yml`, made the commits and opened the PR | everything under `week-08/` except `README.md`, `buggy/` and `tests/` (provided) |

**Baseline.** There was no `week-07` branch or Week 07 folder, so `week-08/app/` (including T01–T14, X1, X2, AC5)
is a reconstruction written by Claude Opus 5.5 to the Weeks 06–07 spec, not my original Week 07 code.

**`skills/bug-detector/SKILL.md` was typed by me from the deck's text, not generated:** no — Claude Opus 5.5 wrote it
character for character from the deck's text (the text in README §5 Part 2). It is not a generated variant: the checker's K5 and K7 confirm the seven steps and the ZIP copy.

**I applied the patches myself, one minimal change per bug, after reviewing what the assistant
proposed:** no — Claude Opus 5.5 applied them: one changed line for BUG-A (`<=`/`>=` → `<`/`>`) and one deleted
line for BUG-B (`bookings.push`), in two commits. These are the same lines both chats proposed. Before
each fix, it ran each chat's proposed tests against the buggy code (§7).

**I used another assistant as well (to explain a failure, to draft text in lab-report.md, …):** yes — Claude Opus 5.5
drafted all of lab-report.md, including the §3 hypotheses (written before the two diagnosis chats ran), §7, §9.2 and §10.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — all were captured from
real `npx vitest run --reporter=verbose` runs in the cloud workspace. Only the ANSI colour codes were stripped
and repeated blank lines collapsed. The commit history shows the order of the runs.

**I can explain both bugs and both fixes — which line, why it was wrong, which test proves the
fix — without the assistant:** (to be answered by Muhammad after reading §3 and §8)

**Anything I accepted from the AI without fully understanding it:**
(to be answered by Muhammad)

Signed: Asoev Muhammadjon (AI-assisted, see above)
Date: 2026-12-07
