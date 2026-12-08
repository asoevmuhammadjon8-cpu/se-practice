// Runs the eight contract cases T1-T8 against the real modules, prints what they return and
// compares each line with the expected result from report.md section 5 (finding 1).
// Usage: node run-cases.mjs   (exit code 0 = all match, 1 = at least one mismatch)
import { createClass, book } from "./src/logic.js";
import { formatResult } from "./src/render.js";

// [name, spots, expected line] per step; every case starts from the seed state.
const cases = [
  ["T1", [["Asel", "2", "BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3"]]],
  ["T2", [["Timur", "4", "BOOKED | Booked 4 spots for Timur. 1 spot left. | left 1"]]],
  ["T3", [["Timur", "5", "REJECTED | Choose 1 to 4 spots. | left 5"]]],
  ["T4", [["", "1", "REJECTED | Enter a name of 2-30 letters. | left 5"]]],
  ["T5", [["Asel", "2.5", "REJECTED | Choose 1 to 4 spots. | left 5"]]],
  ["T6", [["Asel", "2", "BOOKED | Booked 2 spots for Asel. 3 spots left. | left 3"],
          ["Asel", "2", "REJECTED | Asel already has a booking. | left 3"]]],
  ["T7", [["Bek", "4", "BOOKED | Booked 4 spots for Bek. 1 spot left. | left 1"],
          ["Mira", "2", "REJECTED | Only 1 spot left. | left 1"]]],
  ["T8", [["<b>Ali</b>", "1", "REJECTED | Enter a name of 2-30 letters. | left 5"]]],
];

let mismatches = 0;
for (const [id, steps] of cases) {
  const state = createClass();
  for (const [name, spots, expected] of steps) {
    const got = formatResult(book(state, name, spots));
    const ok = got === expected;
    if (!ok) mismatches += 1;
    console.log(`${ok ? "MATCH   " : "MISMATCH"} ${id} ${JSON.stringify(name)}, ${JSON.stringify(spots)} -> ${got}`);
    if (!ok) console.log(`         expected: ${expected}`);
  }
  console.log(`         ${id} bookings: ${state.bookings.map((b) => `${b.name} ${b.spots}`).join(", ")}`);
}
console.log(mismatches === 0 ? "all steps match the expected results" : `${mismatches} step(s) differ`);
process.exitCode = mismatches === 0 ? 0 : 1;
