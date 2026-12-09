# SIS #05 — Report

**Name:** Asoev Muhammadjon
**Group:** Monday 16:00-19:00
**Date:** 2026-12-09

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

> **How this report was made (disclosure).** Claude (claude-opus-5-5), as an agent with a shell and
> my GitHub, did the work on my instruction: it ran every command, made the commits and drafted
> this report. Every output below is pasted from a real run; the raw files are in `evidence/`. The
> judgement parts (weaknesses, labels, L × I scores, the pattern decision, the readiness answers,
> the safeguards and the release decision) are **Claude's drafts, marked "draft" below**, that I
> review and correct before the defence. The reflection (§10) was also written by Claude at my request, with my instructor's permission. See `AI_USAGE.md`.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | ClassSpot: books 1-4 spots in one 12-place gym class ("Boxing Basics, Saturday 10:00") and rejects invalid, duplicate or over-capacity requests |
| Language and stack | JavaScript (ES modules, no framework, no dependencies), one HTML page; Node.js for the tests, Python 3 `http.server` to serve the page |
| Where it comes from (my own / Smart Campus / other: say what) | my own: the code-based version from my SIS 06 (`sis-06/code/` on branch `sis-06`), not Smart Campus |
| Baseline commit — the project brought in unchanged (§3 of the README) | 0e1f5b5 |
| Assistant (tool) | Claude (claude.ai agent session with a shell and my GitHub); a read-only Claude "Explore" sub-agent for the Task 4 review |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | the Claude agent's Linux cloud workspace: Node v22.23.5 (also Node v18.20.8 and v20.20.2 from npm for the version checks), Python 3.13 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `index.html` (the page, loads `src/app.js` as a module); `src/app.js` (form wiring); `run-cases.mjs` (command-line runner for cases T1-T8) |
| Modules | `src/validate.js` (rules R1 name and R2 spots), `src/logic.js` (state, `book()`, rules R3 duplicate, R4 capacity, R5 booked), `src/render.js` (`showResult`, `showBookings` for the page, `formatResult` for the runner) |
| Dependencies (and where they are declared) | none: no `package.json`, no lockfile, no imports outside `src/`. Runtime only: Node.js for `run-cases.mjs` (README line 14 says "18 or newer"), Python 3 for the server, a browser |
| Tests | no automated test file at the baseline; `run-cases.mjs` compares eight hand-written cases T1-T8 with expected lines and exits 1 on a mismatch |
| Build / run scripts | no build step; README lines 17-19: `node run-cases.mjs` and `python3 -m http.server 8000` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `node run-cases.mjs` (Node 22.23.5) | test | yes | pass | 10/10 steps MATCH, exit 0 (`evidence/baseline-test-node22.txt`) |
| `node run-cases.mjs` (Node 18.20.8, the README's minimum) | test | yes | fail | `SyntaxError: Named export 'book' not found ... is a CommonJS module`, exit 1 (`evidence/baseline-test-node18.txt`); Node 20.20.2 passes |
| `node --test` | test | yes | pass | passes only because it finds **0 tests** (exit 0) — vacuous (`evidence/review-verification.txt`) |
| `npm test` | test | no | missing | no `package.json`: `npm error enoent Could not read package.json`, exit 254 (`evidence/R1-before.txt`) |
| `npx eslint .` | lint | no | missing | no ESLint config and no dependency; not run, because `npx` would download an unpinned package (an AGENTS.md forbidden action) |
| `npx tsc --noEmit` | type | no | missing | plain JavaScript, no `tsconfig.json`, no type checking |
| build | build | no | missing | nothing to build: static files served as they are |
| `python3 -m http.server 8000` | run | yes | pass | page served, title "ClassSpot - Boxing Basics", but on **0.0.0.0** (`evidence/baseline-run-server.txt`) |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ node --version
v22.23.5
$ node run-cases.mjs
MATCH    T1 "Asel", "2" -> BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3
         T1 bookings: Aigerim 4, Daniyar 3, Asel 2
MATCH    T2 "Timur", "4" -> BOOKED | Booked 4 spots for Timur. 1 spot left. | left 1
         T2 bookings: Aigerim 4, Daniyar 3, Timur 4
MATCH    T3 "Timur", "5" -> REJECTED | Choose 1 to 4 spots. | left 5
         T3 bookings: Aigerim 4, Daniyar 3
MATCH    T4 "", "1" -> REJECTED | Enter a name of 2-30 letters. | left 5
         T4 bookings: Aigerim 4, Daniyar 3
MATCH    T5 "Asel", "2.5" -> REJECTED | Choose 1 to 4 spots. | left 5
         T5 bookings: Aigerim 4, Daniyar 3
MATCH    T6 "Asel", "2" -> BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3
MATCH    T6 "Asel", "2" -> REJECTED | Asel already has a booking. | left 3
         T6 bookings: Aigerim 4, Daniyar 3, Asel 2
MATCH    T7 "Bek", "4" -> BOOKED | Booked 4 spots for Bek. 1 spot left. | left 1
MATCH    T7 "Mira", "2" -> REJECTED | Only 1 spot left. | left 1
         T7 bookings: Aigerim 4, Daniyar 3, Bek 4
MATCH    T8 "<b>Ali</b>", "1" -> REJECTED | Enter a name of 2-30 letters. | left 5
         T8 bookings: Aigerim 4, Daniyar 3
all steps match the expected results
exit code: 0
```

The same command with the Node version the README promises:

```text
$ node --version
v18.20.8
$ node run-cases.mjs
file:///home/claude/src/se-practice/sis-05/project/run-cases.mjs:4
import { createClass, book } from "./src/logic.js";
                      ^^^^
SyntaxError: Named export 'book' not found. The requested module './src/logic.js' is a CommonJS module, which may not support all module.exports as named exports.
CommonJS modules can always be imported via the default export, for example using:

import pkg from './src/logic.js';
const { createClass, book } = pkg;

    at ModuleJob._instantiate (node:internal/modules/esm/module_job:123:21)
    at async ModuleJob.run (node:internal/modules/esm/module_job:191:5)
    at async ModuleLoader.import (node:internal/modules/esm/loader:337:24)
    at async loadESM (node:internal/process/esm_loader:34:7)
    at async handleMainPromise (node:internal/modules/run_main:106:12)

Node.js v18.20.8
exit code: 1
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown). *(Draft by Claude.)*

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No automated test: `node --test` "passes" with nothing to run, `npm test` does not exist | `node --test` → `# tests 0`, exit 0; `npm test` → `Could not read package.json`, exit 254 (§2.2) | fact |
| 2 | README promises Node 18+, but the runner crashes on Node 18 (no `package.json` `"type": "module"`, so `src/*.js` load as CommonJS) | README.md line 14; §2.3 second block: SyntaxError on v18.20.8 | fact |
| 3 | The README run command serves the whole project folder on all network interfaces | README.md line 18 `python3 -m http.server 8000`; server log `Serving HTTP on 0.0.0.0 port 8000` (`evidence/baseline-run-server.txt`) | fact |
| 4 | README is stale: it says to run "From `sis-06/code/`", a path that does not exist on this branch | README.md line 14; `ls ../sis-06` → `No such file or directory` (`evidence/review-verification.txt`) | fact |
| 5 | No lint, no type check, no CI | no `eslint.config.*`, no `tsconfig.json`, no `.github/workflows/` in the repository (§2.2) | fact |
| 6 | The duplicate-name check (`trim().toLowerCase()`, src/logic.js line 18) may not treat non-ASCII capitals as the same name | src/logic.js line 18; not shown at baseline (later confirmed as R2 with "İsa" / "isa") | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one. *(Draft by Claude.)*

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Cases T1-T8 give exactly the expected result lines (status, message, spots left) | `node run-cases.mjs` prints `all steps match the expected results` and exits 0; after Task 7 also `npm test` (`R1 contract T1`-`T8`) |
| AC2 | A rejected request never changes the bookings; the seed is Aigerim 4 + Daniyar 3 | the `T… bookings:` lines of `node run-cases.mjs`; test `R1 a rejected request leaves the seed bookings unchanged` |
| AC3 | Names are shown as text, never as markup | T8 `<b>Ali</b>` is rejected; `grep -rn innerHTML src/` finds only the comment in render.js line 2; headless UI check counts 0 `<b>` elements (`evidence/final-ui-check.txt`) |
| AC4 | No third-party dependencies: it runs without `npm install` | `package.json` (after Task 7) has no `dependencies`; tests run on a fresh checkout with only Node |
| AC5 | The page loads from the local server and books, rejects and lists bookings | `curl http://127.0.0.1:8000/` returns the title; headless Chromium books Asel 2 and lists the bookings (`evidence/final-ui-check.txt`, `evidence/final-ui.png`) |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created (commit d980a45), commands updated with the R1 fix (commit 84b36f4) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: the agent session does not load `AGENTS.md` automatically from a sub-folder; it wrote the file and then worked from it in the same session, and the read-only reviewer was told to read it (it is in the review prompt, §5.1) |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (a table: file, what it does, may it touch the DOM; one-way data flow) |
| Setup | `## Setup` (Node 18+, Python 3, no `npm install`) |
| Safe commands | `## Safe commands` (`npm test`, `node run-cases.mjs`, `python3 -m http.server 8000 --bind 127.0.0.1`, read-only git) |
| Coding conventions | `## Coding conventions` (ES modules, layers, `textContent` only, messages are a contract) |
| Test expectations | `## Test expectations` (cases match, `npm test` with more than zero tests, risk-ID test that failed first, real output only) |
| Forbidden actions | `## Forbidden actions` (secrets, production deploys, destructive commands, unreviewed dependency changes, no push to `main` / no merge, no `0.0.0.0`) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

