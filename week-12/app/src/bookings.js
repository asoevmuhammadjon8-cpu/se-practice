// Fixed, fictional data from the Week 12 contract (README section 3.1). Never changed by a check.
export const ROOM = 'Room A-101';

export const BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);

export const MAX_DURATION = 120;
export const DAY_END = 24 * 60;

// "HH:MM" -> minutes since midnight, or null when the text is not a valid time.
export function toMinutes(text) {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(text ?? '').trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// minutes since midnight -> "HH:MM" (24:00 allowed for the end of the day)
export function toHHMM(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
