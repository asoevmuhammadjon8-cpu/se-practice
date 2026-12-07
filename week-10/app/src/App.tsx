import { useState } from 'react';
import { canBook, type Result } from './booking';
import { room } from './data';

function currentTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function App() {
  const [start, setStart] = useState('15:00');
  const [end, setEnd] = useState('16:00');
  const [result, setResult] = useState<Result | null>(null);

  function check(event: React.FormEvent) {
    event.preventDefault();
    setResult(canBook(room, start, end, currentTime()));
  }

  return (
    <main className="page">
      <h1>Smart Campus — Room Availability</h1>
      <p className="room">
        {room.name} (fictional) · today's bookings:{' '}
        {room.bookings.map((b) => `${b.id} ${b.start}–${b.end}`).join(', ')}
      </p>
      <form className="form" onSubmit={check}>
        <label>
          Start
          <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label>
          End
          <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
        </label>
        <button type="submit">Check availability</button>
      </form>
      {result && (
        <p role="status" className={result.available ? 'result ok' : 'result no'}>
          {result.message}
        </p>
      )}
    </main>
  );
}
