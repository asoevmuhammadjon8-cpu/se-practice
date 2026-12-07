import { describe, test, expect } from 'vitest';
import { canBook, type BookingRequest, type Interval } from './booking';

// Final suite (Practice #07). First version: suites/first/booking.test.ts (Claude Haiku 5.5),
// reviewed in lab-report section 5 and improved in section 6.2.
//
// Default fixture, fresh in every test: now = 540 (09:00), blocked = false,
// bookings = [{ start: 600, end: 660 }] (10:00-11:00). Every expected value comes from
// AC1-AC4 in the plan (lab-report section 3), never from the code.

const defaultBookings = (): Interval[] => [{ start: 600, end: 660 }];

// start and end are required, so no test can silently fall back to a default interval.
function req(start: number, end: number, changes: Partial<BookingRequest> = {}): BookingRequest {
  return { start, end, now: 540, blocked: false, bookings: defaultBookings(), ...changes };
}

describe('AC1: 0 <= start < end <= 1440 and start after now', () => {
  test('T02 AC1: a request starting exactly now (540-570) is rejected', () => {
    expect(canBook(req(540, 570))).toBe(false);
  });

  test('T03 AC1: zero duration (720-720) is rejected', () => {
    expect(canBook(req(720, 720))).toBe(false);
  });

  test('T04 AC1: a reversed interval (750-720) is rejected', () => {
    expect(canBook(req(750, 720))).toBe(false);
  });

  test('T05 AC1: an end past the end of the day (1380-1441) is rejected', () => {
    expect(canBook(req(1380, 1441))).toBe(false);
  });

  test('X1 AC1: an end exactly at 24:00 (1380-1440) is allowed', () => {
    expect(canBook(req(1380, 1440))).toBe(true);
  });

  test('B1 AC1: the first minute after now (541-600) is allowed', () => {
    expect(canBook(req(541, 600))).toBe(true);
  });

  test('B2 AC1: a one-minute booking (720-721) is allowed', () => {
    expect(canBook(req(720, 721))).toBe(true);
  });
});

describe('AC2: longer than 120 minutes is rejected', () => {
  test('T06 AC2: exactly 120 minutes (720-840) is allowed', () => {
    expect(canBook(req(720, 840))).toBe(true);
  });

  test('T07 AC2: 121 minutes (720-841) is rejected', () => {
    expect(canBook(req(720, 841))).toBe(false);
  });
});

describe('AC3: a blocked room is rejected', () => {
  test('T13 AC3: the touching request 660-720 is rejected when blocked', () => {
    expect(canBook(req(660, 720, { blocked: true }))).toBe(false);
  });
});

describe('AC4: overlaps are rejected, touching endpoints are allowed', () => {
  test('T01 AC4: touching after the booking (660-720) is allowed', () => {
    expect(canBook(req(660, 720))).toBe(true);
  });

  test('T08 AC4: touching before the booking (570-600) is allowed', () => {
    expect(canBook(req(570, 600))).toBe(true);
  });

  test('T09 AC4: a partial overlap (630-690) is rejected', () => {
    expect(canBook(req(630, 690))).toBe(false);
  });

  test('T10 AC4: a request containing the booking (570-690) is rejected', () => {
    expect(canBook(req(570, 690))).toBe(false);
  });

  test('T11 AC4: a request inside the booking (615-645) is rejected', () => {
    expect(canBook(req(615, 645))).toBe(false);
  });

  test('T12 AC4: the identical interval (600-660) is rejected', () => {
    expect(canBook(req(600, 660))).toBe(false);
  });

  test('T14 AC4: 630-690 is allowed when there are no bookings', () => {
    expect(canBook(req(630, 690, { bookings: [] }))).toBe(true);
  });

  test('X2 AC4: 660-720 touching two bookings (600-660 and 720-780) is allowed', () => {
    const bookings = [{ start: 600, end: 660 }, { start: 720, end: 780 }];
    expect(canBook(req(660, 720, { bookings }))).toBe(true);
  });

  test('B4 AC4: 700-740 overlapping only the second booking (720-780) is rejected', () => {
    const bookings = [{ start: 600, end: 660 }, { start: 720, end: 780 }];
    expect(canBook(req(700, 740, { bookings }))).toBe(false);
  });
});

describe('AC5: deciding never changes the existing bookings', () => {
  test('AC5 AC5: an Available request (660-720) leaves two unsorted bookings unchanged', () => {
    const bookings = [{ start: 720, end: 780 }, { start: 600, end: 660 }];
    const before = structuredClone(bookings);
    expect(canBook(req(660, 720, { bookings }))).toBe(true);
    expect(bookings).toStrictEqual(before);
  });

  test('B5 AC5: a rejected request (630-690) also leaves the bookings unchanged', () => {
    const bookings = defaultBookings();
    const before = JSON.stringify(bookings);
    expect(canBook(req(630, 690, { bookings }))).toBe(false);
    expect(JSON.stringify(bookings)).toBe(before);
  });
});
