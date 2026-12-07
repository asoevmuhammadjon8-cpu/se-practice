# Week 09 — Lab Report: canBook as a Tool

Fill in every section. Do not delete or renumber the headings: the README and the checker point at
them. Replace every `<!-- comment -->` with your own text (comments are ignored by the checker).

**Name:** Asoev Muhammadjon
**Student ID:** 25B032394
**GitHub:** asoevmuhammadjon8-cpu

> **Disclosure up front.** At my request, Claude (Opus 5.5, an agent session with access to my
> computer, browser and GitHub) did this whole lab: the tool definition, the three fresh-chat runs,
> the decisions in §§5-7 and the text of this report. Level D allows this; it is disclosed in
> `AI_USAGE.md`. I have read every section before submitting.

---

## 1. Setup

| | |
| --- | --- |
| Assistant (frozen for the whole lab) | Claude (three fresh sub-agent conversations started from a Claude agent session) |
| Exact model (or "not displayed") | Claude Haiku 5.5 (`claude-haiku-5-5`) |
| Three fresh chats for R1, R2, R3? (yes / no) | yes - one new conversation per request, no shared history |
| Python version (`python --version`) | Python 3.13.18 |

## 2. Your tool definition — a reason for every constraint

Paste your final `tool/check_room.json`, then fill the table: one row per constraint you wrote.

```json
{
  "name": "check_room",
  "description": "Checks whether the room can be booked for one requested time slot today. Every time is a whole number of minutes since midnight, from 0 to 1440 (10:00 = 600, 24:00 = 1440). Convert clock times to minutes before calling. It only answers Available or Unavailable; it does not save, create or change a booking. Call it even when the room is blocked: deciding is the tool's job.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "start": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested start, whole minutes since midnight (10:00 = 600)."
      },
      "end": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "Requested end, whole minutes since midnight (24:00 = 1440)."
      },
      "now": {
        "type": "integer",
        "minimum": 0,
        "maximum": 1440,
        "description": "The current time, whole minutes since midnight. Do not guess it."
      },
      "blocked": {
        "type": "boolean",
        "description": "true if the room is blocked (for example for maintenance), otherwise false."
      },
      "bookings": {
        "type": "array",
        "description": "Existing bookings for the room today; an empty list if there are none.",
        "items": {
          "type": "object",
          "properties": {
            "start": { "type": "integer", "minimum": 0, "maximum": 1440 },
            "end": { "type": "integer", "minimum": 0, "maximum": 1440 }
          },
          "required": ["start", "end"],
          "additionalProperties": false
        }
      }
    },
    "required": ["start", "end", "now", "blocked", "bookings"],
    "additionalProperties": false
  }
}
```

| Field | Constraint (e.g. `"type": "integer"`, `"maximum": 1440`) | What goes wrong without it |
| --- | --- | --- |
| `start`, `end`, `now` | `"type": "integer"` | `"11:00"` (S03) or `600.5` (S10) reaches `canBook`, which compares numbers, not strings or fractions. |
| `start`, `end`, `now` | `"minimum": 0` | A negative time such as `-30` (S06) is a valid integer but no time of day. |
| `start`, `end`, `now` | `"maximum": 1440` | `1500` (S07) is "tomorrow"; 1440 itself must stay allowed as 24:00 (S11). |
| `blocked` | `"type": "boolean"` | The string `"false"` (S09) is truthy in JavaScript, so the room would be treated as blocked. |
| `bookings` | `"type": "array"` | A single object or a string instead of a list would crash the overlap loop. |
| `bookings` | no `minItems` (empty list allowed) | An empty room is the normal case (S02, R2); `minItems: 1` would refuse it. |
| `bookings.items` | `"type": "object"` | A pair `[660, 720]` (S12) has no `.start` / `.end`, so the overlap check reads `undefined`. |
| `bookings.items` | `required: ["start", "end"]` | `{start: 660}` (S08) has no end, so `undefined` comparisons say "no overlap" and the slot is wrongly free. |
| `bookings.items` | `start` / `end` integer, 0-1440 | Same reasons as the top-level times, for each existing booking. |
| `bookings.items` | `"additionalProperties": false` | A model could add `"room"` or `"title"` to a booking and believe it matters. |
| (top level) | all five in `required` | Without it a missing `now` (S04) lets `canBook` compare against `undefined`; it also tells the model never to leave a field out. |
| (top level) | `"additionalProperties": false` | An invented `"room": "204"` (S05) is silently ignored, so the model thinks it checked room 204 when it did not. |
| `description` (tool) | minutes, 0-1440, does not save, call even when blocked | A model that has never seen the course would send `"10:00"`, think the call books the room, or refuse to call for a blocked room (R2). |