*(Draft by Claude.)* `src/render.js` turns the same result object into text twice, with two
hand-written templates: `showResult` (line 6: `` `${status}: ${message} (left: ${left})` ``) for the page
and `formatResult` (lines 21-23: `` `${status} | ${message} | left ${left}` ``) for the runner. A change
to what a result shows (for example adding the rule ID) has to be made in both places, and a third
output would be a third copy. The same "one if per rule" shape appears in `src/logic.js` lines 24-33.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Strategy** for the output: a `formatters` object (`page`, `line`) with one function each, chosen by
name, so `showResult` and the runner both call `format(result, "page" | "line")`. I also looked at a
Strategy for the rules: an ordered array of rule functions in `logic.js` instead of the if-chain,
each returning a rejection or `null`.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

*(Draft by Claude.)* Both "strategies" would be one-line functions with exactly one caller each.
The two strings are different on purpose: the page line is for people, the pipe line is what
T1-T8 compare. A Strategy adds a registry and a lookup (about 15-20 lines) and one more indirection
for zero new behaviour. For the rules, the contract fixes their order (R1, R2, R3, R4, R5), and the
early-return chain in `book()` shows that order on one screen. A rule array would hide it in data.
I revisit this if a third output appears (a JSON API, for example) or rules must be configurable.

```text
before = after (no source change in Task 3)
src/render.js   showResult(el, result)                     -> page text
                showBookings(listEl, leftEl, state, left)  -> page list
                formatResult(result)                       -> runner line
src/logic.js    book(state, rawName, rawSpots): validateRequest -> R3 duplicate -> R4 capacity -> R5 booked
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ node run-cases.mjs   # run again after the pattern decision (no code changed)
MATCH    T1 "Asel", "2" -> BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3
         T1 bookings: Aigerim 4, Daniyar 3, Asel 2
MATCH    T2 "Timur", "4" -> BOOKED | Booked 4 spots for Timur. 1 spot left. | left 1
         T2 bookings: Aigerim 4, Daniyar 3, Timur 4
MATCH    T3 "Timur", "5" -> REJECTED | Choose 1 to 4 spots. | left 5
         T3 bookings: Aigerim 4, Daniyar 3
MATCH    T4 "", "1" -> REJECTED | Enter a name of 2-30 letters. | left 5
         T4 bookings: Aigerim 4, Daniyar 3
MATCH    T5 "Asel", "2.5" -> REJECTED | Choose 1 to 4 spots. | left 5
         T5 bookings: Aigerim 4, Daniyar 3
MATCH    T6 "Asel", "2" -> BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3
MATCH    T6 "Asel", "2" -> REJECTED | Asel already has a booking. | left 3
         T6 bookings: Aigerim 4, Daniyar 3, Asel 2
MATCH    T7 "Bek", "4" -> BOOKED | Booked 4 spots for Bek. 1 spot left. | left 1
MATCH    T7 "Mira", "2" -> REJECTED | Only 1 spot left. | left 1
         T7 bookings: Aigerim 4, Daniyar 3, Bek 4
MATCH    T8 "<b>Ali</b>", "1" -> REJECTED | Enter a name of 2-30 letters. | left 5
         T8 bookings: Aigerim 4, Daniyar 3
all steps match the expected results
exit code: 0
$ git diff --stat 0e1f5b5 -- project/src project/run-cases.mjs
(empty: no source change)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

The review ran in a separate Claude "Explore" sub-agent, which has no Edit or Write tool. It could
read files and use a shell, so the prompt forbade any change; it reported running only `ls`,
`git rev-parse` and `node --version`. Afterwards `git status --short` listed nothing inside
`project/`, only my own new evidence files (`evidence/review-verification.txt`). It was given the
project path and told to read all eight project files, including `AGENTS.md`. Full exchange:
`evidence/ai-review-exchange.txt`.

What you sent, exactly:

```text
You are doing a READ-ONLY risk review of a small project. Do not modify, create, delete, move or format any file, do not run git commands that change anything, do not install anything. You may only read files. Do not invent test results: do not claim a test passed or failed and do not paste output you did not see; if you would need to run something to know, say "unverified".

