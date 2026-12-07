# AI Usage Disclosure — Week 09

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude, three fresh sub-agent conversations (one per request, no shared history) | Claude Haiku 5.5 (`claude-haiku-5-5`) | Part 2 — writing the calls for R1, R2, R3 | calls/ (saved by me, unedited) |
| Claude (claude.ai agent session with shell, computer, browser and GitHub access) | Claude Opus 5.5 (`claude-opus-5-5`) | the whole lab at my request: branch, `check_room.json` (both drafts), running the checker, sending the prompt to the three Haiku chats, §§2-10 of the report, `submission.yml`, the commits and the PR | `tool/check_room.json`, `calls/*` (saved verbatim), `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**I wrote `tool/check_room.json` myself:** no
Claude Opus 5.5 wrote both versions. The first draft (commit `495c3d1`) was deliberately types +
`required` only, so the first checker run is a real finding (5 S fails); the final version adds
ranges, `items` and `additionalProperties`. Checked by `python tests/check_tool.py`: D1-D6 and
S01-S12 all PASS. I read the file and the reasons in lab-report §2.

**I used an AI to explain a JSON Schema keyword or a check:** no
<!-- If "yes": which one, and for what. -->

**Every reply in `calls/` and in lab-report.md section 4 is exactly what the model returned:** yes
One caveat: the Haiku chats were sub-agent conversations, so each reply reached me as the
sub-agent's final message. For R1 and R2 that message has prose around the JSON. I saved it as it
came and did not strip the prose, so F1 and F4 fail; see lab-report §4 and §9.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
The allow / ask / block decisions in §6 and the checkpoint in §7 were proposed by Claude. They are
only my own decisions once I have read them before grading; the A5 and A7 reasons depend on how
`git reset --hard` and pushing to `main` work, which I must be able to explain.

Signed: Asoev Muhammadjon
Date: 2026-12-07
