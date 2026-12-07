// Booking rules for the Smart Campus Room Availability Checker (AC1-AC5).
// Times are minutes after midnight for one day (0-1440). "now" is passed in so the rules
// can be tested with a fixed clock.

export interface Interval {
  start: number;
  end: number;
}

export const DAY_END = 1440;
export const MAX_DURATION = 120;

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function toHHMM(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly Interval[];
}): boolean {
  if (!(0 <= start && start < end && end <= DAY_END)) return false; // AC1: a real interval inside the day
  if (!(start > now)) return false; // AC1: not in the past
  if (end - start > MAX_DURATION) return false; // AC2
  if (blocked) return false; // AC3
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false; // AC4: touching endpoints are not an overlap
  }
  return true; // AC5: nothing above changes bookings
}

export function message(available: boolean, start: number, end: number): string {
  return available
    ? `Available: Room A-101 is free from ${toHHMM(start)} to ${toHHMM(end)}.`
    : `Unavailable: Room A-101 cannot be booked from ${toHHMM(start)} to ${toHHMM(end)}.`;
}
