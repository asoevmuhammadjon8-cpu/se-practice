import {
  MAX_DURATION,
  MINUTES_IN_DAY,
  type Room,
  formatMinutes,
  overlaps,
} from "./rooms";

export interface CheckInput {
  start: number | null;
  end: number | null;
  now: number;
  room: Room;
}

export interface CheckResult {
  available: boolean;
  message: string;
  conflicts: string[];
}

export function checkBooking({ start, end, now, room }: CheckInput): CheckResult {
  if (start === null || end === null) {
    return {
      available: false,
      message: "Enter both a start time and an end time in HH:MM format.",
      conflicts: [],
    };
  }

  if (start < 0 || end > MINUTES_IN_DAY) {
    return {
      available: false,
      message: "Times must stay within the day, from 00:00 to 24:00.",
      conflicts: [],
    };
  }

  if (start >= end) {
    return {
      available: false,
      message: "The end time must be after the start time.",
      conflicts: [],
    };
  }

  if (start <= now) {
    return {
      available: false,
      message: `The start time must be after the current time of ${formatMinutes(now)}.`,
      conflicts: [],
    };
  }

  const duration = end - start;
  if (duration > MAX_DURATION) {
    return {
      available: false,
      message: `Bookings are limited to ${MAX_DURATION} minutes. This one would last ${duration} minutes.`,
      conflicts: [],
    };
  }

  if (room.blocked) {
    return {
      available: false,
      message: `${room.name} is currently blocked and cannot be booked.`,
      conflicts: [],
    };
  }

  const conflicts = room.bookings
    .filter((booking) => overlaps(start, end, booking.start, booking.end))
    .map(
      (booking) =>
        `"${booking.title}" from ${formatMinutes(booking.start)} to ${formatMinutes(booking.end)}`
    );

  if (conflicts.length > 0) {
    return {
      available: false,
      message: `This interval overlaps an existing booking in ${room.name}:`,
      conflicts,
    };
  }

  return {
    available: true,
    message: `${room.name} is available from ${formatMinutes(start)} to ${formatMinutes(end)} (${duration} minutes).`,
    conflicts: [],
  };
}
