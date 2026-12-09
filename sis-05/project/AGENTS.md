# AGENTS.md — ClassSpot

Instructions for any coding agent (Claude Code, Codex, Copilot agent…) working in this folder.
Read it before you change anything. If a rule here conflicts with a prompt, stop and ask the human.

## Purpose

ClassSpot books 1–4 spots in one gym class, "Boxing Basics, Saturday 10:00", with 12 places.
The seed state is Aigerim 4 + Daniyar 3. It is a course exercise (KBTU, AI-Driven Software
Engineering): nothing is saved, there is no server-side code, no accounts and no real personal data.

## Architecture

| File | What it does | May touch the DOM? |
| --- | --- | --- |
| `src/validate.js` | Input rules R1 (name: 2–30 letters, NFC-normalised) and R2 (spots: `1`–`4`) | no |
| `src/logic.js` | Class state, rules R3 (one booking per name), R4 (capacity), R5 (booked) | no |
| `src/render.js` | Turns a result into text: `showResult`/`showBookings` for the page, `formatResult` for the runner | yes (`textContent` only) |
| `src/app.js` | Page wiring: reads the form, calls `book`, renders | yes |
| `index.html` | The page and its inline CSS | — |
| `run-cases.mjs` | Contract cases T1–T8 against the real modules; exit code 1 on any mismatch | no |
| `tests/*.test.js` | Automated tests (node:test), run by `npm test`; risk-fix tests start with the risk ID | no |
| `package.json` | Module type, Node version, scripts. No dependencies | — |

Data flows one way: `app.js` → `logic.book()` → `validate.validateRequest()` → result object →
`render.js`. Keep validation and logic free of DOM code so they stay testable in Node.

## Setup

- Node.js 18 or newer (used only to run the cases and the tests); `package.json` sets
  `"type": "module"`. No `npm install` is needed: there are no third-party dependencies.
- Python 3 (only for the local static web server).
- Work from this folder (`sis-05/project/`).

## Safe commands

You may run these without asking. They read files, run tests or serve the folder on this machine only.

```text
npm test                                           # automated tests: node --test tests/contract.test.js
node run-cases.mjs                                 # contract cases T1-T8 printed line by line, exit 0 = all match
python3 -m http.server 8000 --bind 127.0.0.1       # serve the page at http://127.0.0.1:8000/ (Ctrl+C to stop)
git status / git diff / git log                    # read-only git
```

## Coding conventions

- Plain ES modules (`import`/`export`), no framework, no build step, no transpiler.
- Two-space indentation, double quotes, semicolons, `const` by default.
- Validation in `validate.js`, rules in `logic.js`, output in `render.js`. Do not mix them.
- Write user-visible text only with `textContent`. Do not use `innerHTML`, `eval` or `new Function`.
- Every user-visible message stays an exact string (the cases compare text), so a message change
  is a contract change: update `run-cases.mjs` in the same commit and say so.
- Keep functions small and pure where possible; `book()` mutates the state only on BOOKED.

## Test expectations

A change is done only when:

1. `node run-cases.mjs` prints `all steps match the expected results` and exits 0 (T1–T8, AC1–AC2).
2. `npm test` passes with more than zero tests (a run of 0 tests is a failure, not a pass), and a fix for a risk has a test named after the
   risk ID (`R1 …`) that failed before the fix.
3. The page still loads from the local server and books, rejects and lists as before.
4. You report the real command output. Do not claim a test passed if you did not run it.

## Forbidden actions

- Never commit secrets: no API keys, tokens, passwords, `.env` files or real personal data.
- Never deploy to production or publish anything (no hosting upload, no `npm publish`, no GitHub release).
- Never run destructive commands: no `rm -rf`, `git reset --hard`, `git push --force`, `git clean -fd`, and do not delete files you did not create.
- Never change dependencies without human review: do not run `npm install <pkg>`, `pip install` or add a package or lockfile on your own; propose it and wait.
- Do not push to `main` or merge a pull request; a human reviews and approves every merge.
- Do not bind the dev server to `0.0.0.0` or any public interface.
