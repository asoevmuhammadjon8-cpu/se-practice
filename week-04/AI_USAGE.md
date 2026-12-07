# AI Usage Disclosure — Week 04

Required by the course academic policy (Generative AI use level **D** — AI-integrated). You are
responsible for the accuracy of everything you submit, including every diagram an AI drafted.

| Tool | Exact model | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude: chat session 1, fresh, no tools; all four messages in this one session | claude-opus-5-5 (Claude Opus 5.5) | First message (approved stories plus the setup line), then Task 1 — use-case draft | `models/original/use-case.puml` (its PlantUML block, as returned) |
| Claude: chat session 1 (same session) | claude-opus-5-5 (Claude Opus 5.5) | Task 2 — class draft | `models/original/class.puml` |
| Claude: chat session 1 (same session) | claude-opus-5-5 (Claude Opus 5.5) | Task 3A — sequence draft | `models/original/sequence.puml` |
| Claude: chat session 2, new, fresh; it read only the pasted stories and the three revised `.puml` files | claude-opus-5-5 (Claude Opus 5.5) | Critique of the revised diagrams | none directly; its points are recorded and judged in `lab-report.md` §6 |
| Claude (agent in the Claude app, with a shell, GitHub access and the built-in browser) | claude-opus-5-5 (Claude Opus 5.5) | At my request, carried out the whole lab: created the `week-04` branch, sent the four prompts unchanged to the sessions above, saved the originals, reviewed and revised the three diagrams, rendered them on the PlantUML web server, judged the critique, ran both checkers, wrote every section of `lab-report.md`, this file and `submission.yml`, made the commits and opened the PR | everything under `week-04/` except `README.md` and `tests/` (provided unchanged) |

**The files in `models/original/` are the AI's first replies, unedited:** yes. Each file holds the PlantUML code block of the reply exactly as returned. The reply's prose (explanations and assumption lists) was not saved as a file. Its assumptions are summarised in `lab-report.md` §3, and the rest is reflected in §4–§5.

**The revised diagrams in `models/` were corrected by me, and I can explain every element:** the corrections were made by the Claude agent on my behalf (see the last row of the table). Whether I can explain every element: (to be answered by Muhammad after reading §3–§5)

**Did an AI write any part of `lab-report.md` other than the critique it produced?** yes. Every section, including the findings (§3–§5), the verdicts (§6), the tables (§7–§8) and the §10 conclusion, was drafted by the Claude agent. I have not changed it afterwards (yet).

**Anything I accepted from the AI without fully understanding it:**
(to be answered by Muhammad)

Signed: Asoev Muhammadjon (AI-assisted, see above)
Date: 2026-12-07