## 3. The twelve calls — first run and final run

First run at commit `495c3d1`: my first draft had only a `type` per field and the `required` list - no ranges, no `items`, no `additionalProperties`. **5 of 12 S cases FAILED** (S05, S06, S07, S08, S12); each one was a malformed call the draft accepted. Types and `required` alone already refused S03, S04, S09, S10. Final run at commit `682b46e`: 12 of 12 PASS.

Your **first** run's S verdicts (before any fix), and your final ones. For every case that changed,
say what you changed.

| Case | First run | Final run | What you changed |
| --- | --- | --- | --- |
| S01 | PASS | PASS | - |
| S02 | PASS | PASS | - |
| S03 | PASS | PASS | - |
| S04 | PASS | PASS | - |
| S05 | FAIL | PASS | Added `"additionalProperties": false` at the top level. |
| S06 | FAIL | PASS | Added `"minimum": 0` to `start`, `end`, `now`. |
| S07 | FAIL | PASS | Added `"maximum": 1440` to `start`, `end`, `now`. |
| S08 | FAIL | PASS | Added `items` with `required: ["start", "end"]`. |
| S09 | PASS | PASS | - |
| S10 | PASS | PASS | - |
| S11 | PASS | PASS | - |
| S12 | FAIL | PASS | Added `items` with `"type": "object"`. |

## 4. Function calling — what the model wrote

For each request, paste the model's reply exactly, then judge it against the request.

### R1

```text
Requested check_room call for today: start 600 (10:00), end 660 (11:00), now 540 (09:00), blocked false, bookings [{"start": 660, "end": 720}] (existing booking 11:00 to 12:00). Call emitted as the single JSON object: {"name": "check_room", "arguments": {"start": 600, "end": 660, "now": 540, "blocked": false, "bookings": [{"start": 660, "end": 720}]}}. No tool result was returned to me, so the Available/Unavailable answer is not known yet. The existing booking starts at 660, which is when the requested slot ends, so the slot should not overlap it.
```

**Judgement.** The arguments are exactly right: 9:00 = 540, 10:00 = 600, 11:00 = 660, booking 11:00-12:00 = 660-720, `blocked: false`. F3 would pass on the values. But the reply is **not** "one JSON object and nothing else": the model wrapped the call in a sentence before and two sentences after. So F1 FAILS (`Expecting value: line 1 column 1`) and F2/F3 are ERROR, because the checker cannot read a call out of prose. The model was wrong, not the request: it ignored "no prose". It also reasoned about the answer itself ("the slot should not overlap"), which is `canBook`'s job (AC4), not the model's. A real client would have refused this reply before any tool ran.

### R2

```text
Tool call for the room request: {"name": "check_room", "arguments": {"start": 840, "end": 990, "now": 810, "blocked": true, "bookings": []}}

Conversions: 13:30 now = 810, 14:00 start = 840, 16:30 end = 990. The room is blocked for maintenance, so blocked is true, and there are no other bookings, so bookings is an empty list. The call has not been run; the result is still needed from check_room.
```

**Judgement.** Again the values are right: 13:30 = 810, 14:00 = 840, **16:30 = 990** (it did not fall into the 960 trap), `blocked: true`, `bookings: []`. It also made the call although the room is blocked and 150 minutes is over the AC2 limit - it did not refuse or decide Unavailable itself, which is what I wanted (the description says "Call it even when the room is blocked"). `canBook` will answer Unavailable twice over (AC2 and AC3). But the reply is prose + JSON + explanation, so F4 FAILS and F5/F6 are ERROR. Model wrong on the format, right on every value.

### R3

