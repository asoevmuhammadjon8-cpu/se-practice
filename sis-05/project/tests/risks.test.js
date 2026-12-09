// Regression tests for risks fixed in SIS 05 (the test name starts with the risk ID).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createClass, book } from "../src/logic.js";
import { formatResult } from "../src/render.js";

test("R2 'İsa' then 'isa' is one person: the second booking is rejected", () => {
  const state = createClass();
  assert.match(formatResult(book(state, "İsa", "1")), /^BOOKED /);
  assert.equal(formatResult(book(state, "isa", "1")), "REJECTED | İsa already has a booking. | left 4");
  assert.equal(state.bookings.length, 3);
});

test("R2 'isa' then 'İSA' is one person too", () => {
  const state = createClass();
  book(state, "isa", "1");
  assert.equal(formatResult(book(state, "İSA", "2")), "REJECTED | isa already has a booking. | left 4");
});

test("R2 the fix does not merge different names: 'Żaneta' and 'Zaneta' both book", () => {
  const state = createClass();
  assert.match(formatResult(book(state, "Żaneta", "1")), /^BOOKED /);
  assert.match(formatResult(book(state, "Zaneta", "1")), /^BOOKED /);
});

test("R2 plain case-insensitive matching still holds: 'ASEL' after 'Asel' is rejected", () => {
  const state = createClass();
  book(state, "Asel", "2");
  assert.equal(formatResult(book(state, "ASEL", "1")), "REJECTED | Asel already has a booking. | left 3");
});
