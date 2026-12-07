import { describe, it, expect } from 'vitest';
import { canBook, type BookingRequest } from './booking';

// Fresh fixture on every call: default now = 540, blocked = false,
// bookings = [{ start: 600, end: 660 }]. Each call builds new objects, so no state is shared.
function makeRequest(overrides: Partial<BookingRequest> = {}): BookingRequest {
  return {
    start: 660,
    end: 720,
    now: 540,
    blocked: false,
    bookings: [{ start: 600, end: 660 }],
    ...overrides,
  };
}

describe('AC1: interval must satisfy 0 <= start < end <= 1440 and start > now', () => {
  it('T02 (AC1): rejects a start equal to the current time', () => {
    expect(canBook(makeRequest({ start: 540, end: 570 }))).toBe(false);
  });

  it('T03 (AC1): rejects zero duration', () => {
    expect(canBook(makeRequest({ start: 720, end: 720 }))).toBe(false);
  });

  it('T04 (AC1): rejects a reversed interval', () => {
    expect(canBook(makeRequest({ start: 750, end: 720 }))).toBe(false);
  });

  it('T05 (AC1): rejects an end past 1440', () => {
    expect(canBook(makeRequest({ start: 1380, end: 1441 }))).toBe(false);
  });

  it('X1 (AC1): accepts an end exactly at 1440', () => {
    expect(canBook(makeRequest({ start: 1380, end: 1440 }))).toBe(true);
  });
});

describe('AC2: bookings longer than 120 minutes are rejected', () => {
  it('T06 (AC2): accepts exactly 120 minutes', () => {
    expect(canBook(makeRequest({ start: 720, end: 840 }))).toBe(true);
  });

  it('T07 (AC2): rejects 121 minutes', () => {
    expect(canBook(makeRequest({ start: 720, end: 841 }))).toBe(false);
  });
});

describe('AC3: a blocked room is rejected', () => {
  it('T13 (AC3): rejects a valid touching request when the room is blocked', () => {
    expect(canBook(makeRequest({ start: 660, end: 720, blocked: true }))).toBe(false);
  });
});

describe('AC4: overlapping bookings are rejected; touching endpoints are allowed', () => {
  it('T01 (AC4): accepts a request that starts where a booking ends', () => {
    expect(canBook(makeRequest({ start: 660, end: 720 }))).toBe(true);
  });

  it('T08 (AC4): accepts a request that ends where a booking starts', () => {
    expect(canBook(makeRequest({ start: 570, end: 600 }))).toBe(true);
  });

  it('T09 (AC4): rejects a partial overlap at the start of a booking', () => {
    expect(canBook(makeRequest({ start: 630, end: 690 }))).toBe(false);
  });

  it('T10 (AC4): rejects a request that contains a booking', () => {
    expect(canBook(makeRequest({ start: 570, end: 690 }))).toBe(false);
  });

  it('T11 (AC4): rejects a request inside a booking', () => {
    expect(canBook(makeRequest({ start: 615, end: 645 }))).toBe(false);
  });

  it('T12 (AC4): rejects an identical interval', () => {
    expect(canBook(makeRequest({ start: 600, end: 660 }))).toBe(false);
  });

  it('T14 (AC4): accepts an overlapping request when there are no bookings', () => {
    expect(canBook(makeRequest({ start: 630, end: 690, bookings: [] }))).toBe(true);
  });

  it('X2 (AC4): accepts a request touching two bookings at both ends', () => {
    expect(
      canBook(
        makeRequest({
          start: 660,
          end: 720,
          bookings: [
            { start: 600, end: 660 },
            { start: 720, end: 780 },
          ],
        }),
      ),
    ).toBe(true);
  });
});

describe('AC5: an Available decision leaves the booking data unchanged', () => {
  it('returns Available for a valid request and does not change bookings', () => {
    const request = makeRequest({ start: 660, end: 720 });
    const before = structuredClone(request.bookings);

    expect(canBook(request)).toBe(true);
    expect(request.bookings).toStrictEqual(before);
  });
});
