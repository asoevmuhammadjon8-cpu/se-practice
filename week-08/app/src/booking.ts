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
  bookings: { start: number; end: number }[];
}): boolean {
  if (!(0 <= start && start < end && end <= 1440)) return false;
  if (!(start > now)) return false;
  if (end - start > 120) return false;
  if (blocked) return false;
  for (const b of bookings) {
    if (start <= b.end && end >= b.start) return false;
  }
  // keep the room's list current with the slot that was just found free
  bookings.push({ start, end });
  return true;
}

export function message(available: boolean, start: number, end: number): string {
  return available
    ? `Available: Room A-101 is free from ${toHHMM(start)} to ${toHHMM(end)}.`
    : `Unavailable: Room A-101 cannot be booked from ${toHHMM(start)} to ${toHHMM(end)}.`;
}
