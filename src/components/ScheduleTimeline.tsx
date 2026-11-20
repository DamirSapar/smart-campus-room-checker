import { CalendarClock } from 'lucide-react';
import type { Room } from '@/types';
import { formatTime, durationLabel } from '@/lib/time';

interface Props {
  room: Room | null;
  candidateStart: number | null;
  candidateEnd: number | null;
  showCandidate: boolean;
}

const MARKERS = [0, 3, 6, 9, 12, 15, 18, 21, 24];

export default function ScheduleTimeline({ room, candidateStart, candidateEnd, showCandidate }: Props) {
  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center">
        <CalendarClock className="mb-2 text-slate-400" size={28} />
        <p className="text-sm text-slate-500">Select a room to view its daily schedule.</p>
      </div>
    );
  }

  const candidateValid =
    showCandidate &&
    candidateStart !== null &&
    candidateEnd !== null &&
    candidateStart >= 0 &&
    candidateEnd <= 1440 &&
    candidateStart < candidateEnd;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            {room.building} · {room.name}
          </h3>
          <p className="text-xs text-slate-500">
            {room.bookings.length} existing booking{room.bookings.length === 1 ? '' : 's'} today
          </p>
        </div>
        {room.blocked && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
            Blocked
          </span>
        )}
      </div>

      {/* Track */}
      <div className="relative h-12 w-full overflow-hidden rounded-lg bg-slate-100">
        {room.bookings.map((b) => (
          <div
            key={b.id}
            className="absolute top-0 flex h-full items-center justify-center overflow-hidden bg-slate-400 px-1 text-[10px] font-medium text-white"
            style={{
              left: `${(b.start / 1440) * 100}%`,
              width: `${((b.end - b.start) / 1440) * 100}%`,
            }}
            title={`${b.title} · ${formatTime(b.start)}–${formatTime(b.end)}`}
          >
            <span className="truncate">{b.title}</span>
          </div>
        ))}

        {candidateValid && (
          <div
            className={`absolute top-0 h-full rounded-sm border-2 ${
              room.blocked ? 'border-rose-400 bg-rose-200/60' : 'border-teal-500 bg-teal-300/50'
            }`}
            style={{
              left: `${(candidateStart! / 1440) * 100}%`,
              width: `${((candidateEnd! - candidateStart!) / 1440) * 100}%`,
            }}
            title={`Candidate ${formatTime(candidateStart!)}–${formatTime(candidateEnd!)}`}
          />
        )}
      </div>

      {/* Hour markers */}
      <div className="relative mt-1.5 h-4 w-full">
        {MARKERS.map((m) => (
          <div
            key={m}
            className="absolute -translate-x-1/2 text-[10px] text-slate-400"
            style={{ left: `${(m / 24) * 100}%` }}
          >
            {formatTime(m * 60).replace(':00', '')}
          </div>
        ))}
      </div>

      {/* Booking list */}
      <div className="mt-4 space-y-2">
        {room.bookings.length === 0 && !room.blocked && (
          <p className="text-xs text-slate-400">No bookings — the room is free all day.</p>
        )}
        {room.bookings.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs"
          >
            <span className="font-medium text-slate-700">{b.title}</span>
            <span className="text-slate-500">
              {formatTime(b.start)}–{formatTime(b.end)} · {durationLabel(b.end - b.start)}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-slate-400" /> Existing booking
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm border-2 border-teal-500 bg-teal-300/50" /> Your request
        </span>
      </div>
    </div>
  );
}
