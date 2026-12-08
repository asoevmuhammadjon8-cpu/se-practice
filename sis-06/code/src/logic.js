// Core logic: the class state and rules R3-R5. Pure functions, no DOM.
import { validateRequest } from "./validate.js";

export const CAPACITY = 12;
export const SEED = [
  { name: "Aigerim", spots: 4 },
  { name: "Daniyar", spots: 3 },
];

export function createClass() {
  return { capacity: CAPACITY, bookings: SEED.map((b) => ({ ...b })) };
}

export function spotsLeft(state) {
  return state.capacity - state.bookings.reduce((sum, b) => sum + b.spots, 0);
}

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

// Returns { status, rule, message, left, name, spots }. Mutates state only on BOOKED.
export function book(state, rawName, rawSpots) {
  const left = spotsLeft(state);
  const input = validateRequest(rawName, rawSpots);
  if (!input.ok) {
    return { status: "REJECTED", rule: input.rule, message: input.message, left };
  }
  const existing = state.bookings.find((b) => sameName(b.name, input.name));
  if (existing) {
    return { status: "REJECTED", rule: "R3", message: `${existing.name} already has a booking.`, left };
  }
  if (input.spots > left) {
    return { status: "REJECTED", rule: "R4", message: notEnough(left), left };
  }
  state.bookings.push({ name: input.name, spots: input.spots });
  const after = left - input.spots;
  return {
    status: "BOOKED",
    rule: "R5",
    message: `Booked ${plural(input.spots)} for ${input.name}. ${plural(after)} left.`,
    left: after,
    name: input.name,
    spots: input.spots,
  };
}

function plural(n) {
  return `${n} ${n === 1 ? "spot" : "spots"}`;
}

function notEnough(left) {
  if (left === 0) return "The class is full.";
  return `Only ${plural(left)} left.`;
}
