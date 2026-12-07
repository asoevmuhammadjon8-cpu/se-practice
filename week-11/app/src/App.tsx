import { useState } from 'react';
import { availabilityReason, canBook, type Booking } from './booking';
import { explainAvailability, failingMockAdapter, mockAdapter, type ExplainResult } from './explain';

// Fictional fixed data: one room, no login, no database.
const ROOM_LABEL = 'Room 301 (Main building)';
const EXISTING: Booking[] = [{ start: '10:00', end: '11:00' }];

export default function App() {
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  // The explanation is kept with the request it explains, so it cannot outlive that request (V2).
  const [result, setResult] = useState<{ key: string; value: ExplainResult } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const request = { start, end, now, existing: EXISTING, roomBlocked };
  // The deterministic checker decides. Nothing below changes these two values.
  const available = canBook(request);
  const reasonCode = availabilityReason(request);
  const requestKey = JSON.stringify([start, end, now, roomBlocked]);
  const shown = result && result.key === requestKey ? result.value : null;

  async function onExplain() {
    setLoading(true);
    setError(null);
    try {
      const adapter = simulateFailure ? failingMockAdapter : mockAdapter;
      const value = await explainAvailability(
        { roomLabel: ROOM_LABEL, start, end, isAvailable: available, reasonCode },
        adapter,
      );
      setResult({ key: requestKey, value });
    } catch (err) {
      setResult(null);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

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

      <div className="actions">
        <button onClick={onExplain} disabled={loading}>
          {loading ? 'Explaining…' : 'Explain availability'}
        </button>{' '}
        <label className="check" style={{ display: 'inline-flex' }}>
          <input type="checkbox" checked={simulateFailure} onChange={(e) => setSimulateFailure(e.target.checked)} />
          Simulate API failure
        </label>
      </div>

      {error && <p className="status no">Cannot explain: {error}</p>}

      {shown && (
        <section className="explain" aria-live="polite" data-testid="explanation">
          <p className="tag">
            {shown.source === 'adapter'
              ? 'Generated explanation (mock), not a booking decision'
              : 'Fallback explanation - the model was unavailable; generated text not shown'}
          </p>
          <p className={shown.source === 'fallback' ? 'fallback' : undefined}>{shown.explanation}</p>
        </section>
      )}
    </main>
  );
}