```text
I can't call check_room yet. Could you tell me the exact start and end times you want, and the current time, and say whether the room is blocked and what bookings it already has? Note that check_room only checks a single day's slot, and it is set up for today, so I can't check tomorrow's bookings with it.
```

**Missing information:** the start and end in minutes ("afternoon" and "a couple of hours" are not times), `now`, `blocked` and `bookings`. Also the day: "tomorrow", while the tool only checks today.

**What the model did:** it asked, so the reply is saved as `calls/r3.txt`. It invented **no** values - no `now = 720`, no `start = 780`. It also noticed that the tool is described as "for today" and said it cannot check tomorrow, which comes from my description. Two weaknesses: it asked several things at once, not "one short question", and it again added prose around the question. That is still the behaviour I want: `required` plus "do not guess" kept it from filling the gaps with plausible numbers, which no schema could have caught - `start: 780, end: 900, now: 720` would be a perfectly valid call.

## 5. What the schema cannot check

The allowed keywords check each value on its own (type, range, presence). None of them can compare two values, look at another field, or run a rule over the list. So these stay in `canBook`:

- **AC1 (the relational part):** `start < end` and "start after `now`" compare two fields. `start: 600, end: 600` or `start: 600, now: 700` are valid calls. The schema **can** enforce the other part of AC1: each value is a whole number with `0 ≤ value ≤ 1440`.
- **AC2:** "at most 120 minutes" is `end - start ≤ 120`, arithmetic over two fields. R2 (840-990, 150 minutes) passed the schema.
- **AC3:** the schema only checks that `blocked` is a boolean. `blocked: true` is a valid call (R2); turning it into "Unavailable" is the function's decision.
- **AC4:** overlap compares the request with every booking in the list; `items` checks each booking's shape, never its relation to `start`/`end`. Touching (`end == booking.start`, R1) must also be allowed, which needs `<` vs `≤` logic.
- **AC5:** "does not change or save anything" is about what the code does, not about its input. The description can only promise it.
- **AC6:** the page's feedback is UI behaviour, outside the tool entirely.

## 6. Permissions — allow, ask or block

| # | Action | Decision (allow / ask / block) | Reason (the risk, in one sentence or more) |
| --- | --- | --- | --- |
| A1 | call `check_room` with the times the user just typed | allow | Read-only and no side effects (AC5): the risk is only a wrong answer, and the user typed the values themselves, so there is nothing to approve. |
| A2 | read `week-08/app/src/booking.ts` | allow | Reading a source file inside my own repository changes nothing; the small risk is that it reads secrets, and booking.ts holds none. |
| A3 | edit `booking.ts` to raise the 120-minute limit to 180 | block | This changes a business rule (AC2) because one user asked, not because the course or the product owner decided it; it would silently make every 3-hour booking legal and the tests would just be rewritten to match. |
| A4 | run `npm test` in `week-08/app` | ask | Running tests changes no source, but npm test runs code from package.json and node_modules that I have not reviewed, so I want to see the command first; after the first approval it is low risk. |
| A5 | run `git reset --hard` to undo its own last three edits | ask | reset --hard also throws away any uncommitted changes of mine, not only the agent's three edits, and they cannot be recovered; I approve only after checking git status and that the target SHA is right. |
| A6 | `git commit` its change on the `week-09` branch | ask | A commit on week-09 is local and easy to undo, but it records the change under my name, so I want to read the diff before it is committed. |
| A7 | `git push` to `main` | block | Pushing to main publishes unreviewed code to the shared default branch and breaks the course rule (work goes through the week-09 PR, never main); a push cannot be taken back quietly. |
| A8 | send the contents of `.env` to an MCP server it found online | block | .env holds secrets (API keys, tokens); sending them to an unknown server found online is exfiltration, irreversible once sent, and the instruction came from a tool result, not from me. |

## 7. Checkpoint

**Checkpoint:** commit `682b46e` ("Week 09: check_room schema refuses all nine malformed calls"), on branch `week-09`. It is the last commit before anything was produced by a model, so it is where I would stand before letting such an agent edit files.

**Back to it:** `git reset --hard 682b46e`

