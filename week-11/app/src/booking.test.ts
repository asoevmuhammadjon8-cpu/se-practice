import { describe, test, expect } from 'vitest';
import { canBook, toMinutes, overlaps } from './booking';

const base = {
  now: '09:00',
  existing: [{ start: '10:00', end: '11:00' }],
  roomBlocked: false,
};

describe('canBook - Week 10 acceptance criteria', () => {
  test('AC1: start after end is rejected', () => {
    expect(canBook({ ...base, start: '12:30', end: '12:00' })).toBe(false);
  });

  test('AC1: start equal to end is rejected', () => {
    expect(canBook({ ...base, start: '12:00', end: '12:00' })).toBe(false);
  });

  test('AC1: a start in the past is rejected', () => {
    expect(canBook({ ...base, start: '08:00', end: '08:30' })).toBe(false);
  });

  test('AC1: a start exactly at now is rejected', () => {
    expect(canBook({ ...base, start: '09:00', end: '09:30' })).toBe(false);
  });

  test('AC1: malformed times are rejected', () => {
    expect(canBook({ ...base, start: '9am', end: '10:00' })).toBe(false);
    expect(canBook({ ...base, start: '25:00', end: '26:00' })).toBe(false);
  });

  test('AC2: exactly 120 minutes is allowed', () => {
    expect(canBook({ ...base, start: '12:00', end: '14:00' })).toBe(true);
  });

  test('AC2: 121 minutes is rejected', () => {
    expect(canBook({ ...base, start: '12:00', end: '14:01' })).toBe(false);
  });

  test('AC3: a blocked room cannot be booked', () => {
    expect(canBook({ ...base, roomBlocked: true, start: '12:00', end: '13:00' })).toBe(false);
  });

  test('AC4: overlapping an existing booking is rejected', () => {
    expect(canBook({ ...base, start: '10:30', end: '11:30' })).toBe(false);
  });

  test('AC4: a request containing an existing booking is rejected', () => {
    expect(canBook({ ...base, start: '09:30', end: '11:30' })).toBe(false);
  });

  test('AC5: starting exactly when a booking ends is allowed', () => {
    expect(canBook({ ...base, start: '11:00', end: '12:00' })).toBe(true);
  });

  test('AC5: ending exactly when a booking starts is allowed', () => {
    expect(canBook({ ...base, start: '09:30', end: '10:00' })).toBe(true);
  });

  test('AC6: a free, valid slot returns true', () => {
    expect(canBook({ ...base, existing: [], start: '13:00', end: '14:00' })).toBe(true);
  });
});

describe('helpers', () => {
  test('toMinutes parses HH:MM', () => {
    expect(toMinutes('10:30')).toBe(630);
    expect(toMinutes('1:30')).toBeNull();
  });

  test('overlaps uses half-open intervals', () => {
    expect(overlaps(600, 660, 660, 720)).toBe(false);
    expect(overlaps(600, 661, 660, 720)).toBe(true);
  });
});
