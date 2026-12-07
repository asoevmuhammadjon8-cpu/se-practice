# Week 06 — Lab report

**Name:** Muhammad (GitHub `asoevmuhammadjon8-cpu`)
**Group:** not stated
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings** — the checker and the
grader find your answers by them. Add rows to any table; never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Tool | Bolt.new |
| Exact model (as Bolt shows it, or `not displayed`) | not displayed (Bolt's selector only says "Standard") |
| Bolt project link (or `not shared`, and why) | https://bolt.new/~/sb1-5nnxke48 (private project; opens only for my Bolt account, not published) |
| Browser and version | Built-in browser of the Claude desktop app 18.35363.2 (Electron 45.6.1, Chromium-based), Windows 11 x64 |
| If you could not use Bolt.new: the tool you used instead, and why | n/a: Bolt.new was used |

---

## 2. Task 1 — define before generating

**Two predictions, written BEFORE you send the first prompt.** Where do you expect v1 to go wrong?
Fill the first three columns now; fill the last one after Task 3.

| # | What I expect to go wrong | AC it concerns | Was I right? (after Task 3) |
| --- | --- | --- | --- |
| 1 | v1 will not let me supply the current time: it will use the real clock (`new Date()`), so T6 (starts at 09:00 with now = 09:00) cannot be set up | AC1 | Right. `App.tsx` starts `now` from `new Date()` and only offers −30m/+30m; from 17:27 the nearest values were 09:27 and 08:57, so T6 was Not testable (issue 1). |
| 2 | v1 will treat touching bookings as overlapping (`<=` instead of `<`), so T1 11:00–12:00 next to 10:00–11:00 comes out Unavailable | AC4 | Wrong. `overlaps()` in `src/lib/rooms.ts` uses `aStart < bEnd && aEnd > bStart`, so touching is allowed — but T1 still could not be run, because no room has the 10:00–11:00 booking (issue 2). |

**The initial prompt exactly as I sent it** — the deck's prompt with AC1–AC6 pasted in place of
`[paste AC1–AC6]`, nothing else changed:

```text
Build a small responsive Smart Campus Room Availability Checker. Requirements: AC1: Accept a candidate interval only when 0 ≤ start < end ≤ 1440 and start is after the supplied current time.
AC2: Reject a booking longer than 120 minutes.
AC3: Reject the request when the selected room is blocked.
AC4: Reject any interval that overlaps an existing booking; touching endpoints are allowed.
AC5: Show a clear Available / Unavailable decision without changing the existing booking data.
AC6: The page remains usable at desktop and narrow/mobile width and gives understandable validation feedback. Use fictional sample data only. Keep the implementation simple and within one-page scope. Do not add authentication, backend services, analytics, or unrelated features. After building, briefly list the main files/components you created.
```

---

## 3. Task 2 — prototype v1

v1 export saved in `original/` and screenshot saved as `evidence/v1.png` **before** any cleanup
prompt: yes (`original/` = `project-bolt-sb1-5nnxke48.zip` as downloaded; `evidence/v1.jpg`)

**Bolt's list of the files/components it created, pasted unedited:**

```text
Main files created:

src/App.tsx — the one-page checker UI (room list, time inputs, decision panel, current-time control)
src/components/RoomList.tsx — the selectable room list with blocked/open badges and bookings
src/lib/rooms.ts — sample data, types, and time helpers
src/lib/bookingCheck.ts — the availability rules that produce the decision and feedback message
```

**What v1 does — one line per thing that works, or visibly does not:**

- One page: a list of four fictional rooms (101, 204, 310 blocked, 412) on the left, two `type="time"` inputs on the right; the decision appears live, there is no Check button.
- Shows a green "Available" or red "Unavailable" panel with a reason ("The end time must be after the start time.", "Bookings are limited to 120 minutes…", "…overlaps an existing booking…").
- Current time = the computer's real clock at page load (`new Date()` in `App.tsx`); it can only be moved with −30m / +30m buttons, so from 17:14 it never reaches exactly 09:00.
- No room has the lab's base booking 10:00–11:00 (Room 101 has 09:00–10:30 and 14:00–15:00; Room 204 has 11:00–13:00), and there is no way to block or unblock a room — only Room 310 is hard-coded as blocked and it has no bookings.
- The room list hides bookings that already ended before the current time ("No upcoming bookings" on Room 101 at 17:14), so the bookings that cause a conflict can be invisible.
- No end-of-day option: `toMinutes()` rejects hours > 23 and the time input stops at 23:59, so 24:00 cannot be entered.
- In scope: no Book button, no storage, no fetch, no login; the rooms are held in `useState` and never written.

**Repair prompt** (only if the first build did not run — the deck allows one, then the result is
v1). Leave empty if you did not need it:

```text
```

---

## 4. Task 3 — the nine cases

Base for every case unless the row says otherwise: **current time 09:00**, room **not blocked**,
the room's **only booking 10:00–11:00**. The Expected column comes from AC1–AC6 — do not change it.
Write each result exactly as **Available**, **Unavailable** or **Not testable** (the page gives you
no way to set up the case). Save each final run as `evidence/final-T<n>.png`.

| # | Case | What you set up and request | Expected | AC | Result on v1 | Result on final | Final screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | Touching | 11:00–12:00 | Available | AC4 | Not testable | Available | final-T1.jpg |
| T2 | Overlap | 10:30–11:30 | Unavailable | AC4 | Not testable | Unavailable | final-T2.jpg |
| T3 | Blocked | 11:00–12:00, room blocked | Unavailable | AC3 | Unavailable | Unavailable | final-T3.jpg |
| T4 | Exactly 2 hours | 12:00–14:00 | Available | AC2 | Not testable | Available | final-T4.jpg |
| T5 | Over 2 hours | 12:00–14:01 | Unavailable | AC2 | Not testable | Unavailable | final-T5.jpg |
| T6 | Starts now | 09:00–09:30 (current time 09:00) | Unavailable | AC1 | Not testable | Unavailable | final-T6.jpg |
| T7 | Reversed times | 12:00–11:00, and the page says why | Unavailable | AC1, AC6 | Unavailable | Unavailable | final-T7.jpg |
| T8 | Same check twice | T1, then T1 again without reloading | Available | AC5 | Not testable | Available | final-T8.jpg |
| T9 | Narrow screen | T1 at about 375 px wide | Available | AC6 | Not testable | Available | final-T9.jpg |

**How v1 was run.** Bolt's preview frame did not take clicks in my browser, so v1 was published from Bolt unchanged (`https://smart-campus-room-av-j3gd.bolt.host`) and tested there on 2026-12-07 at about 17:27. The current time was moved with −30m to **08:57**, the nearest value to 09:00 that v1 allows. **Not testable** = the base cannot be set up in v1: no room has the single booking 10:00–11:00, and the current time cannot be 09:00. T3 was run on Room 310, the only blocked room, which has no bookings: 11:00–12:00 → Unavailable, "Room 310 is currently blocked and cannot be booked." T7 was run on Room 101: 12:00–11:00 → Unavailable, "The end time must be after the start time." Both rejections do not depend on the missing base data, so I counted them. An attempt at T1 on Room 101 gave Available, but against the wrong bookings (`issue-2.jpg`). An attempt at T6 on Room 204 with now = 08:57 gave Available (`issue-1.jpg`).

**How the final was run.** The final is Bolt version 5, republished to the same address and tested there on 2026-12-07 between 17:41 and 21:17. The base: current time typed as 09:00 in the header, **Room 204**, whose only booking is now 10:00–11:00, not blocked. T3 used the new "Block room" button on Room 204, and the room was unblocked afterwards. T8 was run on a fresh page load: 11:00–12:00 was entered, then entered again. Both times the page said Available, and Room 204 still listed only "Team project meeting · 10:00–11:00". T9 was run with the browser emulating 375 × 812 (portrait) after a reload; the screenshot is 750 × 1624 px. The inputs show the browser's 12-hour format (11:00 AM, 12:00 PM); the messages use 24-hour time.


---

## 5. Issue log — cleanup targets

One row per issue you chose to act on (or deliberately not act on). At least **two**: one
functional and one usability or code-quality issue when you have them. If v1 passed every case,
log a justified cleanup that preserves behaviour. Save a screenshot of each as
`evidence/issue-<n>.png`.

| # | Issue | Evidence: steps → expected → observed | Priority | Decision |
| --- | --- | --- | --- | --- |
| 1 | Functional: the current time cannot be supplied. `App.tsx` takes it from the real clock and only steps ±30 min (AC1, T6) | Load the page at 17:27, press −30m 17 times, choose Room 204, request 09:00–09:30 → expected: now = 09:00 can be set and the request is **Unavailable** (start is not after now) → observed: now stops at 08:57 (09:27 one step earlier), and the page says **Available** "Room 204 is available from 09:00 to 09:30" (`issue-1.jpg`) | High | Fix |
| 2 | Functional: the base of all nine cases cannot be set up. No room has the single booking 10:00–11:00, and a room cannot be blocked or unblocked; only Room 310 is hard-coded as blocked (AC3, AC4; T1–T5, T8, T9) | Choose Room 101, request 11:00–12:00 → expected: a room whose only booking is 10:00–11:00, so T1 tests touching endpoints, plus a way to block that same room for T3 → observed: **Available**, but Room 101's bookings are 09:00–10:30 and 14:00–15:00, so nothing touches. There is no block control (`issue-2.jpg`) | High | Fix |
| 3 | Usability / code quality: the decision panel in `App.tsx`. The time inputs show the browser's 12-hour AM/PM format, while the messages and room list use 24-hour time. `hasInput` and `showResult` hold the same value (AC6) | Request 12:00 PM–11:00 AM on Room 101 → expected: the feedback reads in the same format as the inputs and is understandable → observed: **Unavailable**, "The end time must be after the start time." That message is correct, but elsewhere the page mixes "12:00 PM" in the inputs with "11:00–13:00" in the list. `const showResult = hasInput;` is a duplicate variable (`issue-3.jpg`) | Low | Defer. Prompt 3 was spent on issue 4, a visible defect that a fix introduced. Bolt's daily limit ran out after prompt 4. The AM/PM format comes from the browser's locale, not from Bolt's code. |
| 4 | Usability: a regression caused by fix 2. The "Check a time slot" heading appears **twice**; the Block room change added a second `<h2>` and left the old one (AC6) | After prompt 2 (Bolt version 3), load the page → expected: one section heading, with the Block room button → observed: "CHECK A TIME SLOT" twice, one above the other (`issue-4.jpg`) | Medium | Fix (cleanup prompt 3) |
| 5 | Scope / code quality: `package.json` lists `@supabase/supabase-js`, a backend/database client that no file imports; it was already in v1. The checker flags it as "backend or database" (scope rule: no backend or database) | `python tests/check_prototype.py` on the version 4 export → expected: P3 PASS, nothing out of scope → observed: P3 FAIL, `prototype/package.json:14` "backend or database". The same line is in `original/package.json:14` (`issue-5.jpg`) | Medium | Fix (cleanup prompt 4) |

---

## 6. Task 4 — cleanup with focused prompts

One issue per prompt. Paste every prompt **as sent** (every `[bracketed field]` and `AC#` filled
in) and Bolt's answer, unedited.

**Functional fix prompt, as sent, and Bolt's answer:**

Prompt 2a, for issue 1 (AC1, T6). Bolt version 2.

```text
PROMPT (as sent):
In the current prototype, loading the page at 17:27, pressing −30m until the current time is as close to 09:00 as it gets, choosing Room 204 and requesting 09:00–09:30 produces a current time that stops at 08:57 (one step earlier 09:27) — it can never be set to 09:00 — and the decision "Available", but AC1 requires that the user can supply the current time (for example 09:00) and that 09:00–09:30 is Unavailable when the supplied current time is 09:00, because the start must be after the supplied current time. Make the smallest change that fixes this behavior. Preserve the other acceptance criteria. Explain which file/component you changed and why.

BOLT'S ANSWER:
Thoughts

The root cause: the "current time" was derived from the real clock and only adjustable in 30-minute steps, so it can never land exactly on 09:00. AC1 says the current time is supplied, so I'll make it a directly editable time field in the header.

3 actions taken

Fixed. I changed only src/App.tsx.

Why it was broken: the "current time" was taken from the device clock and could only be nudged in ±30-minute steps, so you could reach 08:57 or 09:27 but never exactly 09:00. That made a start time of 09:00 always count as "after now," which let 09:00–09:30 in Room 204 slip through as Available.

The fix: the current time is now a supplied value — the header control is a normal time input you can type any time into (e.g. 09:00). Setting it to 09:00 and requesting 09:00–09:30 in Room 204 now correctly shows Unavailable with the message that the start must be after the current time, while all other rules (interval bounds, 120-minute limit, blocked rooms, overlap with touching endpoints allowed, read-only data) behave exactly as before. The build passes.

Make current time editable in header
Version 2 at Dec 07 5:29 PM

[Suggestion chips Bolt showed under the answer: "Add manual booking form" · "Filter rooms by capacity" · "Show daily schedule view"]
```

Prompt 2b, for issue 2 (AC3, AC4; the base of T1–T5, T8, T9). Bolt version 3.

```text
PROMPT (as sent):
In the current prototype, setting the current time to 09:00, choosing Room 101 and requesting 11:00–12:00, then looking for a way to block that room produces "Available" — but checked against Room 101's bookings 09:00–10:30 and 14:00–15:00, because no sample room has a single booking 10:00–11:00, and there is no way to block or unblock the selected room (only Room 310 is hard-coded as blocked) — but AC4 (together with AC3) requires a room whose only booking is 10:00–11:00, so that 11:00–12:00 tests touching endpoints (Available) and 10:30–11:30 tests overlap (Unavailable), and a way to mark that same room as blocked so that 11:00–12:00 becomes Unavailable. Make the smallest change that fixes this behavior. Preserve the other acceptance criteria. Explain which file/component you changed and why.

BOLT'S ANSWER:
Thoughts

Two gaps: Room 204's only booking is 11:00–13:00 instead of 10:00–11:00 (so touching-endpoints can't be tested), and there's no way to toggle a room's blocked state. I'll fix the sample data and add a block/unblock control for the selected room.

Edited
src/lib/rooms.ts

Now I'll add the block/unblock control in the checker panel.

3 actions taken

Fixed with two small changes:

src/lib/rooms.ts — Room 204's booking is now 10:00–11:00 (was 11:00–13:00). With that room selected and current time 09:00, requesting 11:00–12:00 touches the booking's end and correctly shows Available, while 10:30–11:30 overlaps it and shows Unavailable naming the conflict.
src/App.tsx — the checker panel now has a "Block room / Unblock room" toggle button for whichever room is selected. Blocking Room 204 makes the 11:00–12:00 request switch to Unavailable ("blocked and cannot be booked"), and unblocking restores the overlap-based decision. The toggle only changes the blocked flag — bookings and the read-only check are untouched.

The build passes, and all other acceptance criteria behave as before.

Add room block control and fix sample data
Version 3 at Dec 07 5:32 PM

[Suggestion chips Bolt showed under the answer: "Add export report button" · "Add room filter by capacity"]
```

**Cleanup prompt, as sent, and Bolt's answer:**

Prompt 3a, for issue 4 (the duplicate heading). Bolt version 4.

```text
PROMPT (as sent):
Review only the "Check a time slot" section header in src/App.tsx (the section heading and the Block room / Unblock room button above the time inputs) for unnecessary duplication, confusing naming, or UI feedback problems. Suggest one small cleanup. Do not add features or redesign the whole application. Implement it only if it preserves AC1–AC6.

BOLT'S ANSWER:
Thoughts

Let me look at the current section header markup.

Read
src/App.tsx

Found the problem: there are two identical <h2> headings stacked — the earlier "Block room" edit added a new header row but left the original "Check a time slot" heading in place. That's visible duplication (two identical section titles) and screen readers would announce the same heading twice. The smallest cleanup is to delete the stray first <h2>, keeping the one that carries the button.

2 actions taken

The cleanup: the "Check a time slot" section header in src/App.tsx had two identical stacked headings — an original one and a second copy created when the Block room / Unblock room button was added. I removed the duplicate, so the section now has a single heading that also carries the block toggle. This is purely a markup fix: nothing visible changed except the "Check a time slot" title now appears once, no logic was touched, and all acceptance criteria still hold (build passes).

Remove duplicate heading in App.tsx
Version 4 at Dec 07 5:35 PM

[Suggestion chips Bolt showed under the answer: "Add building filters" · "Include floor plans" · "Add favorite rooms" · "Export daily schedule"]
```

Prompt 3b, for issue 5 (the unused Supabase dependency). Bolt version 5, the final.

```text
PROMPT (as sent):
Review only the dependencies in package.json for unnecessary duplication, confusing naming, or UI feedback problems. Suggest one small cleanup. Do not add features or redesign the whole application. Implement it only if it preserves AC1–AC6.

BOLT'S ANSWER:
3 actions taken

The cleanup: @supabase/supabase-js was listed as a dependency but never imported anywhere in the app — a leftover from the starter template. Since the room checker is intentionally pure frontend with in-memory sample data (and the requirements rule out backend services), I removed the unused package. No code changed, all acceptance criteria still hold, and the build passes.

The remaining dependencies are all genuinely used: React for the UI, lucide-react for icons, and the rest are build/type tooling.

Remove unused Supabase dependency
Version 5 at Dec 07 5:38 PM

[Bolt then showed: "You're out of tokens. Switch to Pro for more usage" and an upgrade dialog — the free daily limit was reached; no further prompts were possible.]
```

Between prompts I used Bolt's **Publish → Update** button. Bolt adds a "Publish this application." line to the chat for it; that is not a prompt and changes no code.

**Every change or suggestion Bolt made, judged.** Accepting is a decision; so is rejecting. Cite
the AC (or the scope) that justifies it.

| # | What Bolt changed or suggested | accept / reject | Reason — cite the AC or the scope | Retest: which cases, result |
| --- | --- | --- | --- | --- |
| 1 | v2, `src/App.tsx`: the clock-based "now" with ±30m buttons becomes a typed `<input type="time" id="now">` in the header (`nowInput` → `toMinutes`) | accept | AC1 says "after the **supplied** current time", so the user must be able to type it. Smallest change, one file, `bookingCheck.ts` untouched | T6 repro (Room 204, 09:00–09:30, now 09:00) → **Unavailable**, "The start time must be after the current time of 09:00." Regression: T3 on Room 310 and T7 → still Unavailable |
| 2 | v3, `src/lib/rooms.ts`: Room 204's booking moved from 11:00–13:00 to **10:00–11:00** | accept | Gives the base that AC4's cases need (T1 touching, T2 overlap). Fictional sample data only, so it stays in scope | T1 Available, T2 Unavailable ("overlaps … 10:00 to 11:00"), T4 Available, T5 Unavailable, T6 Unavailable, T7 Unavailable, T8 Available twice |
| 3 | v3, `src/App.tsx`: a "Block room / Unblock room" toggle that flips the selected room's `blocked` flag in `useState` | accept | AC3 needs the **selected** room to be blockable (T3). It changes only the room's blocked flag in memory; bookings are never written, so AC5 holds; nothing is stored | T3: Room 204 blocked, 11:00–12:00 → **Unavailable**, "Room 204 is currently blocked…"; unblocked → Available again |
| 4 | v3 side effect: the toggle was added in a **second** `<h2>`, so "Check a time slot" showed twice | reject (as a defect; logged as issue 4) | AC6, understandable UI: a duplicated heading is confusing. It was not asked for | Fixed by prompt 3a, see row 5 |
| 5 | v4, `src/App.tsx`: the stray first `<h2>` removed | accept | Removes the issue-4 duplication without changing behaviour (AC1–AC6 preserved, markup only) | Page shows one heading. All nine cases rerun on v5 (same App.tsx): 9/9 as expected |
| 6 | v5, `package.json` and `package-lock.json`: `@supabase/supabase-js` removed | accept | Scope: no backend, database or external API. Nothing imported it, so no behaviour changes | Checker P3 → PASS; T1–T9 rerun on the republished v5: 9/9 as expected (`final-T1` … `final-T9`) |
| 7 | Suggestion chips after prompt 2a: "Add manual booking form", "Filter rooms by capacity", "Show daily schedule view" | reject | Scope: one page that **checks** availability and "does not save or confirm a booking". A booking form would also change the booking data (AC5). The filter and schedule view are unrequested features | not applied, nothing to retest |
| 8 | Suggestion chips after prompt 2b: "Add export report button", "Add room filter by capacity" | reject | Scope: unrequested features; an export is not part of checking availability | not applied |
| 9 | Suggestion chips after prompt 3a: "Add building filters", "Include floor plans", "Add favorite rooms", "Export daily schedule" | reject | Scope: unrequested features. "Favorite rooms" would also need storage, which the scope forbids | not applied |

---

## 7. Change log — v1 to final

Two to four concrete changes, each one retested.

| # | Issue | Decision | Change (file or component) | Result after retest |
| --- | --- | --- | --- | --- |
| 1 | Issue 1: the current time could not be supplied (AC1, T6) | Fix (prompt 2a) | `src/App.tsx`: typed current-time input in place of −30m/+30m | T6 → Unavailable; full nine cases on v3/v5 → as expected |
| 2 | Issue 2: no base room 10:00–11:00 and no way to block it (AC3, AC4) | Fix (prompt 2b) | `src/lib/rooms.ts` (Room 204 booking 10:00–11:00) + `src/App.tsx` (Block/Unblock toggle) | T1 Available, T2 Unavailable, T3 Unavailable, T8 Available twice |
| 3 | Issue 4: duplicate "Check a time slot" heading caused by change 2 (AC6) | Fix (prompt 3a) | `src/App.tsx`: removed the stray `<h2>` | One heading; nine cases unchanged |
| 4 | Issue 5: unused `@supabase/supabase-js` dependency (scope) | Fix (prompt 3b) | `package.json`, `package-lock.json` | Checker P3 PASS; nine cases on republished v5: 9/9 |

**Hand edit to the export (not to code):** Bolt's v5 download contained a `dist/` folder, which Publish had built. It holds minified bundles, and the checker reads them as code: React's internal `password` input-type map and Vite's preload `fetch(`. `dist/` is build output, not source, so I left it out of `prototype/`. Every other file is exactly as downloaded.

---

## 8. One generated component, in my own words

Pick one file or component Bolt generated that matters for AC1–AC5 — the one that decides
availability is the best choice. Name its path in backticks, then explain in your own words, without
the assistant, what it does and how it decides. 60 words or more.

**File:** `src/lib/bookingCheck.ts`

<!-- Write your explanation below this line -->

This file holds one function, `checkBooking`. It gets the requested start and end in minutes, the current time `now` in minutes, and the selected room. It returns a decision object: `available`, a message, and a list of conflicts. It never changes the room or its bookings; it only reads them. That is why checking the same slot twice gives the same answer (AC5, T8). The rules run in a fixed order, and the first failing rule decides the message. An empty field gives "Enter both a start time and an end time". A start below 0 or an end above 1440 is rejected. Then `start >= end` is rejected (T7). Then `start <= now` is rejected, so a start equal to the current time fails (T6). Then a length over 120 minutes is rejected, while exactly 120 passes (T4/T5). Then a blocked room is rejected (T3). Last, it filters the room's bookings with `overlaps()` from `rooms.ts`, which is `aStart < bEnd && aEnd > bStart`. Touching ends like 11:00 against 10:00–11:00 do not count (T1), but 10:30–11:30 does (T2). Each conflicting booking is named in the message. If nothing failed, it says Available. Because of the order, a reversed request in a blocked room reports the reversed times, not the block.

---

## 9. What still fails, and what the criteria do not say

### 9.1 Checks I am keeping as FAIL or ERROR

The same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last checker run is 27 PASS · 0 FAIL · 0 ERROR. One thing a reader should know: P3 passes only because I left Bolt's generated `dist/` build folder out of `prototype/` (see the hand-edit note under §7). With `dist/` included, P3 fails on minified React/Vite code, not on our source. |

### 9.2 The end of the day

AC1 allows `end ≤ 1440` — a booking may end at 24:00. Can a user of your final page ask for
23:00–24:00? How — and if not, why is that acceptable or not? (This is the value you declare in
`submission.yml` under `assumptions.end_of_day`.)

- **No, 24:00 cannot be entered: `not-expressible`.** The final page uses `<input type="time">`, which stops at 11:59 PM (23:59). Bolt's `toMinutes()` in `src/lib/rooms.ts` also returns `null` for any hour above 23. So the latest slot a user can ask for ends at 23:59, e.g. 22:00–23:59, and 23:00–24:00 cannot be requested. `checkBooking` itself would accept `end = 1440` (it rejects only `end > 1440`); the limit is in the input and its conversion, not in the rules.
- Is that acceptable? For this prototype, yes, as a declared limitation. It never gives a wrong decision; it just cannot express one valid request, and it loses one minute at the end of the day. A real page should add an explicit "until end of day (24:00)" option that maps to 1440. I would have sent that as a fix prompt for AC1, but Bolt's free daily token limit ran out right after prompt 3b (see §6).

### 9.3 Which "now"?

AC1 says "after the supplied current time". What did **v1** use as the current time, and what did
that mean for testing case T6?

- v1 did not use a supplied time at all. `App.tsx` set `now` once from the computer's clock (`new Date()`, hours × 60 + minutes) when the page loaded, and the only control was −30m / +30m. I loaded it at 17:27, so the reachable values were 17:27 ± k·30 min: 09:27 and 08:57, never 09:00.
- For T6, the start had to equal the current time, so T6 could not be set up: **Not testable**. Worse, the nearest try (now = 08:57, request 09:00–09:30) gave **Available**. The answer depended on the minute the page happened to be opened. Run at 09:00 sharp, the same page would say Unavailable, so a test result would not be repeatable. Fix 1 made "now" a typed input (still defaulting to the clock on load). After that, T6 reliably gives Unavailable: "The start time must be after the current time of 09:00."

---

## 10. Conclusion (120–180 words)

<!-- Answer all three, in your own words, without the assistant:
     (a) Which of your two predictions in section 2 was right, and what did v1 actually get wrong?
     (b) Which AI suggestion did you reject, or would have been wrong to accept, and why?
     (c) What is the difference between "the prototype looks finished" and "the prototype meets
         AC1-AC6" - shown with one case from section 4?
     Worthless: "Bolt made some mistakes and I fixed them."
     Worth everything: "T8 failed on v1: the Check button also added the booking to the list, so
     checking 11:00-12:00 a second time said Unavailable. AC5 says the check must not change the
     booking data." -->

<!-- Write your conclusion below this line -->

My first prediction was right, and in a worse way than I expected. v1 took "now" from the computer clock and moved it only in 30-minute steps, so T6 was Not testable. It also had no room with the 10:00–11:00 booking and no way to block a room, so only T3 and T7 could run: v1 matched 2 of 9. My second prediction was wrong. `overlaps()` already used strict `<`, so touching was correct; it just could not be shown.

I rejected every suggestion chip Bolt offered, such as "Add manual booking form" and "Add favorite rooms". The booking form would turn a checker into a booking tool and change the booking data, against AC5 and the scope. Bolt's own fix 2 also added a duplicate heading, which I had to clean up.

v1 looked finished: a neat page, green and red panels, clear messages. But T6 at now = 08:57 said "Available" for 09:00–09:30. It looked right, yet it was unverifiable against AC1 until the current time could be supplied.
