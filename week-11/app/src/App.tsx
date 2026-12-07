import { useState } from 'react';
import { canBook, type Booking } from './booking';

// Fictional fixed data: one room, no login, no database.
const ROOM_LABEL = 'Room 301 (Main building)';
const EXISTING: Booking[] = [{ start: '10:00', end: '11:00' }];

export default function App() {
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);

  const available = canBook({ start, end, now, existing: EXISTING, roomBlocked });

  return (
    <main className="card">
      <h1>Smart Campus - room checker</h1>
      <p className="muted">
        {ROOM_LABEL} · existing booking {EXISTING.map((b) => `${b.start}-${b.end}`).join(', ')}
      </p>

      <div className="grid">
        <label>
          Start <input value={start} onChange={(e) => setStart(e.target.value)} placeholder="HH:MM" />
        </label>
        <label>
          End <input value={end} onChange={(e) => setEnd(e.target.value)} placeholder="HH:MM" />
        </label>
        <label>
          Now <input value={now} onChange={(e) => setNow(e.target.value)} placeholder="HH:MM" />
        </label>
        <label className="check">
          <input type="checkbox" checked={roomBlocked} onChange={(e) => setRoomBlocked(e.target.checked)} />
          Room blocked
        </label>
      </div>

      <p className={available ? 'status ok' : 'status no'} data-testid="status">
        Status: {available ? 'Available' : 'Unavailable'}
      </p>
    </main>
  );
}