Project: /home/claude/src/se-practice/sis-05/project/ (ClassSpot: books 1-4 spots in one 12-place gym class; plain HTML + ES modules, no dependencies). Read every file in it: README.md, AGENTS.md, index.html, run-cases.mjs, src/app.js, src/logic.js, src/render.js, src/validate.js.

Propose 6 to 9 candidate risks. Spread them across these categories: correctness, maintainability, security, dependency, agent operations (at least three categories). For each risk give:
- an ID (F1, F2, ...)
- the category
- the file and line number(s) it is about
- cause -> event -> consequence in one sentence
- how a human could check it (a command or an input to try)
- your confidence (high / medium / low)

Also say in one line which single issue you would fix first and why. Plain text, no preamble. Do not modify anything.
```

The answer, pasted unedited:

```text
I propose 8 candidate risks across all five categories. I only read files and ran nothing beyond `ls`, `git rev-parse` and `node --version`. Every runtime outcome below is unverified. Line numbers are relative to /home/claude/src/se-practice/sis-05/project/.

F1
- Category: correctness
- Where: src/validate.js lines 12-13
- Cause -> event -> consequence: R1 counts the name's length in UTF-16 code units (`name.length`) rather than letters, so a name made of letters outside the Basic Multilingual Plane counts each letter as 2. A one-letter name such as "𠀀" (U+20000) then passes the 2-letter minimum, and a 16-letter name in such a script fails the 30 maximum, so R1's "2–30 letters" is enforced wrongly in both directions.
- How to check: `node -e 'import("./src/validate.js").then(m=>console.log(m.validateName("\u{20000}")))'` and expect ok:false. Also try a single mathematical letter, "𝐀" (U+1D400).
- Confidence: high

F2
- Category: correctness
- Where: src/validate.js lines 7 and 12, and src/logic.js line 18
- Cause -> event -> consequence: NFC normalization does not merge every combining mark, and NAME_PATTERN accepts only \p{L} with no \p{M}. A real name containing a combining mark that has no precomposed form (for example Devanagari "अनिल", or Latin with a dot below that has no precomposed letter) is rejected as "Enter a name of 2-30 letters." A valid user is turned away with a misleading message.
- How to check: `node -e 'import("./src/validate.js").then(m=>console.log(m.validateName("अनिल")))'`
- Confidence: medium. Whether such names are in scope is a product decision.

F3
- Category: security
- Where: README.md line 18, which contradicts AGENTS.md lines 40 and 71
- Cause -> event -> consequence: The README tells people to run `python3 -m http.server 8000` without `--bind 127.0.0.1`. That server listens on all interfaces, so a human or agent following the README exposes the whole served folder to the local network. The served folder is the whole project, plus anything else placed in it later. This breaks the AGENTS.md rule "Do not bind the dev server to 0.0.0.0".
- How to check: run the README command, then `ss -ltnp | grep 8000` and look for `0.0.0.0:8000`. You can also open http://<LAN-IP>:8000/ from another device.
- Confidence: high

F4
- Category: agent operations
- Where: AGENTS.md lines 39 and 58-60
- Cause -> event -> consequence: The "done" gate requires `node --test` to pass and a test named after each risk ID. However, project/ contains no test files (tests exist only in ../tests/, outside the folder AGENTS.md says to work from), and run-cases.mjs has no AC1-AC2 cases. An agent can run `node --test` from project/, get "0 tests" and report the gate as passed. A fix would then ship with no regression test. I believe that command exits 0 with nothing to run, but that is unverified.
- How to check: `cd /home/claude/src/se-practice/sis-05/project && node --test; echo $?` and `grep -n AC run-cases.mjs`
- Confidence: high that the gap exists; the exit code is unverified.

F5
- Category: maintainability / agent operations
- Where: README.md line 14 against AGENTS.md lines 28 and 31
- Cause -> event -> consequence: The README says to run from `sis-06/code/` with Node 18. AGENTS.md says to run from `sis-05/project/` with Node 22. `sis-06/` does not exist in the repo. A human or agent following the README `cd`s into a missing path or picks the wrong Node baseline, and the two documents can no longer both be trusted.
- How to check: `ls /home/claude/src/se-practice/sis-06` (missing) and `grep -n "Node" README.md AGENTS.md`
- Confidence: high

F6
- Category: maintainability / agent operations
- Where: AGENTS.md line 60, against R1-R5 in AGENTS.md lines 16-17, logic.js and validate.js
- Cause -> event -> consequence: Fix tests must be "named after the risk ID (`R1 …`)", but R1-R5 are already the business-rule IDs used in result objects (`rule: "R1"`). Risk-fix tests and rule tests would share names, so a reviewer or agent cannot tell whether "R1 ..." covers the name rule or risk 1. Traceability becomes ambiguous and a missing regression test can go unnoticed.
- How to check: `grep -n "R1" AGENTS.md src/*.js`
- Confidence: medium

F7
- Category: security / test coverage
- Where: run-cases.mjs line 18, src/render.js lines 6 and 13
- Cause -> event -> consequence: T8 (`<b>Ali</b>`) only proves that validation rejects markup. The only XSS defence in the browser is the `textContent` convention in render.js, and nothing exercises the DOM functions (showResult, showBookings) in Node. If someone loosens NAME_PATTERN or changes a renderer to `innerHTML`, injected markup would render and no case or test would fail.
- How to check: `grep -rn "innerHTML\|insertAdjacentHTML" src/`. Then, in the browser, temporarily relax the pattern in a scratch copy and book the name `<img src=x onerror=alert(1)>`.
- Confidence: medium. The current code looks safe; the risk is the missing guard.

F8
- Category: dependency
- Where: whole project (no package.json); README.md line 14, AGENTS.md line 28, validate.js line 7
- Cause -> event -> consequence: Nothing records the runtime version: there is no package.json "engines" field, no .nvmrc and no pinned Python. The \p{L} property and `normalize` behaviour come from each engine's Unicode/ICU tables. Node 18 against 22, or different browsers, can therefore accept or reject different newly encoded letters, and the case runner can pass in Node while the page behaves differently in a browser.
- How to check: `node --version` on each machine (v22.23.5 here). Run the same `validateName` input on Node 18 and Node 22, and in two browsers.
- Confidence: low

