// F1 and F2: which rooms satisfy the user's requirements. Blocked rooms are kept in the
// result on purpose; the page labels them and checkRoom never reports them available (F3).
import type { Room } from './rooms';

export function filterRooms(rooms: Room[], criteria: { attendees: number; equipment: string[] }): Room[] {
  return rooms.filter(
    (room) =>
      room.capacity >= criteria.attendees && // F1
      criteria.equipment.every((item) => room.equipment.includes(item)), // F2: ALL selected items
  );
}
