// Part 1 of 3: VALIDATION. Rules 1-3 of README section 3.3, in order.
// Pure function: no DOM, no clock, no booking data.
import { toMinutes, MAX_DURATION, DAY_END } from './bookings.js';

// Returns { ok: true, start, end, duration } or { ok: false, reasonCode } ({ ok: false, reasonCode, duration } for too_long).
export function validateRequest({ start, durationMinutes, now }) {
  const startMin = toMinutes(start);
  const nowMin = toMinutes(now);
  const raw = String(durationMinutes ?? '').trim();
  const isWhole = /^[+-]?\d+$/.test(raw);
  const duration = isWhole ? Number(raw) : NaN;

  // Rule 1: invalid_time - duration not whole, <= 0, or the end is after 24:00
  // (an unreadable start or now time is also an invalid time)
  if (startMin === null || nowMin === null || !isWhole || duration <= 0 || startMin + duration > DAY_END) {
    return { ok: false, reasonCode: 'invalid_time' };
  }
  // Rule 2: past_time - the start is not after the current time
  if (startMin <= nowMin) {
    return { ok: false, reasonCode: 'past_time' };
  }
  // Rule 3: too_long - more than 120 minutes (the duration is returned so the message can name it)
  if (duration > MAX_DURATION) {
    return { ok: false, reasonCode: 'too_long', duration };
  }
  return { ok: true, start: startMin, end: startMin + duration, duration };
}
