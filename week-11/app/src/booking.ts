// Smart Campus - one-room booking checker (Week 10 contract, AC1-AC6).
// Times are "HH:MM" strings on a single day. Fictional data only.

export type Booking = { start: string; end: string };

export type BookingRequest = {
  start: string;
  end: string;
  now: string;
  existing: Booking[];
  roomBlocked: boolean;
};

export const MAX_MINUTES = 120;
const DAY_START = 0;
const DAY_END = 24 * 60;

/** "HH:MM" -> minutes since midnight, or null if malformed. */
export function toMinutes(time: string): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec(time);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

/** AC4/AC5: half-open intervals [start, end). Touching ends do not overlap. */
export function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

/** Why a request is or is not bookable. Decided here, never by a model. */
export type ReasonCode = 'available' | 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap';

export const REASON_CODES: readonly ReasonCode[] = [
  'available',
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
];

/**
 * The same rules, in the same order, as Week 10's canBook - now with the reason.
 * AC1 start before end, inside the day, and after now
 * AC2 at most 120 minutes
 * AC3 a blocked room cannot be booked
 * AC4 no overlap with an existing booking
 * AC5 a booking may start exactly when another ends
 */
export function availabilityReason(request: BookingRequest): ReasonCode {
  const start = toMinutes(request.start);
  const end = toMinutes(request.end);
  const now = toMinutes(request.now);
  if (start === null || end === null || now === null) return 'invalid_time';
  if (start >= end || start < DAY_START || end > DAY_END) return 'invalid_time';
  if (start <= now) return 'past_time';
  if (end - start > MAX_MINUTES) return 'too_long';
  if (request.roomBlocked) return 'room_blocked';
  for (const b of request.existing) {
    const bs = toMinutes(b.start);
    const be = toMinutes(b.end);
    if (bs === null || be === null) continue;
    if (overlaps(start, end, bs, be)) return 'overlap';
  }
  return 'available';
}

/** AC6: a plain boolean. Behaviour unchanged from Week 10; the rules live in availabilityReason. */
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
