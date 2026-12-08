# Week 01 — Manual solution (marks statistics)

`marks.py` reads a comma-separated list of marks from the console and prints the
number of valid marks, average (2 decimals), highest, lowest and pass rate (1 decimal).

- valid mark = number from 0 to 100 inclusive; anything else is ignored (no crash)
- pass = mark >= 50
- no valid marks -> prints `No valid marks.` instead of statistics

## Run

```bash
python marks.py
# Enter marks separated by commas: 85, 23, 45, 90, 92
```

Requires Python 3.8+ (uses the `:=` operator). Standard library only.

## Test results (all four cases pass)

| Case | Input | Output |
| --- | --- | --- |
| A | `85, 23, 45, 90, 92` | valid 5 · avg 67.00 · high 92 · low 23 · pass 60.0% |
| B | `88, 47, -5, 101, abc, 73, 50, , 100` | valid 5 · avg 71.60 · high 100 · low 47 · pass 80.0% |
| C | `10, 20, 30` | valid 3 · avg 20.00 · high 30 · low 10 · pass 0.0% |
| D | `abc, , xyz` | `No valid marks.` |

Extra checks: empty input -> `No valid marks.`; `nan, inf, 50` -> only `50` is counted
(NaN and infinity fail the 0–100 range check).
