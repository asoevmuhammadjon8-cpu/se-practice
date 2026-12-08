# Week 01 — Rocket prompt log

**Tool:** Rocket (rocket.new), web version, free tier
**Outcome:** I could not get past Rocket's sign-in, so no project was ever created.
Everything below records what I tried and what happened.

---

## 1. Prompt I planned to paste (exactly as given in the README)

```
Build a small program that processes a list of student marks and prints:
average, highest, lowest, and pass rate.
```

**Status:** never submitted. The prompt box is only available after sign-in.

## 2. Sign-in attempts

| # | When (local, UTC+5) | Browser | Method | Result | Screenshot |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 Dec, ~22:20 | Claude desktop built-in browser | — | Sign-in dialog opened, not signed in | — |
| 2 | 7 Dec, ~22:59 | Chrome | Continue with Google | Pop-up opened as blank `about:blank`, then "Something went wrong." | `screenshots/01-signin-error-google-chrome.png`, `screenshots/02-google-popup-blank.png` |
| 3 | 8 Dec, ~21:23 | Chrome | Email + Terms box ticked + Continue | "Something went wrong." | `screenshots/03-signin-error-email-chrome.png` |
| 4 | 8 Dec, ~21:25 | Chrome | Email, retry | "Something went wrong." | `screenshots/04-signin-error-email-retry.png` |
| 5 | 8 Dec, ~22:55 | Claude desktop built-in browser (clean profile, no extensions) | Email + Terms + Continue, twice | "Something went wrong." | (same error as 03/04) |

**What I found while debugging attempt 5:** the browser's network log shows no
sign-in or OTP request leaving the page after clicking Continue. The only requests are
page assets and analytics, plus one `GET /api/auth/session-status → 200`. The console showed no
errors. The failure happens client-side, before Rocket's server is ever asked to send the
one-time code. Because it also fails in a clean browser with no extensions, this is
probably not caused by my ad blocker or cookies. It is more likely a bot or region check
for my network in Almaty (Kazakhstan). I can't confirm that, because Rocket shows no
reason.

## 3. Questions Rocket asked me

None. Rocket never reached the prompt-scoring step.

## 4. Rocket's rewritten / enhanced prompt

Not produced, for the same reason.

## 5. What the tool added that I never asked for

Cannot be observed. No app was generated.

## 6. Test results on the Rocket app

| Case | Input | Rocket output | Matches spec? |
| --- | --- | --- | --- |
| A | `85, 23, 45, 90, 92` | not run (no app) | — |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | not run (no app) | — |
| C | `10, 20, 30` | not run (no app) | — |
| D | `abc, , xyz` | not run (no app) | — |

## 7. Follow-up fix prompt

Not possible without an app.

## 8. Code download

None. There is no generated code and no preview link.

## 9. Next step

I will ask in the course Teams channel whether another AI app builder may be used for Week 01.
If allowed, I will redo Part 2 with it and update this file in the same PR.
