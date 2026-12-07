import { describe, test, expect } from 'vitest';
import { availabilityReason, canBook, type BookingRequest } from './booking';
import {
  explainAvailability,
  fallbackExplanation,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

const ROOM = 'Room 301 (Main building)';
const base: Omit<BookingRequest, 'start' | 'end'> = {
  now: '09:00',
  existing: [{ start: '10:00', end: '11:00' }],
  roomBlocked: false,
};

/** Build the explain input exactly as the page does: the decision comes from the checker. */
function inputFor(request: BookingRequest, roomLabel = ROOM): ExplainInput {
  return {
    roomLabel,
    start: request.start,
    end: request.end,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

/** A fake adapter that counts its calls, to prove rejection happens before it. */
function countingAdapter() {
  const adapter = {
    name: 'fake-counting',
    calls: 0,
    async explain() {
      adapter.calls += 1;
      return { explanation: 'Available.' };
    },
  };
  return adapter;
}

const hangingAdapter: ExplainAdapter = {
  name: 'fake-hanging',
  explain: () => new Promise(() => {}),
};

const throwingAdapter: ExplainAdapter = {
  name: 'fake-throwing',
  explain: async () => {
    throw new Error('503 Service Unavailable');
  },
};

describe('Explain availability - E1-E9', () => {
  test('E1 F2: an available slot is explained as available', async () => {
    const req = { ...base, start: '11:00', end: '12:00' };
    expect(availabilityReason(req)).toBe('available');
    const r = await explainAvailability(inputFor(req), mockAdapter, 500);
    expect(r.source).toBe('adapter');
    expect(r.explanation).toMatch(/\bavailable\b/i);
    expect(r.explanation).not.toMatch(/unavailable/i);
  });

  test('E2 F2: an overlapping slot is unavailable and mentions the overlap', async () => {
    const req = { ...base, start: '10:30', end: '11:30' };
    expect(availabilityReason(req)).toBe('overlap');
    const r = await explainAvailability(inputFor(req), mockAdapter, 500);
    expect(r.explanation).toMatch(/unavailable/i);
    expect(r.explanation).toMatch(/overlap/i);
  });

  test('E3 F1: a blocked room is room_blocked and explained as unavailable', async () => {
    const req = { ...base, roomBlocked: true, start: '12:00', end: '13:00' };
    expect(availabilityReason(req)).toBe('room_blocked');
    expect(canBook(req)).toBe(false);
    const r = await explainAvailability(inputFor(req), mockAdapter, 500);
    expect(r.explanation).toMatch(/blocked/i);
  });

  test('E4 F1: an end before the start is invalid_time', async () => {
    const req = { ...base, start: '12:30', end: '12:00' };
    expect(availabilityReason(req)).toBe('invalid_time');
    const r = await explainAvailability(inputFor(req), mockAdapter, 500);
    expect(r.explanation).toMatch(/unavailable/i);
  });

  test('E5 F1: a start in the past is past_time', async () => {
    const req = { ...base, start: '08:00', end: '08:30' };
    expect(availabilityReason(req)).toBe('past_time');
    const r = await explainAvailability(inputFor(req), mockAdapter, 500);
    expect(r.explanation).toMatch(/passed/i);
  });

  test('E6 F3: a blank room label is rejected before the adapter is called', async () => {
    const fake = countingAdapter();
    const req = { ...base, start: '11:00', end: '12:00' };
    await expect(explainAvailability(inputFor(req, '   '), fake, 500)).rejects.toThrow(/roomLabel is empty/);
    expect(fake.calls).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected', async () => {
    const fake = countingAdapter();
    const req = { ...base, start: '11:00', end: '12:00' };
    await expect(explainAvailability(inputFor(req, 'R'.repeat(500)), fake, 500)).rejects.toThrow(/longer than 60/);
    expect(fake.calls).toBe(0);
  });

  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const req = { ...base, start: '10:30', end: '11:30' };
    const started = Date.now();
    const r = await explainAvailability(inputFor(req), hangingAdapter, 50);
    expect(Date.now() - started).toBeLessThan(1000);
    expect(r.source).toBe('fallback');
    expect(r.error).toMatch(/timed out/);
    expect(r.explanation).toBe(fallbackExplanation({ isAvailable: false, reasonCode: 'overlap' }));
  });

  test('E9 F4: an adapter that throws gives the fallback, the decision unchanged', async () => {
    const req = { ...base, start: '11:00', end: '12:00' };
    const input = inputFor(req);
    const r = await explainAvailability(input, throwingAdapter, 500);
    expect(r.source).toBe('fallback');
    expect(r.explanation).toMatch(/^Available:/);
    expect(input.isAvailable).toBe(true);
  });
});

describe('Review fixes', () => {
  const contradicting = (text: string): ExplainAdapter => ({
    name: 'fake-contradicting',
    explain: async () => ({ explanation: text }),
  });

  test('V1 F2: an answer saying "unavailable" for an available slot gets the fallback', async () => {
    const req = { ...base, start: '11:00', end: '12:00' };
    const r = await explainAvailability(inputFor(req), contradicting('Room 301 is unavailable from 11:00-12:00.'), 500);
    expect(r.source).toBe('fallback');
    expect(r.explanation).toMatch(/^Available:/);
  });

  test('V1 F2: an answer saying "is available" for an overlapping slot gets the fallback', async () => {
    const req = { ...base, start: '10:30', end: '11:30' };
    const r = await explainAvailability(
      inputFor(req),
      contradicting('Room 301 is available from 10:30-11:30, though not available earlier.'),
      500,
    );
    expect(r.source).toBe('fallback');
    expect(r.explanation).toMatch(/^Unavailable:/);
  });
});
