// Booking rules for the Smart Campus Room Availability Checker (AC1-AC5).
// The logic lives in the pure module ./availability; this file keeps the existing import path
// and the existing canBook(room, start, end, now) signature.
import { checkAvailability, type Room, type Result } from './availability';

export type { Booking, Room, Result } from './availability';
export { MAX_DURATION_MINUTES, toMinutes } from './availability';

export function canBook(room: Room, start: string, end: string, now: string): Result {
  return checkAvailability(room, start, end, now);
}
