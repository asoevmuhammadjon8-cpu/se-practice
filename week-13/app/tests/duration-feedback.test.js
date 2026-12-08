// Regression tests for Issue #13 (the 121-minute message of Issue #12). Run: npm test
// C2 and C3 of the Week 13 README section 3.4: now 09:00, room not blocked, bookings B1 and B2.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkAvailability } from '../src/availability.js';
import { BOOKINGS } from '../src/bookings.js';

const run = (start, durationMinutes) =>
  checkAvailability({ start, durationMinutes, now: '09:00', roomBlocked: 'no' });

test('C3: 121 minutes is too_long and says the limit', () => {
  const result = run('11:30', 121);
  assert.equal(result.reasonCode, 'too_long');
  assert.equal(result.isAvailable, false);
  assert.equal(result.message,
    '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.');
  assert.match(result.message, /\b120 minutes\b/); // the limit
  assert.match(result.message, /^121 minutes\b/); // what was entered
});

test('C3: the message names the duration that was typed, not a fixed number', () => {
  assert.match(run('11:30', 150).message, /^150 minutes is too long/);
  assert.equal(run('11:30', '121').reasonCode, 'too_long'); // the form sends text
});

test('C2: 120 minutes, the limit, is still available (ends 13:30)', () => {
  const result = run('11:30', 120);
  assert.equal(result.reasonCode, 'available');
  assert.equal(result.isAvailable, true);
  assert.equal(result.message, 'Room A-101 is available 11:30-13:30.');
});

test('C7: bookings unchanged after the C2 and C3 checks', () => {
  assert.deepEqual(BOOKINGS.map((b) => `${b.id} ${b.start}-${b.end}`), ['B1 10:00-11:00', 'B2 14:00-15:00']);
});