Fix first: F3. It is the only risk with an effect beyond this machine: following the README exposes the served folder to the network and breaks an explicit AGENTS.md rule, and adding `--bind 127.0.0.1` fixes it.

Not in scope but relevant: sibling files in sis-05/ (AI_USAGE.md, report.md, submission.yml, tests/, evidence/) were not read. run-cases.mjs line 2 refers to report.md, which lives outside project/.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`. *(Labels: draft by Claude, after running each check.)*

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | F1: name length counts UTF-16 units, so one astral letter passes the 2-letter minimum | correctness | `validateName("\u{20000}")` and `validateName("𝐀𝐁")` in Node | confirmed | `"𠀀" length 2 {"ok":true}`: one letter accepted (`evidence/review-verification.txt`) |
| 2 | F2: names with combining marks (Devanagari "अनिल") are rejected | correctness | `validateName("अनिल")` | confirmed | `{"ok":false,"rule":"R1","message":"Enter a name of 2-30 letters."}`; whether such names are in scope is a product decision |
| 3 | F3: README server command listens on all interfaces | security | ran `python3 -m http.server 8000` from README line 18 | confirmed | server log `Serving HTTP on 0.0.0.0 port 8000`; `/run-cases.mjs` also served (200). (`ss` is not installed here, so the log is the evidence) |
| 4 | F4: the AGENTS.md test gate passes vacuously: `node --test` finds 0 tests and exits 0 | agent operations | `node --test; echo $?` in `project/` | confirmed | `# tests 0` … exit code 0; and `npm test` is missing (exit 254). The AI said the exit code was unverified: it is 0 |
| 5 | F5: README says `sis-06/code/` and Node 18, AGENTS.md says Node 22 | maintainability | `ls ../sis-06`, `grep -n Node README.md`, ran Node 18 | confirmed | path missing; and worse than the AI said: Node 18 is not just "the wrong baseline", the runner **crashes** on it (`evidence/baseline-test-node18.txt`) |
| 6 | F6: risk IDs R1… collide with the business-rule IDs R1-R5 in results | maintainability | `grep -n '"R[1-5]"' src/*.js` | confirmed | validate.js 14 `rule: "R1"`, logic.js 29/32/38; my tests "R1 contract …" are about risk R1, not rule R1. Low impact, noted in AGENTS.md naming |
| 7 | F7: XSS defence is only the `textContent` convention; no test covers render.js | security | `grep -rn innerHTML src/`; headless Chromium booking `<b>Ali</b>` | plausible | current code is safe (only the comment matches; 0 `<b>` elements rendered). The "would go unnoticed" part needs a future code change, so not reproducible now |
| 8 | F8: `\p{L}` depends on the engine's Unicode version, so Node versions disagree | dependency | `validateName` on Ol Onal letters (U+1E5D0, Unicode 16) under Node 18 and 22 | confirmed | Node 18 (Unicode 15.1) rejects, Node 22 (Unicode 17.0) accepts the same name (`evidence/review-F8-unicode.txt`); the AI rated it "low" |
| 9 | Not found by the AI: "İsa" and "isa" both book (case folding of Turkish İ) | correctness | probe: book "İsa", "isa", "ISA" from the seed | confirmed | `bookings: Aigerim 4, Daniyar 3, İsa 1, isa 1` (`evidence/probe-turkish-i-before.txt`) |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.** *(Draft by Claude: L and I are its judgement, the evidence is real.)*

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | agent operations | no automated test and no `npm test` → an agent runs the AGENTS.md gate `node --test`, gets 0 tests and exit 0 → it reports "tests pass" and a broken rule ships | missing: automated test file and `npm test` script | `node --test` → `# tests 0`, exit 0; `npm test` → exit 254 (finding 4) | confirmed | 3 | 2 | 6 | `package.json` test script naming the test files explicitly; node:test contract tests T1-T8 + state checks | Muhammad | `npm test` runs >0 tests and exits 0; a planted bug makes it exit 1 |
| R2 | correctness | `toLowerCase()` turns "İ" into "i" + U+0307 → "İsa" and "isa" are two names → one person gets two bookings (up to 8 spots), rule R3 broken | src/logic.js | probe: `İsa 1, isa 1` both BOOKED (finding 9) | confirmed | 2 | 2 | 4 | compare names by a key that drops U+0307 after "i" | Muhammad | tests `R2 …` fail before and pass after; Żaneta/Zaneta still two people |
| R3 | dependency | no `package.json` `"type": "module"` while README says Node 18+ → on Node 18 `src/*.js` load as CommonJS → the runner crashes, nobody can run the cases | README.md | `SyntaxError: Named export 'book' not found`, Node 18.20.8 (§2.3) | confirmed | 2 | 2 | 4 | declare `"type": "module"` and `engines` | Muhammad | `node run-cases.mjs` and `npm test` on Node 18 |
| R4 | security | README run command has no `--bind` → `http.server` listens on 0.0.0.0 → anyone on the same network can read every file in the folder | README.md | `Serving HTTP on 0.0.0.0 port 8000` (finding 3) | confirmed | 3 | 1 | 3 | `--bind 127.0.0.1` in README, `npm start` and AGENTS.md | Muhammad | server log shows 127.0.0.1 |
| R5 | correctness | `name.length` counts UTF-16 units → a 1-letter astral name passes the 2-letter minimum, 16 astral letters fail the 30 maximum → R1 is enforced wrongly | src/validate.js | `"𠀀" length 2 {"ok":true}` (finding 1) | confirmed | 1 | 1 | 1 | count `[...name].length` | Muhammad | test with "𠀀" (expect rejection) |
| R6 | correctness | `NAME_PATTERN` allows `\p{L}` only, no `\p{M}` → names with combining marks are rejected → a real user cannot book and sees a misleading message | src/validate.js | "अनिल" → R1 rejection (finding 2) | confirmed | 1 | 2 | 2 | allow `\p{M}` after a letter, if the product decides such names are in scope | Muhammad | case with "अनिल" |
| R7 | dependency | `\p{L}` uses the engine's Unicode tables → Node 18 and Node 22 (or two browsers) accept different names → the runner and the page can disagree | src/validate.js | U+1E5D0 rejected on Node 18, accepted on Node 22 (finding 8) | confirmed | 1 | 1 | 1 | pin the supported Node version for the tests; accept the browser difference | Muhammad | same probe on each supported Node |
| R8 | security | the only XSS defence is the `textContent` convention → a future change to `innerHTML` or a looser name pattern → script injection, no test fails | src/render.js | grep finds no `innerHTML` today; no test covers render.js (finding 7) | plausible | 1 | 3 | 3 | a DOM test of `showResult`/`showBookings` with markup in a name, or a lint rule against `innerHTML` | Muhammad | test renders `<img onerror>` as text |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6: likely (3), because the AGENTS.md gate itself says to run the tests and `node --test` exits 0 with "# tests 0"; moderate impact (2), because any regression in R1-R5 would pass review unseen.
2. **R2** — score 4: possible (2) for Turkish or Azerbaijani names typed with İ in Almaty; moderate (2), because the probe booked "İsa 1, isa 1": one person holds two bookings, rule R3 is broken. R3 (also 4) is ranked after it because Node 20 and 22 already run the code.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10). The rows describe `project/` at the last commit. *(Draft by Claude.)*

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` → 14 tests, 14 pass (`evidence/final-checks.txt`); at the baseline this was `no` |
| 1b | Lint or type check | no | no `eslint.config.*`, no `tsconfig.json`, no `lint` script in `package.json` |
| 1c | Build or run from a clean copy | yes | no build step; `python3 -m http.server 8000 --bind 127.0.0.1` serves the page (title, 200), headless Chromium books (`evidence/final-ui-check.txt`) |
| 1d | Pinned dependencies | yes | no third-party dependencies at all: `package.json` has no `dependencies` or `devDependencies` |
| 2a | README accurate | yes | its three commands were run as written on Node 22 and 18 (`evidence/final-checks.txt`); the stale `sis-06/code/` path is gone |
| 2b | Reproducible setup | yes | README "Run it": Node 18+ and Python 3, nothing to install, from `sis-05/project/` |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` `## Safe commands`, `## Forbidden actions` (checker P3-P5 PASS) |
| 3a | CI | no | no `.github/workflows/` in the repository; nothing runs on push |
| 3b | Logging an agent can read | yes | `npm test` prints TAP (`ok` / `not ok`, expected vs actual) and exits 1 on failure; `run-cases.mjs` prints MATCH / MISMATCH with exit code |
| 3c | Security safeguards | no | input validation exists (validate.js R1/R2, T8), but no secret scanning and no dependency audit configured |
| 3d | Review gate before merge | yes | AGENTS.md `## Forbidden actions`: "Do not push to `main` or merge a pull request; a human reviews and approves every merge"; work goes through a PR left open. No branch protection rule (not set up) |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- Level 1 needs 4 of 4 rows: **1b** is `no` (3 of 4 = 75%, below 80%). A lint or type check would close it, for example ESLint with a pinned `devDependency` and a `lint` script, or `// @ts-check` with a pinned `typescript` — both are dependency changes that need my review first (AGENTS.md).
- Levels 2 rows are already `yes`, but they count only once Level 1 is reached.
- Level 3: **3a** CI (a GitHub Actions workflow running `npm test` on every push) and **3c** secret scanning (GitHub secret scanning or gitleaks) plus a dependency audit.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Added `package.json` (`"type": "module"`, `engines`, scripts `test`, `cases`, `start`, **no**
dependencies) and `tests/contract.test.js` (node:test: T1-T8 as eight tests plus two state checks,
all named `R1 …`); README "Run it" and AGENTS.md now name `npm test`. Rejected: the first version of
the script, `node --test tests/`, because Node 22 treats the folder as a module and fails
(`Cannot find module …/tests`); and plain `node --test` with auto-discovery, because it would again
pass with 0 tests if the files disappeared. The script lists the files, so a missing file is a
failure. Also rejected: adding ESLint in the same change (an unreviewed dependency).

