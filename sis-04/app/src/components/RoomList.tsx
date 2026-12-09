// The rooms that passed filterRooms, one radio button each, or the empty state (F4).
import { formatRange } from '../booking';
import type { Room } from '../rooms';

type Props = {
  rooms: Room[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function RoomList({ rooms, selectedId, onSelect }: Props) {
  if (rooms.length === 0) {
    return (
      <p className="card empty" role="status">
        No rooms match these requirements. Lower the number of attendees or untick some equipment.
      </p>
    );
  }
  return (
    <fieldset className="card rooms">
      <legend>
        Matching rooms ({rooms.length})
      </legend>
      {rooms.map((room) => (
        <label key={room.id} className={room.id === selectedId ? 'room selected' : 'room'}>
          <input
            type="radio"
            name="room"
            value={room.id}
            checked={room.id === selectedId}
            onChange={() => onSelect(room.id)}
          />
          <span className="room-body">
            <strong>{room.name}</strong>
            {room.blocked && <span className="tag">Blocked</span>}
            <span className="meta">
              {room.capacity} seats · {room.equipment.join(', ')}
            </span>
            <span className="meta">
              Booked today: {room.bookings.length ? room.bookings.map(formatRange).join(', ') : 'nothing'}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
