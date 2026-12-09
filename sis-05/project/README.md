# ClassSpot - code-based version

Book 1-4 spots in the class "Boxing Basics, Saturday 10:00" (12 places). Plain HTML and JavaScript
modules, no framework and no dependencies.

| Part | File |
| --- | --- |
| Input validation (R1, R2) | `src/validate.js` |
| Core logic (R3-R5, state) | `src/logic.js` |
| User-facing output | `src/render.js` (page wiring in `src/app.js`) |

## Run it

Needs Node.js 18 or newer (only for the tests, the case runner and nothing else) and Python 3 (only
for the local web server). There are no dependencies, so there is nothing to install. From
`sis-05/project/`:

```text
npm test
node run-cases.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

`npm test` runs the automated tests in `tests/contract.test.js` (node:test, the eight cases T1-T8
and two state checks) and exits 1 if any fails or the file is missing. `node run-cases.mjs` prints
the same eight cases T1-T8 line by line. The third command serves the folder on this computer only;
open http://127.0.0.1:8000/ in a browser (ES modules do not load from `file://`). Stop the server
with Ctrl+C. Reload the page to go back to the seed state (Aigerim 4, Daniyar 3; nothing is saved).

`package.json` declares `"type": "module"`: without it Node 18 loads `src/*.js` as CommonJS and the
runner fails. Agent instructions are in `AGENTS.md`.
