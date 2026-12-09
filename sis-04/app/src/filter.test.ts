import { test, expect } from 'vitest';
import { filterRooms } from './filter';
import type { Room } from './rooms';

// A fixed catalog for these tests only, so a change to the demo ROOMS cannot change a result.
const catalog = (): Room[] => [
  { id: 'R8', name: 'Room 8', capacity: 8, equipment: ['projector', 'whiteboard'], blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'R12', name: 'Room 12', capacity: 12, equipment: ['projector'], blocked: false, bookings: [] },
  { id: 'R20', name: 'Room 20', capacity: 20, equipment: ['projector', 'whiteboard', 'video-conference'], blocked: false, bookings: [{ start: 900, end: 960 }] },
  { id: 'RB', name: 'Blocked 30', capacity: 30, equipment: ['projector', 'whiteboard'], blocked: true, bookings: [] },
];
const ids = (rooms: Room[]) => rooms.map((r) => r.id);

test('F1: 12 attendees keeps only rooms with capacity >= 12', () => {
  expect(ids(filterRooms(catalog(), { attendees: 12, equipment: [] }))).toEqual(['R12', 'R20', 'RB']);
});

test('B5 F1: capacity exactly equal to attendees (8 of 8) is included', () => {
  expect(ids(filterRooms(catalog(), { attendees: 8, equipment: [] }))).toContain('R8');
});

test('B6 F1: capacity one below attendees (8 for 9) is excluded', () => {
  expect(ids(filterRooms(catalog(), { attendees: 9, equipment: [] }))).not.toContain('R8');
});

test('F2: projector + whiteboard needs ALL items, so the projector-only room is out', () => {
  expect(ids(filterRooms(catalog(), { attendees: 1, equipment: ['projector', 'whiteboard'] }))).toEqual(['R8', 'R20', 'RB']);
});

test('F2: no selected equipment does not filter by equipment', () => {
  expect(ids(filterRooms(catalog(), { attendees: 1, equipment: [] }))).toEqual(['R8', 'R12', 'R20', 'RB']);
});

test('F4: 50 attendees matches no room and returns an empty list', () => {
  expect(filterRooms(catalog(), { attendees: 50, equipment: [] })).toEqual([]);
});

test('F4: equipment no room has (microphone) returns an empty list', () => {
  expect(filterRooms(catalog(), { attendees: 1, equipment: ['microphone'] })).toEqual([]);
});

test('F1 AC5: filtering does not change the catalog it was given', () => {
  const rooms = catalog();
  const before = structuredClone(rooms);
  filterRooms(rooms, { attendees: 12, equipment: ['projector'] });
  expect(rooms).toEqual(before);
});
