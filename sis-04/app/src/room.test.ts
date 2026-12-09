import { test, expect } from 'vitest';
import { checkRoom, message } from './booking';
import { filterRooms } from './filter';
import type { Room } from './rooms';

// Fixed clock 08:00 and a fixed catalog for these tests only.
const NOW = 480;
const catalog = (): Room[] => [
  { id: 'R8', name: 'Room 8', capacity: 8, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'R12', name: 'Room 12', capacity: 12, equipment: ['projector'], blocked: false, bookings: [] },
  { id: 'R20', name: 'Room 20', capacity: 20, equipment: ['projector', 'whiteboard', 'video-conference'], blocked: false, bookings: [{ start: 900, end: 960 }] },
  { id: 'RB', name: 'Blocked 30', capacity: 30, equipment: ['projector', 'whiteboard'], blocked: true, bookings: [] },
];
const req = (start: number, end: number) => ({ start, end, now: NOW });

test('F3 AC3: a blocked room with no bookings is never available (15:00-16:00)', () => {
  expect(checkRoom(catalog(), 'RB', req(900, 960))).toBe(false);
});

test('F5: the same 15:00-16:00 request is available in R8 and not in R20 (R20 has 15:00-16:00)', () => {
  const rooms = catalog();
  expect(checkRoom(rooms, 'R8', req(900, 960))).toBe(true);
  expect(checkRoom(rooms, 'R20', req(900, 960))).toBe(false);
});

test('F5: 10:00-11:00 is unavailable in R8 (its own booking) and available in R12', () => {
  const rooms = catalog();
  expect(checkRoom(rooms, 'R8', req(600, 660))).toBe(false);
  expect(checkRoom(rooms, 'R12', req(600, 660))).toBe(true);
});

test('F5: an unknown room id is not available', () => {
  expect(checkRoom(catalog(), 'Z-999', req(900, 960))).toBe(false);
});

test('B3 AC4: checkRoom on R8, 11:00-12:00 touching its 10:00-11:00 booking is available', () => {
  expect(checkRoom(catalog(), 'R8', req(660, 720))).toBe(true);
});

test('B4 AC4: checkRoom on R8, 10:30-11:30 overlapping its 10:00-11:00 booking is unavailable', () => {
  expect(checkRoom(catalog(), 'R8', req(630, 690))).toBe(false);
});

test('B1 AC2: checkRoom on R12, exactly 120 minutes (12:00-14:00) is available', () => {
  expect(checkRoom(catalog(), 'R12', req(720, 840))).toBe(true);
});

test('B2 AC2: checkRoom on R12, 121 minutes (12:00-14:01) is unavailable', () => {
  expect(checkRoom(catalog(), 'R12', req(720, 841))).toBe(false);
});

test('AC1: checkRoom rejects a request in the past (07:00-07:30) even in a free room', () => {
  expect(checkRoom(catalog(), 'R12', req(420, 450))).toBe(false);
});

test('AC5: checkRoom does not change any room or booking in the catalog', () => {
  const rooms = catalog();
  const before = structuredClone(rooms);
  expect(checkRoom(rooms, 'R8', req(660, 720))).toBe(true);
  expect(checkRoom(rooms, 'R20', req(900, 960))).toBe(false);
  expect(rooms).toEqual(before);
});

test('INT F1 F2 F3 F5: filter 10 people + projector, then check 15:00-16:00 on each room returned', () => {
  const rooms = catalog();
  const shown = filterRooms(rooms, { attendees: 10, equipment: ['projector'] });
  expect(shown.map((r) => r.id)).toEqual(['R12', 'R20', 'RB']);
  const available = shown.filter((r) => checkRoom(rooms, r.id, req(900, 960))).map((r) => r.id);
  expect(available).toEqual(['R12']);
});

test('AC6: the feedback names the chosen room (no hard-coded Room A-101)', () => {
  expect(message(false, 'Room 20', 900, 960)).toBe('Unavailable: Room 20 cannot be booked from 15:00 to 16:00.');
  expect(message(true, 'Room 8', 660, 720)).toBe('Available: Room 8 is free from 11:00 to 12:00.');
});
