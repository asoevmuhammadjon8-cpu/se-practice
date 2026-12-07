// Availability rules for the Smart Campus Room Availability Checker (AC1-AC5).
// Pure module: no React, no I/O, and the room passed in is never changed.
// Times are "HH:MM" strings for one day; "now" is passed in so the rule can be tested.

export interface Booking {
  id: string;
  start: string;
  end: string;
}

export interface Room {
  name: string;
  blocked: boolean;
  bookings: Booking[];
}

export interface Result {
  available: boolean;
  message: string;
}

export const MAX_DURATION_MINUTES = 120;

// Kept with its original (lenient) behaviour for compatibility; canBook uses parseTime.
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

// Strict "HH:MM" (00:00-23:59) to minutes since midnight, or null if malformed (R2).
export function parseTime(time: string): number | null {
  const match = TIME_PATTERN.exec(time);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function checkAvailability(room: Room, start: string, end: string, now: string): Result {
  const s = parseTime(start);
  const e = parseTime(end);
  const n = parseTime(now);

  // R2 / AC1 - an empty or malformed time is never Available
  if (s === null || e === null || n === null) {
    return { available: false, message: 'Unavailable: enter times as HH:MM (00:00–23:59).' };
  }
  // AC1
  if (s >= e) {
    return { available: false, message: 'Unavailable: the start time must be before the end time.' };
  }
  if (s < n) {
    return { available: false, message: 'Unavailable: the requested time is in the past.' };
  }
  // AC2
  if (e - s > MAX_DURATION_MINUTES) {
    return { available: false, message: 'Unavailable: a booking can last at most 120 minutes.' };
  }
  // AC3
  if (room.blocked) {
    return { available: false, message: `Unavailable: ${room.name} is blocked.` };
  }
  // AC4 - touching at an endpoint is allowed (BUG-A fix: strict < and >)
  for (const b of room.bookings) {
    if (s < toMinutes(b.end) && e > toMinutes(b.start)) {
      return { available: false, message: `Unavailable: overlaps booking ${b.id} (${b.start}-${b.end}).` };
    }
  }
  // AC5 - nothing above changes room.bookings (BUG-B fix: no push on success)
  return { available: true, message: `Available: ${room.name} is free from ${start} to ${end}.` };
}
