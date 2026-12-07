import type { Room } from './booking';

// Fictional data only (no real rooms, timetables or people).
export const room: Room = {
  name: 'Room A-101',
  blocked: false,
  bookings: [
    { id: 'B1', start: '10:00', end: '11:00' },
    { id: 'B2', start: '13:00', end: '14:00' },
  ],
};
