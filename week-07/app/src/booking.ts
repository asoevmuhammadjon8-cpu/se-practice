// The availability decision, moved out of App.tsx unchanged (Practice #07, Task 1).
// All times are minutes after midnight on the same day (600 = 10:00, 1440 = 24:00).

export type Interval = { start: number; end: number };

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

/** true = Available, false = Unavailable. Never changes `bookings`. */
export function canBook({ start, end, now, blocked, bookings }: BookingRequest): boolean {
  const s = start;
  const e = end;
  const n = now;

  let ok = true;
  if (!(0 <= s && s < e && e <= 1440)) ok = false;
  else if (!(s > n)) ok = false;
  else if (e - s > 120) ok = false;
  else if (blocked) ok = false;
  else {
    for (const b of bookings) {
      if (s < b.end && e > b.start) {
        ok = false;
        break;
      }
    }
  }
  return ok;
}
