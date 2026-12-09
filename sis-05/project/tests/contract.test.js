// Automated contract tests (node:test). R1: before this file the project had no automated test,
// so `node --test` passed with 0 tests and `npm test` did not exist. Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { createClass, book } from "../src/logic.js";
import { formatResult } from "../src/render.js";

// [case, [[name, spots, expected line], ...]] - the same eight cases as run-cases.mjs (T1-T8).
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

for (const [id, steps] of cases) {
  test(`R1 contract ${id}`, () => {
    const state = createClass();
    for (const [name, spots, expected] of steps) {
      assert.equal(formatResult(book(state, name, spots)), expected);
    }
  });
}

test("R1 a rejected request leaves the seed bookings unchanged", () => {
  const state = createClass();
  book(state, "Timur", "5");
  book(state, "", "1");
  assert.deepEqual(state.bookings, [{ name: "Aigerim", spots: 4 }, { name: "Daniyar", spots: 3 }]);
});

test("R1 the class can be filled exactly to 12 and then reports full", () => {
  const state = createClass(); // 7 of 12 taken
  assert.match(formatResult(book(state, "Bek", "4")), /^BOOKED .* left 1$/);
  assert.match(formatResult(book(state, "Mira", "1")), /^BOOKED .* left 0$/);
  assert.equal(formatResult(book(state, "Dana", "1")), "REJECTED | The class is full. | left 0");
});
