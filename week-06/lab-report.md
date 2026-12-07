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
| T1 | Touching | 11:00–12:00 | Available | AC4 | Not testable | Available / Unavailable / Not testable | final-T1.png |
| T2 | Overlap | 10:30–11:30 | Unavailable | AC4 | Not testable | Available / Unavailable / Not testable | final-T2.png |
| T3 | Blocked | 11:00–12:00, room blocked | Unavailable | AC3 | Unavailable | Available / Unavailable / Not testable | final-T3.png |
| T4 | Exactly 2 hours | 12:00–14:00 | Available | AC2 | Not testable | Available / Unavailable / Not testable | final-T4.png |
| T5 | Over 2 hours | 12:00–14:01 | Unavailable | AC2 | Not testable | Available / Unavailable / Not testable | final-T5.png |
| T6 | Starts now | 09:00–09:30 (current time 09:00) | Unavailable | AC1 | Not testable | Available / Unavailable / Not testable | final-T6.png |
| T7 | Reversed times | 12:00–11:00, and the page says why | Unavailable | AC1, AC6 | Unavailable | Available / Unavailable / Not testable | final-T7.png |
| T8 | Same check twice | T1, then T1 again without reloading | Available | AC5 | Not testable | Available / Unavailable / Not testable | final-T8.png |
| T9 | Narrow screen | T1 at about 375 px wide | Available | AC6 | Not testable | Available / Unavailable / Not testable | final-T9.png |

**How v1 was run.** Bolt's preview frame did not take clicks in my browser, so v1 was published from Bolt unchanged (`https://smart-campus-room-av-j3gd.bolt.host`) and tested there on 2026-12-07 at about 17:27. The current time was moved with −30m to **08:57**, the nearest value to 09:00 that v1 allows. **Not testable** = the base cannot be set up in v1: no room has the single booking 10:00–11:00, and the current time cannot be 09:00. T3 was run on Room 310, the only blocked room, which has no bookings: 11:00–12:00 → Unavailable, "Room 310 is currently blocked and cannot be booked." T7 was run on Room 101: 12:00–11:00 → Unavailable, "The end time must be after the start time." Both rejections do not depend on the missing base data, so I counted them. An attempt at T1 on Room 101 gave Available, but against the wrong bookings (`issue-2.jpg`). An attempt at T6 on Room 204 with now = 08:57 gave Available (`issue-1.jpg`).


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
| 3 | Usability / code quality: the decision panel in `App.tsx`. The time inputs show the browser's 12-hour AM/PM format, while the messages and room list use 24-hour time. `hasInput` and `showResult` hold the same value (AC6) | Request 12:00 PM–11:00 AM on Room 101 → expected: the feedback reads in the same format as the inputs and is understandable → observed: **Unavailable**, "The end time must be after the start time." That message is correct, but elsewhere the page mixes "12:00 PM" in the inputs with "11:00–13:00" in the list. `const showResult = hasInput;` is a duplicate variable (`issue-3.jpg`) | Low | Fix (cleanup prompt) |

---

## 6. Task 4 — cleanup with focused prompts

One issue per prompt. Paste every prompt **as sent** (every `[bracketed field]` and `AC#` filled
in) and Bolt's answer, unedited.

**Functional fix prompt, as sent, and Bolt's answer:**

```text
(paste here)
```

**Cleanup prompt, as sent, and Bolt's answer:**

```text
(paste here)
```

Add further blocks for further prompts.

**Every change or suggestion Bolt made, judged.** Accepting is a decision; so is rejecting. Cite
the AC (or the scope) that justifies it.

| # | What Bolt changed or suggested | accept / reject | Reason — cite the AC or the scope | Retest: which cases, result |
| --- | --- | --- | --- | --- |
| 1 | | accept / reject | | |
| 2 | | accept / reject | | |

---

## 7. Change log — v1 to final

Two to four concrete changes, each one retested.

| # | Issue | Decision | Change (file or component) | Result after retest |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |

---

## 8. One generated component, in my own words

Pick one file or component Bolt generated that matters for AC1–AC5 — the one that decides
availability is the best choice. Name its path in backticks, then explain in your own words, without
the assistant, what it does and how it decides. 60 words or more.

**File:** `(write here, e.g. src/App.tsx)`

<!-- Write your explanation below this line -->

---

## 9. What still fails, and what the criteria do not say

### 9.1 Checks I am keeping as FAIL or ERROR

The same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

### 9.2 The end of the day

AC1 allows `end ≤ 1440` — a booking may end at 24:00. Can a user of your final page ask for
23:00–24:00? How — and if not, why is that acceptable or not? (This is the value you declare in
`submission.yml` under `assumptions.end_of_day`.)

-

### 9.3 Which "now"?

AC1 says "after the supplied current time". What did **v1** use as the current time, and what did
that mean for testing case T6?

-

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
