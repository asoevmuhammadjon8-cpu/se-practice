import { X } from "lucide-react";
import { formatMinutes, type Room } from "@/lib/rooms";

interface Props {
  rooms: Room[];
  selectedId: string;
  onSelect: (id: string) => void;
  now: number;
}

export default function RoomList({ rooms, selectedId, onSelect, now }: Props) {
  return (
    <ul className="space-y-2">
      {rooms.map((room) => {
        const selected = room.id === selectedId;
        const upcoming = room.bookings.filter((b) => b.end > now);
        return (
          <li key={room.id}>
            <button
              type="button"
              onClick={() => onSelect(room.id)}
              aria-pressed={selected}
              className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${
                selected
                  ? "border-teal-600 bg-teal-50 ring-1 ring-teal-600"
                  : "border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900">{room.name}</span>
                {room.blocked ? (
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-700">
                    Blocked
                  </span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    Open
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm text-slate-500">{room.building}</p>
              {upcoming.length > 0 ? (
                <ul className="mt-2 space-y-1">
                  {upcoming.map((booking) => (
                    <li
                      key={booking.id}
                      className="flex items-center gap-1.5 text-xs text-slate-600"
                    >
                      <X className="h-3 w-3 shrink-0 text-slate-400" aria-hidden />
                      <span>
                        {booking.title} · {formatMinutes(booking.start)}–
                        {formatMinutes(booking.end)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-slate-400">No upcoming bookings</p>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
