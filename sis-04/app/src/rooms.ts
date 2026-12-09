// The room catalog: data only, no rules. Fictional rooms and bookings for one day.
// Times are minutes after midnight (600 = 10:00).

export type Booking = { start: number; end: number };

export type Room = {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  blocked: boolean;
  bookings: Booking[];
};

// The scenario's fixed current time: 08:00. The page never reads the real clock.
export const NOW = 480;

// Every equipment name used in the catalog, in the order the page shows the checkboxes.
export const EQUIPMENT = ['projector', 'whiteboard', 'video-conference', 'computers', 'microphone'];

export const ROOMS: Room[] = [
  {
    id: 'A-101',
    name: 'Room A-101',
    capacity: 8,
    equipment: ['projector', 'whiteboard'],
    blocked: false,
    bookings: [
      { start: 600, end: 660 }, // 10:00-11:00 (the week-08 bookings)
      { start: 780, end: 840 }, // 13:00-14:00
    ],
  },
  {
    id: 'B-204',
    name: 'Seminar Room B-204',
    capacity: 20,
    equipment: ['projector', 'whiteboard', 'video-conference'],
    blocked: false,
    bookings: [
      { start: 540, end: 600 }, // 09:00-10:00
      { start: 900, end: 1020 }, // 15:00-17:00
    ],
  },
  {
    id: 'C-310',
    name: 'Computer Lab C-310',
    capacity: 30,
    equipment: ['projector', 'computers'],
    blocked: false,
    bookings: [{ start: 720, end: 840 }], // 12:00-14:00
  },
  {
    id: 'D-012',
    name: 'Study Pod D-012',
    capacity: 4,
    equipment: ['whiteboard'],
    blocked: false,
    bookings: [],
  },
  {
    id: 'E-150',
    name: 'Lecture Hall E-150',
    capacity: 120,
    equipment: ['projector', 'microphone', 'video-conference'],
    blocked: true, // closed for renovation (fictional)
    bookings: [],
  },
];
