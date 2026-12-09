# AI Usage Disclosure — SIS #02

Required by the course academic policy (Generative AI use level **D** — AI-integrated, and for this
assignment AI use is **required** in the working process). You are responsible for the accuracy and
integrity of everything you submit, including anything an AI tool produced. The complete exchanges
live in `report.md`, section 11 — this file is the summary, not a second copy.

| Tool | Exact model / plan | Used for | Which sections and files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, agent session with access to my GitHub repo and computer) | Claude Opus 5.5 (claude-opus-5-5) | At my request, carried out the whole SIS: wrote section 10 before Prompt A, ran Prompts A–D, reviewed the drafts, made the review decisions, finalised and rendered the models, traced T1–T4, wrote sections 1–9 and 13, ran the checker, filled `submission.yml`, made the commits and opened the PR | all of `sis-02/report.md`, `sis-02/models/*`, `sis-02/AI_USAGE.md`, `sis-02/submission.yml` |
| Claude, separate conversations (the "assistant" of Prompts A–D) | Claude Opus 5.5 (claude-opus-5-5) | B1 + B2 in one conversation (requirements draft, UML drafts); B3 + B4 in a new conversation (critique, revision) | the responses in `report.md` §11, `models/original/*.puml`, the base of `models/*.puml` |

**Three parts of this assignment are yours alone. All three were written without AI assistance:** no
<!-- The first scope statement and initial assumptions (report.md section 10, committed BEFORE
     Prompt A), the walkthroughs (section 6) and the reflection (section 9). If "no", say exactly
     what was assisted. An honest "no" costs far less than an undisclosed "yes". -->

All three were written by Claude at my request (my instructor allows using Claude for this):
section 10 was written and pushed in the first commit before Prompt A was run; the walkthroughs in
section 6 were traced by Claude message by message through the final `models/sequence.puml`; the
reflection in section 9 was written by Claude and says so in its first sentence.

**The files in `models/original/` are the assistant's Prompt B output, unedited:** yes

**Every source in section 13 is one I opened and read myself:** no — both PlantUML documentation
pages were opened and read by Claude on 2026-12-09, not by me. No lecture slides or textbook pages
are cited, because none were opened.

**Everything I submitted, I can explain and defend without consulting the assistant:** no — not yet;
I still have to study the final models before the defence.

**Anything I accepted from the AI without fully understanding it:**
The whole submission was produced by Claude; I have not yet reviewed every element myself.

Small technical notes: Prompts B–D were sent with a one-line wrapper telling the assistant to answer
as a plain chat assistant without tools (shown at the top of each prompt block); Prompts C and D were
passed as a file the assistant read, and the full file content is pasted in the prompt blocks.
Commit dates are December 2026, after the 18 October deadline.

Signed: Asoev Muhammadjon
Date: 2026-12-09
