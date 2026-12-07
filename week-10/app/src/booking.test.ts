import { describe, test, expect } from 'vitest';
import { canBook, type Room } from './booking';

function freshRoom(): Room {
  return {
    name: 'Room A-101',
    blocked: false,
    bookings: [
      { id: 'B1', start: '10:00', end: '11:00' },
      { id: 'B2', start: '13:00', end: '14:00' },
    ],
  };
}

const NOW = '08:00';

describe('canBook - AC1-AC5', () => {
  test('AC1: rejects start equal to end', () => {
    expect(canBook(freshRoom(), '09:00', '09:00', NOW).available).toBe(false);
  });

  test('AC1: rejects a reversed interval', () => {
    expect(canBook(freshRoom(), '12:00', '11:30', NOW).available).toBe(false);
  });

  test('AC1: rejects a request in the past', () => {
    expect(canBook(freshRoom(), '07:00', '07:30', NOW).available).toBe(false);
  });

  test('AC2: allows exactly 120 minutes', () => {
    expect(canBook(freshRoom(), '15:00', '17:00', NOW).available).toBe(true);
  });

  test('AC2: rejects 121 minutes', () => {
    expect(canBook(freshRoom(), '15:00', '17:01', NOW).available).toBe(false);
  });

  test('AC3: rejects a blocked room', () => {
    const room = { ...freshRoom(), blocked: true };
    expect(canBook(room, '15:00', '16:00', NOW).available).toBe(false);
  });

  test('AC4: rejects an overlap with B1', () => {
    expect(canBook(freshRoom(), '10:30', '11:30', NOW).available).toBe(false);
  });

  test('AC4: allows a request that touches B1 at its end (BUG-A)', () => {
    expect(canBook(freshRoom(), '11:00', '12:00', NOW).available).toBe(true);
  });

  test('AC4: allows a request that touches B2 at its start', () => {
    expect(canBook(freshRoom(), '12:00', '13:00', NOW).available).toBe(true);
  });

  test('AC5: an available check leaves the bookings unchanged (BUG-B)', () => {
    const room = freshRoom();
    const before = JSON.stringify(room);
    const result = canBook(room, '15:00', '16:00', NOW);
    expect(result.available).toBe(true);
    expect(result.message).toMatch(/^Available/);
    expect(JSON.stringify(room)).toBe(before);
  });

  test('AC5: an unavailable check leaves the bookings unchanged', () => {
    const room = freshRoom();
    const before = JSON.stringify(room);
    expect(canBook(room, '10:30', '11:30', NOW).message).toMatch(/^Unavailable/);
    expect(JSON.stringify(room)).toBe(before);
  });
  test('R2 AC1: an empty or malformed time is rejected, never reported as Available', () => {
    expect(canBook(freshRoom(), '', '', NOW).available).toBe(false);
    expect(canBook(freshRoom(), '10:30', '', NOW).available).toBe(false);
    expect(canBook(freshRoom(), '25:00', '26:00', NOW).available).toBe(false);
    expect(canBook(freshRoom(), '9:5', '9:30', NOW).available).toBe(false);
  });
});
