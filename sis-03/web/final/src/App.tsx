import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CircleAlert,
  CheckCircle2,
  Lock,
  LockOpen,
} from "lucide-react";
import RoomList from "@/components/RoomList";
import { checkBooking } from "@/lib/bookingCheck";
import { SAMPLE_ROOMS, formatMinutes, toMinutes } from "@/lib/rooms";

export default function App() {
  const [rooms, setRooms] = useState(SAMPLE_ROOMS);
  const [roomId, setRoomId] = useState(SAMPLE_ROOMS[0].id);
  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");
  const [nowInput, setNowInput] = useState(() => {
    const date = new Date();
    return formatMinutes(date.getHours() * 60 + date.getMinutes());
  });

  const now = toMinutes(nowInput);
  const room = rooms.find((r) => r.id === roomId) ?? rooms[0];

  const start = toMinutes(startInput);
  const end = toMinutes(endInput);

  const result = useMemo(
    () =>
      now === null
        ? {
            available: false,
            message: "Enter the current time.",
            conflicts: [],
          }
        : checkBooking({ start, end, now, room }),
    [start, end, now, room]
  );

  const hasInput = startInput !== "" && endInput !== "" && nowInput !== "";
  const showResult = hasInput;

  function toggleBlocked() {
    setRooms((current) =>
      current.map((r) =>
        r.id === room.id ? { ...r, blocked: !r.blocked } : r
      )
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-5 sm:px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 text-white">
            <CalendarCheck className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Smart Campus Rooms
            </h1>
            <p className="text-sm text-slate-500">
              Room availability checker
            </p>
          </div>
          <div className="ml-auto w-full text-right sm:w-auto">
            <label
              htmlFor="now"
              className="text-xs uppercase tracking-wide text-slate-400"
            >
              Current time
            </label>
            <input
              id="now"
              type="time"
              value={nowInput}
              onChange={(e) => setNowInput(e.target.value)}
              className="mt-1 inline-block w-full max-w-40 rounded-lg border border-slate-300 px-3 py-2 text-right font-semibold tabular-nums focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 sm:ml-auto sm:w-32"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[340px_1fr]">
        <section aria-label="Rooms" className="lg:order-1">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Rooms
          </h2>
          <RoomList
            rooms={rooms}
            selectedId={room.id}
            onSelect={setRoomId}
            now={now ?? 0}
          />
        </section>

        <section aria-label="Check availability" className="lg:order-2">
          <h2 className="mb-2 flex items-center justify-between gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
            <span>Check a time slot</span>
            <button
              type="button"
              onClick={toggleBlocked}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium normal-case transition-colors ${
                room.blocked
                  ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {room.blocked ? (
                <Lock className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <LockOpen className="h-3.5 w-3.5" aria-hidden />
              )}
              {room.blocked ? "Unblock room" : "Block room"}
            </button>
          </h2>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="start"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Start time
                </label>
                <input
                  id="start"
                  type="time"
                  value={startInput}
                  onChange={(e) => setStartInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
              </div>
              <div>
                <label
                  htmlFor="end"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  End time
                </label>
                <input
                  id="end"
                  type="time"
                  value={endInput}
                  onChange={(e) => setEndInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
              </div>
            </form>

            {showResult ? (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-3 rounded-lg border p-4 ${
                  result.available
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-rose-200 bg-rose-50"
                }`}
              >
                {result.available ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
                ) : (
                  <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden />
                )}
                <div>
                  <p
                    className={`font-semibold ${
                      result.available ? "text-emerald-800" : "text-rose-800"
                    }`}
                  >
                    {result.available ? "Available" : "Unavailable"}
                  </p>
                  <p
                    className={`mt-0.5 text-sm ${
                      result.available ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {result.message}
                  </p>
                  {result.conflicts.length > 0 && (
                    <ul className="mt-1 list-inside list-disc text-sm text-rose-700">
                      {result.conflicts.map((conflict) => (
                        <li key={conflict}>{conflict}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                Pick a room, enter a start and end time, and the availability
                decision appears here. Booking length is limited to 120 minutes.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
