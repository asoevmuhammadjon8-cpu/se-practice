// Wiring for the page: reads the form, calls the logic, renders the output.
import { createClass, book, spotsLeft } from "./logic.js";
import { showResult, showBookings } from "./render.js";

const state = createClass();
const form = document.getElementById("booking-form");
const result = document.getElementById("result");
const list = document.getElementById("bookings");
const left = document.getElementById("left");

showBookings(list, left, state, spotsLeft(state));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const outcome = book(state, form.elements.name.value, form.elements.spots.value);
  showResult(result, outcome);
  showBookings(list, left, state, outcome.left);
});
