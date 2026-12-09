export interface Room {
  id: string;
  name: string;
  building: string;
  blocked: boolean;
  bookings: Booking[];
}

export interface Booking {
  id: string;
  title: string;
  start: number; // minutes since midnight
  end: number; // minutes since midnight
}

export const MINUTES_IN_DAY = 1440;
export const MAX_DURATION = 120;

export const SAMPLE_ROOMS: Room[] = [
  {
    id: "room-101",
    name: "Room 101",
    building: "Science Hall",
    blocked: false,
    bookings: [
      { id: "b1", title: "Physics lecture", start: 9 * 60, end: 10 * 60 + 30 },
      { id: "b2", title: "Study group", start: 14 * 60, end: 15 * 60 },
    ],
  },
  {
    id: "room-204",
    name: "Room 204",
    building: "Science Hall",
    blocked: false,
    bookings: [
      { id: "b3", title: "Team project meeting", start: 10 * 60, end: 11 * 60 },
    ],
  },
  {
    id: "room-205",
    name: "Room 205",
    building: "Science Hall",
    blocked: false,
    bookings: [
      { id: "b6", title: "Statistics tutorial", start: 10 * 60, end: 11 * 60 },
      { id: "b7", title: "Club meeting", start: 11 * 60 + 40, end: 12 * 60 + 40 },
    ],
  },
  {
    id: "room-310",
    name: "Room 310",
    building: "Library Annex",
    blocked: true,
    bookings: [],
  },
  {
    id: "room-412",
    name: "Room 412",
    building: "Library Annex",
    blocked: false,
    bookings: [
      { id: "b4", title: "Writing lab", start: 8 * 60 + 30, end: 9 * 60 + 45 },
      { id: "b5", title: "Seminar", start: 16 * 60, end: 17 * 60 + 45 },
    ],
  },
];

export function toMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  // Touching endpoints (aEnd === bStart or aStart === bEnd) do not overlap.
  return aStart < bEnd && aEnd > bStart;
}
