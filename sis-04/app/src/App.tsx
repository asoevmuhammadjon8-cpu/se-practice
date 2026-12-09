import { useState } from 'react';
import { canBook, message, toHHMM, toMinutes } from './booking';
import { bookings, ROOM_BLOCKED, ROOM_NAME } from './data';

function nowMinutes(): number {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

export default function App() {
  const [start, setStart] = useState('15:00');
  const [end, setEnd] = useState('16:00');
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  function check(event: React.FormEvent) {
    event.preventDefault();
    const s = toMinutes(start);
    const e = toMinutes(end);
    const ok = canBook({ start: s, end: e, now: nowMinutes(), blocked: ROOM_BLOCKED, bookings });
    setResult({ ok, text: message(ok, s, e) });
  }

  return (
    <main className="page">
      <h1>Smart Campus — Room Availability</h1>
      <p className="room">
        {ROOM_NAME} (fictional) · today's bookings:{' '}
        {bookings.map((b) => `${toHHMM(b.start)}–${toHHMM(b.end)}`).join(', ')}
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
        <p role="status" className={result.ok ? 'result ok' : 'result no'}>
          {result.text}
        </p>
      )}
    </main>
  );
}
