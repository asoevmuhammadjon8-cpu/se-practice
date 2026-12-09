// Part 2 of 3: AVAILABILITY CALCULATION. Rules 4-6 of README section 3.3.
// Deterministic: same input -> same output. Reads the bookings, never writes them.
import { BOOKINGS, ROOM, MAX_DURATION, toMinutes, toHHMM } from './bookings.js';
import { validateRequest } from './validate.js';

const MESSAGES = {
  invalid_time: () => 'Enter a valid start time and a duration from 1 to 120 minutes that ends by 24:00.',
  past_time: () => 'Choose a start time later than now.',
  too_long: (v) => `${v.duration} minutes is too long: a booking can last at most ${MAX_DURATION} minutes. `
    + `Choose ${MAX_DURATION} minutes or less, or split the booking.`,
  room_blocked: () => `${ROOM} is blocked.`,
  overlap: (b) => `Overlaps the booking ${b.id} ${b.start}-${b.end}.`,
  available: (s, e) => `${ROOM} is available ${toHHMM(s)}-${toHHMM(e)}.`,
};

// Input: { start, durationMinutes, roomBlocked ('yes'|'no'|boolean), now }, bookings (default: fixed list)
// Output: { isAvailable, reasonCode, message }
export function checkAvailability(request, bookings = BOOKINGS) {
  const v = validateRequest(request);
  if (!v.ok) {
    return { isAvailable: false, reasonCode: v.reasonCode, message: MESSAGES[v.reasonCode](v) };
  }
  const blocked = request.roomBlocked === true || String(request.roomBlocked).toLowerCase() === 'yes';
  // Rule 4: room_blocked
  if (blocked) {
    return { isAvailable: false, reasonCode: 'room_blocked', message: MESSAGES.room_blocked() };
  }
  // Rule 5: overlap - start < booking.end and end > booking.start (touching is not overlapping)
  const hit = bookings.find((b) => v.start < toMinutes(b.end) && v.end > toMinutes(b.start));
  if (hit) {
    return { isAvailable: false, reasonCode: 'overlap', message: MESSAGES.overlap(hit) };
  }
  // Rule 6: available
  return { isAvailable: true, reasonCode: 'available', message: MESSAGES.available(v.start, v.end) };
}
