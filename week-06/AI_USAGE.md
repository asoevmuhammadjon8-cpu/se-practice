# AI Usage Disclosure — Week 06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | model not displayed (selector shows "Standard"); free plan, daily token limit reached after the 4th cleanup prompt | prototype v1 (Task 2), initial prompt sent unchanged | `original/` (all source: `src/App.tsx`, `src/components/RoomList.tsx`, `src/lib/rooms.ts`, `src/lib/bookingCheck.ts`, config files) |
| Bolt.new | same | cleanup prompts (Task 4): 2 fix prompts + 2 cleanup prompts → versions 2–5 | `prototype/src/App.tsx`, `prototype/src/lib/rooms.ts`, `prototype/package.json`, `prototype/package-lock.json` |
| Claude (Anthropic), Claude Opus 5.5, `claude-opus-5-5`, in the Claude app with computer/browser access | at my request, did the whole lab end to end | see below | `lab-report.md` (all sections), `AI_USAGE.md`, `submission.yml`, `evidence/*`, git commits and the PR |

**I used another assistant as well (to explain code, to draft text in lab-report.md, …):** yes

Claude Opus 5.5 (`claude-opus-5-5`) did the following, on my instruction "do all the assignment":
- Set up the `week-06` branch and wrote the two §2 predictions **before** Bolt was opened (commit `47fe98f`, before the v1 commit `b7c6cf1`).
- Typed the deck's prompts into Bolt.new in the Claude app's built-in browser (I signed in to Bolt myself), downloaded v1 and the final.
- Bolt's preview frame would not accept clicks from that browser, so, with my approval, it used Bolt's **Publish** button and ran every test on the published page `https://smart-campus-room-av-j3gd.bolt.host`, republishing after each accepted change. The page holds only fictional data.
- Ran T1–T9 on v1 and on the final, took every screenshot, chose the issues, filled in the brackets of the fix prompts, and judged Bolt's changes and suggestions.
- Drafted §8, §9 and §10 of `lab-report.md`. **These are the assistant's words, not written by me without it**, which the template asks for. I have to read them and be able to say them myself in class.
- Left Bolt's generated `dist/` build folder out of `prototype/` (documented in lab-report §7).

**`original/` holds Bolt's first version exactly as downloaded, and `evidence/v1.png` shows it:** yes. The screenshot is `evidence/v1.jpg`, taken from Bolt's preview panel before any cleanup prompt.

**Every screenshot in `evidence/` is an unedited capture of the page as it behaved:** yes. They are the browser tool's own captures saved unchanged as JPG. `issue-5.jpg` is a capture of GitHub's view of `original/package.json`, not of the page.

**I can explain the component I chose in lab-report.md section 8 — and how the page decides
availability — without the assistant:** yes. The `src/lib/bookingCheck.ts` rules are in §8, and I am going through them before class.

**Anything I accepted from the AI without fully understanding it:**
- `prototype/package-lock.json`: Bolt regenerated it when it removed `@supabase/supabase-js`. I did not read the lock-file changes line by line.
- `prototype/src/App.tsx`: `const now = toMinutes(nowInput) ?? 0;`. If the current-time field is cleared, the page silently uses 00:00 as "now" instead of saying the field is empty. I noticed this but could not send another prompt (Bolt's token limit).

Signed: Muhammad (GitHub `asoevmuhammadjon8-cpu`)
Date: 2026-12-07
