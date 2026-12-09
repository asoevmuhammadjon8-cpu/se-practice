import { useState } from 'react';
import { checkRoom, message, toHHMM, toMinutes } from './booking';
import { filterRooms } from './filter';
import { EQUIPMENT, NOW, ROOMS } from './rooms';
import RoomFilters from './components/RoomFilters';
import RoomList from './components/RoomList';
import ResultMessage from './components/ResultMessage';

// The page: holds only what the user typed or chose. Room data comes from rooms.ts and every
// rule (F1-F5, AC1-AC5) from filter.ts and booking.ts.
export default function App() {
  const [attendees, setAttendees] = useState(4);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [start, setStart] = useState('15:00');
  const [end, setEnd] = useState('16:00');
  // The times of the last "Check". The result is derived from them AND the selected room,
  // so choosing another room recomputes it at once for that room (F5).
  const [asked, setAsked] = useState<{ start: number; end: number } | null>(null);

  const shown = filterRooms(ROOMS, { attendees, equipment });
  const selected = shown.find((r) => r.id === selectedId) ?? null;

  const result =
    asked && selected
      ? (() => {
          const ok = checkRoom(ROOMS, selected.id, { ...asked, now: NOW });
          return { ok, text: message(ok, selected.name, asked.start, asked.end) };
        })()
      : null;

  function toggle(item: string) {
    setEquipment((list) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]));
  }

  function check(event: React.FormEvent) {
    event.preventDefault();
    setAsked({ start: toMinutes(start), end: toMinutes(end) });
  }

  return (
    <main className="page">
      <h1>Smart Campus — Room Availability</h1>
      <p className="intro">
        Fictional rooms, today. Current time is fixed at {toHHMM(NOW)}.
      </p>
      <RoomFilters
        attendees={attendees}
        equipmentOptions={EQUIPMENT}
        selected={equipment}
        onAttendees={setAttendees}
        onToggle={toggle}
      />
      <RoomList rooms={shown} selectedId={selected?.id ?? null} onSelect={setSelectedId} />
      {shown.length > 0 && (
        <form className="card form" onSubmit={check}>
          <label>
            Start
            <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label>
            End
            <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
          <button type="submit" disabled={!selected}>
            {selected ? `Check ${selected.name}` : 'Select a room first'}
          </button>
        </form>
      )}
      <ResultMessage result={result} />
    </main>
  );
}
