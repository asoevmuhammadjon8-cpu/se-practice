# AI Usage Disclosure — Week 03

Required by the course academic policy (Generative AI use level **D** — AI-integrated).
AI use is expected in this lab. You remain responsible for the accuracy, testing and integrity of
everything you submit, including everything an AI tool produced.

| Tool | Exact model + version | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude: fresh session 1, no earlier context, no tools | claude-opus-5-5 (Claude Opus 5.5) | Prompt 1 — user stories (README §1 scenario pasted, then the prompt unchanged) | `original/prompt1-user-stories.md`, `lab-report.md` §2 (as returned); revised into `requirements/user-stories.md` |
| Claude: fresh session 2, no earlier context, no tools | claude-opus-5-5 (Claude Opus 5.5) | Prompt 2 — acceptance criteria (the three revised stories US-02, US-03, US-05 pasted, then the prompt unchanged) | `original/prompt2-acceptance-criteria.md`, `lab-report.md` §4; revised into `requirements/acceptance-criteria.md` |
| Claude: fresh session 3, no earlier context, no tools | claude-opus-5-5 (Claude Opus 5.5) | Prompt 3 — use-case diagram (prompt alone, unchanged) | `original/prompt3-use-case-diagram.md`, `lab-report.md` §6; revised into `requirements/use-cases.puml` |
| Claude (agent in the Claude app, with a shell, GitHub access and the built-in browser on my computer) | claude-opus-5-5 (Claude Opus 5.5) | At my request, carried out the whole lab: opened the three sessions above and sent the prompts, saved the originals, reviewed every story, criterion and diagram element, decided the two open questions (adopting the AI's proposal after checking it), wrote the traceability table, rendered the diagram on the PlantUML web server, ran both checkers, wrote every section of `lab-report.md`, this file and `submission.yml`, made the commits and opened the PR | everything under `week-03/` except `README.md` and `tests/` (provided unchanged) |

How the three sessions were run: each was a fresh Claude sub-session started by the agent, not a
window in the claude.ai chat. Each received one extra wrapper line before the pasted text, "Treat this
as a plain chat message. Do not use any tools; just reply in text exactly as you would in a chat." The
prompts themselves were pasted verbatim. The originals in `original/` and in the report are the
replies exactly as returned.

**One tool and one model for all three prompts:** yes
<!-- If "no", say which prompt used what. -->

**Did you use AI for anything beyond the three verbatim prompts** — rewriting your review, writing
the traceability table, drafting the conclusion? Name it. This is allowed and disclosed, not hidden.

Yes. Everything beyond the three prompts was done by the Claude agent named in the last row of the
table: the whole review (`lab-report.md` §3, §5, §7), the traceability table and §8, the checker
write-up in §9, the §10 conclusion, `submission.yml` and the PR description. I have not changed any
of it afterwards (yet).

**Everything I submitted, I can explain and defend in class:** (to be answered by Muhammad after reading the report)

**Anything I accepted from the AI without fully understanding it:**
(to be answered by Muhammad)

Signed: Asoev Muhammadjon (AI-assisted, see above)
Date: 2026-12-07