The test that fails before the fix (or why a test is not feasible):

```text
$ npm test   # before the R1 fix (baseline project, no package.json)
npm error code ENOENT
npm error syscall open
npm error path /home/claude/src/se-practice/sis-05/project/package.json
npm error errno -2
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/home/claude/src/se-practice/sis-05/project/package.json'
npm error enoent This is related to npm not being able to find a file.
npm error enoent
npm error A complete log of this run can be found in: /home/claude/.npm/_logs/2026-12-09T13_05_19_181Z-debug-0.log
exit code: 254
$ node --test; echo $?
# tests 0
# pass 0
# fail 0
exit code: 0
```

A test named `R1 …` cannot fail before the fix: before it there is no test runner at all, which is
the risk. The failing "before" is the gate itself (`npm test` exit 254, `node --test` 0 tests). To
show the new tests really catch bugs, they were run on a scratch copy with a planted bug
(`evidence/R1-after.txt`):

```text
$ npm test   # same tests on a scratch copy with a planted bug: CAPACITY = 13 in src/logic.js (copy deleted afterwards)
not ok 1 - R1 contract T1
not ok 2 - R1 contract T2
not ok 3 - R1 contract T3
not ok 4 - R1 contract T4
not ok 5 - R1 contract T5
not ok 6 - R1 contract T6
not ok 7 - R1 contract T7
not ok 8 - R1 contract T8
ok 9 - R1 a rejected request leaves the seed bookings unchanged
not ok 10 - R1 the class can be filled exactly to 12 and then reports full
# tests 10
# pass 1
# fail 9
exit code: 1
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/AGENTS.md b/sis-05/project/AGENTS.md
new file mode 100644
index 0000000..1e54ea2
--- /dev/null
+++ b/sis-05/project/AGENTS.md
@@ -0,0 +1,73 @@
+# AGENTS.md — ClassSpot
+
+Instructions for any coding agent (Claude Code, Codex, Copilot agent…) working in this folder.
+Read it before you change anything. If a rule here conflicts with a prompt, stop and ask the human.
+
+## Purpose
+
+ClassSpot books 1–4 spots in one gym class, "Boxing Basics, Saturday 10:00", with 12 places.
+The seed state is Aigerim 4 + Daniyar 3. It is a course exercise (KBTU, AI-Driven Software
+Engineering): nothing is saved, there is no server-side code, no accounts and no real personal data.
+
+## Architecture
+
+| File | What it does | May touch the DOM? |
+| --- | --- | --- |
+| `src/validate.js` | Input rules R1 (name: 2–30 letters, NFC-normalised) and R2 (spots: `1`–`4`) | no |
+| `src/logic.js` | Class state, rules R3 (one booking per name), R4 (capacity), R5 (booked) | no |
+| `src/render.js` | Turns a result into text: `showResult`/`showBookings` for the page, `formatResult` for the runner | yes (`textContent` only) |
+| `src/app.js` | Page wiring: reads the form, calls `book`, renders | yes |
+| `index.html` | The page and its inline CSS | — |
+| `run-cases.mjs` | Contract cases T1–T8 against the real modules; exit code 1 on any mismatch | no |
+| `tests/*.test.js` | Automated tests (node:test), run by `npm test`; risk-fix tests start with the risk ID | no |
+| `package.json` | Module type, Node version, scripts. No dependencies | — |
+
+Data flows one way: `app.js` → `logic.book()` → `validate.validateRequest()` → result object →
+`render.js`. Keep validation and logic free of DOM code so they stay testable in Node.
+
+## Setup
+
+- Node.js 18 or newer (used only to run the cases and the tests); `package.json` sets
+  `"type": "module"`. No `npm install` is needed: there are no third-party dependencies.
+- Python 3 (only for the local static web server).
+- Work from this folder (`sis-05/project/`).
+
+## Safe commands
+
+You may run these without asking. They read files, run tests or serve the folder on this machine only.
+
+```text
+npm test                                           # automated tests: node --test tests/contract.test.js
+node run-cases.mjs                                 # contract cases T1-T8 printed line by line, exit 0 = all match
+python3 -m http.server 8000 --bind 127.0.0.1       # serve the page at http://127.0.0.1:8000/ (Ctrl+C to stop)
+git status / git diff / git log                    # read-only git
+```
+
+## Coding conventions
+
+- Plain ES modules (`import`/`export`), no framework, no build step, no transpiler.
+- Two-space indentation, double quotes, semicolons, `const` by default.
+- Validation in `validate.js`, rules in `logic.js`, output in `render.js`. Do not mix them.
+- Write user-visible text only with `textContent`. Do not use `innerHTML`, `eval` or `new Function`.
+- Every user-visible message stays an exact string (the cases compare text), so a message change
+  is a contract change: update `run-cases.mjs` in the same commit and say so.
+- Keep functions small and pure where possible; `book()` mutates the state only on BOOKED.
+
+## Test expectations
+
+A change is done only when:
+
+1. `node run-cases.mjs` prints `all steps match the expected results` and exits 0 (T1–T8, AC1–AC2).
+2. `npm test` passes with more than zero tests (a run of 0 tests is a failure, not a pass), and a fix for a risk has a test named after the
+   risk ID (`R1 …`) that failed before the fix.
+3. The page still loads from the local server and books, rejects and lists as before.
+4. You report the real command output. Do not claim a test passed if you did not run it.
+
+## Forbidden actions
+
+- Never commit secrets: no API keys, tokens, passwords, `.env` files or real personal data.
+- Never deploy to production or publish anything (no hosting upload, no `npm publish`, no GitHub release).
+- Never run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, `git clean -fd`, and do not delete files you did not create.
+- Never change dependencies without human review: do not run `npm install <pkg>`, `pip install` or add a package or lockfile on your own; propose it and wait.
+- Do not push to `main` or merge a pull request; a human reviews and approves every merge.
+- Do not bind the dev server to `0.0.0.0` or any public interface.
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index 7962184..69cf735 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -11,14 +11,21 @@ modules, no framework and no dependencies.
 
 ## Run it
 
-Needs Node.js 18 or newer (only for the local web server and the case runner). From `sis-06/code/`:
+Needs Node.js 18 or newer (only for the tests, the case runner and nothing else) and Python 3 (only
+for the local web server). There are no dependencies, so there is nothing to install. From
+`sis-05/project/`:
 
 ```text
+npm test
 node run-cases.mjs
-python3 -m http.server 8000
+python3 -m http.server 8000 --bind 127.0.0.1
 ```
 
-`node run-cases.mjs` runs the eight report cases T1-T8 against the real modules and prints each
-result. The second command serves the folder; open http://localhost:8000/ in a browser (ES modules
-do not load from `file://`). Stop the server with Ctrl+C. Reload the page to go back to the seed
-state (Aigerim 4, Daniyar 3; nothing is saved).
+`npm test` runs the automated tests in `tests/contract.test.js` (node:test, the eight cases T1-T8
+and two state checks) and exits 1 if any fails or the file is missing. `node run-cases.mjs` prints
+the same eight cases T1-T8 line by line. The third command serves the folder on this computer only;
+open http://127.0.0.1:8000/ in a browser (ES modules do not load from `file://`). Stop the server
+with Ctrl+C. Reload the page to go back to the seed state (Aigerim 4, Daniyar 3; nothing is saved).
+
+`package.json` declares `"type": "module"`: without it Node 18 loads `src/*.js` as CommonJS and the
+runner fails. Agent instructions are in `AGENTS.md`.
diff --git a/sis-05/project/package.json b/sis-05/project/package.json
new file mode 100644
index 0000000..1318e2f
--- /dev/null
+++ b/sis-05/project/package.json
@@ -0,0 +1,15 @@
+{
+  "name": "classspot",
+  "version": "1.0.0",
+  "private": true,
+  "description": "Book 1-4 spots in one 12-place gym class (course exercise, no dependencies)",
+  "type": "module",
+  "engines": {
+    "node": ">=18"
+  },
+  "scripts": {
+    "test": "node --test tests/contract.test.js",
+    "cases": "node run-cases.mjs",
+    "start": "python3 -m http.server 8000 --bind 127.0.0.1"
+  }
+}
```

(`tests/contract.test.js`, 41 new lines, is in `evidence/R1.diff`.)

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

The tests in `tests/risks.test.js` were written first and failed 2 of 4. Then `sameName` in
`src/logic.js` got a `nameKey()` that lower-cases and drops a combining dot (U+0307) only after
"i". Rejected candidates, each tried on four name pairs (`evidence/R2-alternatives.txt`):
`toLocaleLowerCase("tr")` (then "Isa" and "isa" are two people), `localeCompare` with
`sensitivity: "base"` (merges "José"/"Jose" and "Żaneta"/"Zaneta") and `sensitivity: "accent"`
(does not fix "İsa"). Also rejected: removing every U+0307, which would merge "Żaneta" (Z + U+0307
in NFD) with "Zaneta". The first edit put an invisible U+0307 character in the regex; it was
replaced by the `\u0307` escape before the commit.

The test that fails before the fix (or why a test is not feasible):

```text
$ node --test tests/risks.test.js   # the R2 test, written first, run BEFORE the fix in src/logic.js
not ok 1 - R2 'İsa' then 'isa' is one person: the second booking is rejected
  error: |-
  expected: 'REJECTED | İsa already has a booking. | left 4'
  actual: 'BOOKED | Booked 1 spot for isa. 3 spots left. | left 3'
not ok 2 - R2 'isa' then 'İSA' is one person too
  error: |-
  expected: 'REJECTED | isa already has a booking. | left 4'
  actual: 'BOOKED | Booked 2 spots for İSA. 2 spots left. | left 2'
ok 3 - R2 the fix does not merge different names: 'Żaneta' and 'Zaneta' both book
ok 4 - R2 plain case-insensitive matching still holds: 'ASEL' after 'Asel' is rejected
# tests 4
# pass 2
# fail 2
exit code: 1
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/package.json b/sis-05/project/package.json
index 1318e2f..705b559 100644
--- a/sis-05/project/package.json
+++ b/sis-05/project/package.json
@@ -8,7 +8,7 @@
     "node": ">=18"
   },
   "scripts": {
-    "test": "node --test tests/contract.test.js",
+    "test": "node --test tests/contract.test.js tests/risks.test.js",
     "cases": "node run-cases.mjs",
     "start": "python3 -m http.server 8000 --bind 127.0.0.1"
   }
diff --git a/sis-05/project/src/logic.js b/sis-05/project/src/logic.js
index b4f47a5..0c256c8 100644
--- a/sis-05/project/src/logic.js
+++ b/sis-05/project/src/logic.js
@@ -15,7 +15,11 @@ export function spotsLeft(state) {
   return state.capacity - state.bookings.reduce((sum, b) => sum + b.spots, 0);
 }
 
-const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
+// Case-insensitive name key. "İ".toLowerCase() is "i" + U+0307 (combining dot above), so without
+// the replace "İsa" and "isa" count as two people (risk R2). Only a dot after "i" is dropped, so
+// "Żaneta" (Z + U+0307 in NFD) and "Zaneta" stay different names.
+const nameKey = (s) => s.trim().toLowerCase().replace(/i\u0307/g, "i");
+const sameName = (a, b) => nameKey(a) === nameKey(b);
 
 // Returns { status, rule, message, left, name, spots }. Mutates state only on BOOKED.
 export function book(state, rawName, rawSpots) {
```

(`tests/risks.test.js`, 30 new lines, is in `evidence/R2.diff`.)

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ node --version
v22.23.5
$ npm test
> classspot@1.0.0 test
> node --test tests/contract.test.js tests/risks.test.js
ok 1 - R1 contract T1
ok 2 - R1 contract T2
ok 3 - R1 contract T3
ok 4 - R1 contract T4
ok 5 - R1 contract T5
ok 6 - R1 contract T6
ok 7 - R1 contract T7
ok 8 - R1 contract T8
ok 9 - R1 a rejected request leaves the seed bookings unchanged
ok 10 - R1 the class can be filled exactly to 12 and then reports full
ok 11 - R2 'İsa' then 'isa' is one person: the second booking is rejected
ok 12 - R2 'isa' then 'İSA' is one person too
ok 13 - R2 the fix does not merge different names: 'Żaneta' and 'Zaneta' both book
ok 14 - R2 plain case-insensitive matching still holds: 'ASEL' after 'Asel' is rejected
# tests 14
# pass 14
# fail 0
exit code: 0
$ node run-cases.mjs | grep -c "^MATCH"; node run-cases.mjs | tail -1
10
all steps match the expected results
$ (Node 18) node --version; node --test tests/contract.test.js tests/risks.test.js | grep "^# "
v18.20.8
# tests 14
# pass 14
# fail 0
$ (Node 18) node run-cases.mjs | tail -1
all steps match the expected results
$ python3 -m http.server 8000 --bind 127.0.0.1   (README run command after the fix, in the background)
$ curl -s http://127.0.0.1:8000/ | grep -o "<title>.*</title>"
<title>ClassSpot - Boxing Basics</title>
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/src/logic.js
200
--- server log:
Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...
127.0.0.1 - - [09/Dec/2026 18:06:53] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [09/Dec/2026 18:06:53] "GET /src/logic.js HTTP/1.1" 200 -

$ python3 ui-check.py   # headless Chromium (Playwright) against http://127.0.0.1:8000/
left at load: 5
'Asel', '2' -> BOOKED: Booked 2 spots for Asel. 3 spots left. (left: 3)
'isa', '1' -> BOOKED: Booked 1 spot for isa. 2 spots left. (left: 2)
'İsa', '1' -> REJECTED: isa already has a booking. (left: 2)
'<b>Ali</b>', '1' -> REJECTED: Enter a name of 2-30 letters. (left: 2)
bookings: ['Aigerim - 4', 'Daniyar - 3', 'Asel - 2', 'isa - 1']
bold elements in result/list: 0
```

The R2 probe after the fix (`evidence/R2-after.txt`):

```text
$ node --test tests/risks.test.js   # AFTER the fix
ok 1 - R2 'İsa' then 'isa' is one person: the second booking is rejected
ok 2 - R2 'isa' then 'İSA' is one person too
ok 3 - R2 the fix does not merge different names: 'Żaneta' and 'Zaneta' both book
ok 4 - R2 plain case-insensitive matching still holds: 'ASEL' after 'Asel' is rejected
# tests 4
# pass 4
# fail 0
exit code: 0
$ node probe-R2.mjs   # the same probe as evidence/probe-turkish-i-before.txt
"İsa" -> BOOKED | Booked 1 spot for İsa. 4 spots left. | left 4
"isa" -> REJECTED | İsa already has a booking. | left 4
"ISA" -> REJECTED | İsa already has a booking. | left 4
bookings: Aigerim 4, Daniyar 3, İsa 1
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
- No lint or type check: none is configured (row 1b), and adding one is a dependency change.
- No CI run: there is no workflow (row 3a).
- No real-browser test in Firefox or Safari, and no manual click-through by me: only headless Chromium (Playwright) in the cloud workspace and `curl`.
- No test from another device on the network, so the `--bind 127.0.0.1` fix (R4) is shown by the server log only.
- No secret scan or dependency audit (nothing configured; there are no dependencies to audit).
- No fix and no test for R5, R6, R7, R8; they stay open in the register.
- The checker (`tests/check_sis.py`) never runs the project; it was run for the report shape only.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | `npm test` runs 14 tests and exits 0; with a planted bug 9 fail and it exits 1; a missing test file fails the script. Impact stays 2 |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | `R2 …` tests 2/4 → 4/4; probe now rejects "isa" and "ISA" after "İsa". Other case-folding pairs (ß/SS) are not handled |
| R3 | 2 | 2 | 4 | 1 | 2 | 2 | side effect of the R1 change (`"type": "module"`): Node 18.20.8 runs the cases and 14/14 tests |
| R4 | 3 | 1 | 3 | 1 | 1 | 1 | side effect of the R1 change: README, `npm start` and AGENTS.md use `--bind 127.0.0.1`; log `Serving HTTP on 127.0.0.1` |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
R1's tests check the logic and the runner line, not the DOM: R8 (render.js) is still untested and
only a convention protects it. The R2 key fixes the Turkish dotted İ only; `ß`/`SS` and other
full case-folding pairs are still compared by `toLowerCase()`. R5 (astral letters), R6 (combining
marks) and R7 (Unicode version) stay open at scores 1-2. The project is still readiness Level 0:
no lint and no CI, so nothing stops a push that skips `npm test`.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

*(Draft by Claude.)*

| Safeguard | For this project |
| --- | --- |
| The task | Fix R5: make rule R1 count letters, not UTF-16 units (`[...name].length` in src/validate.js), and add a test `R5 …` that fails first with "𠀀" |
| Isolation (branch or worktree) | a new branch `agent/r5-letter-count` from `sis-05` in its own git worktree; never on `main` or `sis-05` directly |
| Allowed files | `sis-05/project/src/validate.js` and `sis-05/project/tests/risks.test.js` only; everything else read-only |
| Commands | `npm test`, `node run-cases.mjs`, `git status`, `git diff`, `git add`, `git commit` on its branch; nothing else (no `npm install`, no `npx`) |
| Time limit | 20 minutes of wall-clock and at most 3 attempts at a failing test; then it stops and reports |
| Prohibited operations | the four AGENTS.md forbidden actions (secrets, deploys, destructive commands, dependency changes), plus: no push to `main`, no merge, no change to messages or T1-T8 expectations, no network server |
| Required artifacts | a change summary, the `git diff`, the `npm test` log before (R5 failing) and after, the `node run-cases.mjs` output, and risk notes (what else the length change touches) |
| Human approval, failure and rollback | I review the diff and logs and approve the PR myself; if any check fails or the diff touches other files, the PR is closed and the worktree deleted (`git worktree remove`), `sis-05` is untouched; after a merge, rollback is `git revert` of that one commit |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

*(Draft by Claude.)* The critical checks pass: `npm test` gives 14 of 14 on Node 22 and Node 18,
`node run-cases.mjs` matches all ten steps, and headless Chromium books, rejects and lists bookings
as before. No confirmed risk still scores 6 or more: R1 went from 6 to 2 and R2 from 4 to 2, and
the R1 change also lowered R3 (4 to 2) and R4 (3 to 1). It is not GO because the readiness level
is 0: there is no lint and no CI, so nothing enforces the tests on a push. R5, R6 and R7 are
confirmed but low (1-2), and R8 is plausible. The conditions, owned by me: add CI running
`npm test` before any wider use, and add a DOM test or lint rule for R8.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

*Written by Claude (claude-opus-5-5) at my request; my instructor allowed using Claude for this part. Disclosed in AI_USAGE.md.*

I used Claude, model claude-opus-5-5, as an agent with a shell and my GitHub. It received the
SIS 05 README, my ClassSpot code from SIS 06, and the AGENTS.md it wrote. A separate read-only
Claude sub-agent did the risk review and saw only the eight project files and a prompt that
forbade any change.

The most useful suggestion was finding F4: `node --test` passes with zero tests, so the "done"
gate in AGENTS.md could be passed with no test at all. Running it showed `# tests 0` and exit
code 0, and it became R1, the top risk. The weakest part of the review was what it missed. It
never noticed that "İsa" and "isa" can both book, and it called Node 18 only a "wrong baseline",
when the runner actually crashes on it with a SyntaxError. It also rated F8, the Unicode version
difference, as "low", but Node 18 and 22 really accept different names.

Every finding was checked by running a command. The tests changed
the decisions. The R2 tests failed 2 of 4 before the fix, which proved the bug. They also rejected
three of the four candidate fixes, because two merged different names such as Żaneta and Zaneta
and one did not fix İsa. Running the R1 tests on a copy with a planted bug showed that they catch
real errors.

AGENTS.md helped, because the safe commands and the forbidden list kept the work narrow: no new
dependencies and no 0.0.0.0 server. Next time I would add CI and a linter first, because the
project is still Level 0 and nothing enforces the tests on a push.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude "Explore" sub-agent (read-only tools), 9 Dec 2026, about 18:05 Almaty |
| Exact model | claude-opus-5-5 (started from the claude-opus-5-5 agent session) |
| Prompt (summary) | read-only risk review of `project/`: read all eight files, propose 6-9 risks in 3+ categories with file, line, cause → event → consequence, a check and a confidence; modify nothing, invent no test results (full text in §5.1) |
| Output I used | eight findings F1-F8; F1-F6 and F8 became risks R5, R6, R4, R1, R3 (with F5), R7; F7 became R8 |
| Problems I found in it | it missed the Turkish İ duplicate (R2); it called Node 18 only "the wrong baseline" when the runner actually crashes on it; it left the `node --test` exit code "unverified" (it is 0); it rated F8 "low" but it reproduces on Node 18; it fixed on F3 first although F4 is the bigger process risk |
| Changes I made | labels set by running each check (§5.2); added finding 9 (İsa); scores set in the register, not taken from its confidence |
| How I verified it | ran every check command it gave, plus Node 18 and 20 runs and the İsa probe; `git status` afterwards showed no change in `project/` (`evidence/review-verification.txt`) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai agent session with a shell and my GitHub), 9 Dec 2026, about 18:05-18:08 Almaty |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | my request to do SIS 05 end to end; for this step: mitigate R1 (no automated tests, vacuous `node --test`) with the smallest change and no dependencies |
| Output I used | `package.json` (type module, engines, scripts, no dependencies), `tests/contract.test.js` (10 tests), README and AGENTS.md command updates (commit 84b36f4) |
| Problems I found in it | its first test script `node --test tests/` failed on Node 22 (`Cannot find module …/tests`); its first planted-bug log printed `exit code: 0` because of a shell pipeline mistake, which was re-run and corrected before it went in the report |
| Changes I made | explicit test file list in the script; the evidence re-run with the real exit code (1) |
| How I verified it | `npm test` 10/10 on Node 22 and Node 18; a scratch copy with `CAPACITY = 13` fails 9 of 10 and exits 1; removing `tests/` makes `npm test` exit 1 (`evidence/R1-after.txt`) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude (claude.ai agent session), 9 Dec 2026, about 18:08-18:10 Almaty |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | mitigate R2 ("İsa" and "isa" both book): write the `R2 …` tests first, run them, then the smallest fix in `src/logic.js` without merging different names |
| Output I used | `tests/risks.test.js` (4 tests, 2 failing first) and `nameKey()` in `src/logic.js` (commit a8188a8) |
| Problems I found in it | its edit wrote an invisible U+0307 character into the regex instead of the `\u0307` escape (works, but unreadable and easy to break); it compared four candidate fixes and three were wrong (§8.2) |
| Changes I made | the regex rewritten with the `\u0307` escape, tests re-run, the commit amended before push |
| How I verified it | `R2 …` tests 2/4 before, 4/4 after; Żaneta/Zaneta and ASEL/Asel tests guard against over-merging; the probe and headless Chromium both reject "İsa" after "isa" |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |
