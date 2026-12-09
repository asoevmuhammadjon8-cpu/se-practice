import type { Interval } from './booking';

// Fictional data only: one room, two bookings today (10:00-11:00 and 13:00-14:00).
export const ROOM_NAME = 'Room A-101';
export const ROOM_BLOCKED = false;
export const bookings: Interval[] = [
  { start: 600, end: 660 },
  { start: 780, end: 840 },
];
