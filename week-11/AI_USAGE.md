# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai agent session with a shell, computer and browser access) | Claude Opus 5.5 (`claude-opus-5-5`) | the feature: mock adapter, explain.ts, the button (Task 3); also reconstructing the missing Week 10 baseline app | `app/` (all files, incl. the reconstructed baseline), `evidence/*.png` |
| Claude, three fresh sub-conversations | Claude Haiku 5.5 (`claude-haiku-5-5`) | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude, a read-only Plan agent (no Edit/Write tools) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) | read-only agentic review (Task 6) | none — "Do not edit files" |
| Claude | Claude Opus 5.5 (`claude-opus-5-5`) | the two fixes (Task 7) | `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/App.tsx`, `evidence/*.png` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes
<!-- Name anything you accepted without reading. -->
The decisions in §4.2 were proposed by Claude, which did the whole lab at my request (the AI policy
for this lab is Level D and allows it). This "yes", and the "I can explain" answer below, are only
true once I have read `booking.ts`, `explain.ts` and `App.tsx` myself before grading.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes
Each finding was verified by a test, a probe or a step on the running page before it was labelled.
The verification was carried out by Claude on my behalf, as described in §7.3.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Opus 5.5 drafted every section of lab-report.md, this file and submission.yml. The §10
reflection is marked as a Claude draft, to be rewritten in my own words.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes
(Timeout: the adapter's promise is raced against a `setTimeout` that aborts and rejects after
`timeoutMs`; the catch returns the fallback built from the reason code. Contradiction:
`validateExplanation` rejects text whose status words disagree with `isAvailable`, and the
fallback is shown instead.)

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The Week 10 baseline in `app/` (booking.ts, booking.test.ts, App.tsx, AGENTS.md, the configs) is a
reconstruction by Claude, because my original Week 10 project was not in the repository. The
regular expression with a look-behind in `validateExplanation` (the V1 fix) is also AI-written.

Signed: Asoev Muhammadjon
Date: 2026-12-07
