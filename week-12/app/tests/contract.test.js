// T1-T8 of the Week 12 contract (README section 3.5), plus edge cases. Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkAvailability } from '../src/availability.js';
import { validateRequest } from '../src/validate.js';
import { BOOKINGS } from '../src/bookings.js';

const base = { now: '09:00', roomBlocked: 'no' };
const run = (start, durationMinutes, extra = {}) => checkAvailability({ ...base, start, durationMinutes, ...extra });
const snapshot = JSON.stringify(BOOKINGS);

const cases = [
  ['T1 valid free interval', run('11:30', 60), true, 'available'],
  ['T2 overlap with B1', run('10:30', 60), false, 'overlap'],
  ['T3 blocked room', run('11:30', 60, { roomBlocked: 'yes' }), false, 'room_blocked'],
  ['T4 duration 0', run('11:30', 0), false, 'invalid_time'],
  ['T5 duration 121', run('11:30', 121), false, 'too_long'],
  ['T6 past start', run('08:00', 30), false, 'past_time'],
  ['T7 adjacent to B2', run('13:00', 60), true, 'available'],
];
for (const [name, result, isAvailable, reasonCode] of cases) {
  test(name, () => {
    assert.equal(result.reasonCode, reasonCode);
    assert.equal(result.isAvailable, isAvailable);
    assert.ok(result.message.length > 0);
  });
}

test('T8 bookings unchanged after T1-T7', () => {
  assert.equal(JSON.stringify(BOOKINGS), snapshot);
  assert.deepEqual(BOOKINGS.map((b) => `${b.id} ${b.start}-${b.end}`), ['B1 10:00-11:00', 'B2 14:00-15:00']);
  assert.ok(Object.isFrozen(BOOKINGS));
});

test('rule order: invalid_time before past_time (08:00, 0 min)', () => {
  assert.equal(run('08:00', 0).reasonCode, 'invalid_time');
});
test('rule order: past_time before too_long (08:00, 121 min)', () => {
  assert.equal(run('08:00', 121).reasonCode, 'past_time');
});
test('rule order: too_long before room_blocked', () => {
  assert.equal(run('11:30', 121, { roomBlocked: 'yes' }).reasonCode, 'too_long');
});
test('rule order: room_blocked before overlap', () => {
  assert.equal(run('10:30', 60, { roomBlocked: 'yes' }).reasonCode, 'room_blocked');
});
test('hostile or malformed durations are invalid_time', () => {
  for (const d of ['abc', '-5', '1.5', '', '<img src=x onerror=alert(1)>']) {
    assert.equal(run('11:30', d).reasonCode, 'invalid_time', d);
  }
});
test('end after 24:00 is invalid_time, ending exactly 24:00 is allowed', () => {
  assert.equal(run('23:30', 60).reasonCode, 'invalid_time');
  assert.equal(run('23:00', 60).reasonCode, 'available');
});
test('start equal to now is past_time', () => {
  assert.equal(run('09:00', 30).reasonCode, 'past_time');
});
test('ending exactly when B1 starts is not an overlap', () => {
  assert.equal(run('09:30', 30).reasonCode, 'available');
});
test('validateRequest is pure and returns minutes', () => {
  assert.deepEqual(validateRequest({ start: '11:30', durationMinutes: '60', now: '09:00' }),
    { ok: true, start: 690, end: 750, duration: 60 });
});
