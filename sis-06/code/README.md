# ClassSpot - code-based version

Book 1-4 spots in the class "Boxing Basics, Saturday 10:00" (12 places). Plain HTML and JavaScript
modules, no framework and no dependencies.

| Part | File |
| --- | --- |
| Input validation (R1, R2) | `src/validate.js` |
| Core logic (R3-R5, state) | `src/logic.js` |
| User-facing output | `src/render.js` (page wiring in `src/app.js`) |

## Run it

Needs Node.js 18 or newer (only for the local web server and the case runner). From `sis-06/code/`:

```text
node run-cases.mjs
python3 -m http.server 8000
```

`node run-cases.mjs` runs the eight report cases T1-T8 against the real modules and prints each
result. The second command serves the folder; open http://localhost:8000/ in a browser (ES modules
do not load from `file://`). Stop the server with Ctrl+C. Reload the page to go back to the seed
state (Aigerim 4, Daniyar 3; nothing is saved).
