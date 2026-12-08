// Runs the eight contract cases T1-T8 against the real modules and prints what they return.
// Usage: node run-cases.mjs
import { createClass, book } from "./src/logic.js";
import { formatResult } from "./src/render.js";

const cases = [
  ["T1", [["Asel", "2"]]],
  ["T2", [["Timur", "4"]]],
  ["T3", [["Timur", "5"]]],
  ["T4", [["", "1"]]],
  ["T5", [["Asel", "2.5"]]],
  ["T6", [["Asel", "2"], ["Asel", "2"]]],
  ["T7", [["Bek", "4"], ["Mira", "2"]]],
  ["T8", [["<b>Ali</b>", "1"]]],
];

for (const [id, steps] of cases) {
  const state = createClass(); // every case starts from the seed state
  for (const [name, spots] of steps) {
    const out = book(state, name, spots);
    console.log(`${id} ${JSON.stringify(name)}, ${JSON.stringify(spots)} -> ${formatResult(out)}`);
  }
  console.log(`${id} bookings: ${state.bookings.map((b) => `${b.name} ${b.spots}`).join(", ")}`);
}