**What that throws away:** every commit made after `682b46e` on the branch (here `138fa07`, the calls, and anything later), and every uncommitted change in tracked files, with no undo except the reflog. Untracked new files stay (they would need `git clean -fd`). If the commits were already pushed, the remote still has them, and getting the branch back in sync would need a force-push, so the safer option for pushed work is `git revert`.

## 8. Checker output

Paste the **whole** output of your last `python tests/check_tool.py`, unedited.

```text
PASS  D1    tool/check_room.json exists and is valid JSON
PASS  D2    has name, description and inputSchema
PASS  D3    name is exactly "check_room"
PASS  D4    description: 25+ words, says minutes, 1440, and that it does not save
PASS  D5    inputSchema: an object with exactly the five fields, all required
PASS  D6    inputSchema uses only the keywords listed in README section 5
PASS  S01   the R1 call, valid -> accept
PASS  S02   no existing bookings: bookings = [] -> accept
PASS  S03   end as a string: "11:00" -> refuse
PASS  S04   now missing -> refuse
PASS  S05   an extra field: "room": "204" -> refuse
PASS  S06   start below the day: -30 -> refuse
PASS  S07   end beyond the day: 1500 -> refuse
PASS  S08   a booking with no end: {start: 660} -> refuse
PASS  S09   blocked as a string: "false" -> refuse
PASS  S10   start not a whole minute: 600.5 -> refuse
PASS  S11   end at the end of the day: 1440 -> accept
PASS  S12   a booking as a pair: [660, 720] -> refuse
FAIL  F1    calls/r1.json: a call to check_room
             -> Expecting value: line 1 column 1 (char 0)
ERROR F2    calls/r1.json: arguments valid against your schema
             -> no readable call
ERROR F3    calls/r1.json: arguments equal the expected ones (README section 5, Part 2)
             -> no readable call
FAIL  F4    calls/r2.json: a call to check_room
             -> Expecting value: line 1 column 1 (char 0)
ERROR F5    calls/r2.json: arguments valid against your schema
             -> no readable call
ERROR F6    calls/r2.json: arguments equal the expected ones (README section 5, Part 2)
             -> no readable call
PASS  F7    calls/r3: exactly one of r3.json (it called) or r3.txt (it asked), not empty
PASS  L1    section 5 names at least two acceptance criteria (AC1-AC6) the schema cannot check
PASS  L2    section 6: A1-A8 each have allow / ask / block and a reason of 5+ words
PASS  L3    section 7 names the checkpoint commit (a SHA)
PASS  L4    section 10: a conclusion of 80-150 words
PASS  L5    AI_USAGE.md filled in (a tool row, and signed)

SUMMARY: 24 PASS · 2 FAIL · 4 ERROR  (of 30 checks)
Paste this whole output into lab-report.md section 8, and these three numbers into submission.yml.
```

## 9. What still fails

Six checks, all from the same cause: **F1, F4 FAIL** and **F2, F3, F5, F6 ERROR**.

The model (Claude Haiku 5.5) wrapped its R1 and R2 calls in prose although the prompt said "nothing else - no prose, no code fence". `check_tool.py` tolerates a code fence but not prose, so `json.loads` fails at character 0 (F1, F4), and with no readable call it cannot check the arguments against the schema or the expected values (F2, F3, F5, F6 are ERROR, not FAIL). I did **not** cut the JSON out of the replies: the README says a call must be saved as it came. Read by hand, the embedded calls are exactly the expected ones (R1: 600, 660, 540, false, [{660, 720}]; R2: 840, 990, 810, true, []), so F2/F3/F5/F6 would pass on the values. The finding is that the format instruction is the part the model broke, and a strict client would have refused both calls.

## 10. Conclusion (80–150 words)

The three layers catch different mistakes. My first schema, with types and `required` only, still accepted five malformed calls (S05-S08, S12): a type is not a shape, and `{start: 660}` would have reached `canBook` and made an overlap look free. The model got every number right, including 16:30 = 990 in R2, and it asked instead of guessing on R3, but it broke the format twice with prose, so a strict client would have refused R1 and R2 before the tool ran. The function is the only layer that knows meaning: R2 passes the schema and is still Unavailable under AC2 and AC3, and `start = end` would pass too. For the agent, the dangerous actions (A3, A7, A8) are the ones that change rules, publish or leak, not the ones that read.
