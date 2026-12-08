# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai app, agent session with shell, GitHub, browser) | Claude Opus 5.5 (`claude-opus-5-5`); paid Claude plan (not free) | first version (Task 4), through a sub-agent with the prompt in report §5.1 (commit 25d0fe9) | everything in `site/` |
| Claude sub-agent (separate, read-only) | Claude Opus 5.5 | agentic review (Task 7), ai-evidence.md Exchange 6 | none (read-only); fixes applied in 824d2f5 |
| Claude (main agent session) | Claude Opus 5.5 | translations (Task 5): wrote the Kazakh and Russian texts from the English ones (Tajik first, replaced by Kazakh on 8 Dec); review in report §6.2 | `site/lang/kk.json`, `site/lang/ru.json` |
| Claude (main agent and sub-agents) | Claude Opus 5.5 | planning (requirements draft, Exchange 1), design canvas and UML sources, the test script and its runs (Exchange 3), debugging (Exchange 4), refactoring (Exchange 5), drafts of the factual report sections, git commits, the PR, deployment steps in the browser | `report.md` §1–§9, `design/`, `tests/site_test.py`, `ai-evidence.md`, `submission.yml`, this file |

**What was AI-drafted that the course calls my own judgement (disclosed, not hidden):** the
requirements and stories (§2, I reviewed and kept them), the design decisions (§4.4, from the design I
approved), the review decisions (§8.3, proposed with evidence and confirmed by me). The privacy
classification (§3.2) is my own choice of what to publish. The reflection (§10) was written by me; at my request the assistant corrected sentences that wrongly said I did work the assistant did, fixed two wordings and cut three sentences to fit 600 words, adding no new ideas.

**I used only free plans and free tokens; I bought no subscription, host or domain:** no — I used a paid Claude plan; InfinityFree hosting and the subdomain are free, nothing was bought for this TSIS

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** no — I checked most of the facts, but I still need to double-check some details, especially my English level, to make sure everything is accurate.

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes (there is no other person on the site)

**I reviewed every translation myself; automated translation only assisted:** no — I do not speak Kazakh: the Kazakh texts are reviewed by a Kazakh-speaking classmate and the Russian ones by me (report §6.2)

**Every important finding of the agentic review was verified by me before I acted on it:** yes — every finding acted on was re-checked first (commands and results in report §8.3); the decisions themselves were delegated to the assistant, as disclosed above

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** no — see the disclosure above: the requirements, design decisions, test runs and review decisions were drafted by the assistant and approved by me; the privacy decisions are mine; the reflection is mine with factual corrections by the assistant

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes (inner code fences of three responses are shown as ~~~, which is noted in each)

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->
I accepted some AI suggestions about PHP security, CSRF protection, session and cookie settings, and .htaccess rules without fully understanding every technical detail. I understand their general purpose, but I still need to learn more about how they work. (Files: `site/includes/contact_store.php`, `site/includes/i18n.php`, `site/.htaccess`.)

Signed: Asoev Muhammadjon
Date: 2026-12-08
