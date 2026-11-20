import { Clock, Play, AlertTriangle } from 'lucide-react';
import { formatTime, durationLabel, toMinutes } from '@/lib/time';

interface Props {
  currentTime: string;
  startTime: string;
  endTime: string;
  fieldErrors: { currentTime?: string; startTime?: string; endTime?: string; room?: string };
  onCurrentTimeChange: (v: string) => void;
  onStartTimeChange: (v: string) => void;
  onEndTimeChange: (v: string) => void;
  onCheck: () => void;
}

export default function CheckForm({
  currentTime,
  startTime,
  endTime,
  fieldErrors,
  onCurrentTimeChange,
  onStartTimeChange,
  onEndTimeChange,
  onCheck,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
        <Clock size={18} className="text-teal-600" />
        Check a time slot
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TimeField
          label="Current time"
          value={currentTime}
          onChange={onCurrentTimeChange}
          error={fieldErrors.currentTime}
        />
        <TimeField
          label="Start"
          value={startTime}
          onChange={onStartTimeChange}
          error={fieldErrors.startTime}
        />
        <TimeField
          label="End"
          value={endTime}
          onChange={onEndTimeChange}
          error={fieldErrors.endTime}
        />
      </div>

      <DurationPreview startTime={startTime} endTime={endTime} />

      <button
        type="button"
        onClick={onCheck}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-teal-700 active:bg-teal-800"
      >
        <Play size={16} />
        Check availability
      </button>
    </div>
  );
}

function TimeField({
  label,
  value,
  onChange,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-slate-600">{label}</label>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-800 outline-none transition-colors focus:ring-2 ${
          error
            ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
            : 'border-slate-300 focus:border-teal-500 focus:ring-teal-100'
        }`}
      />
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
          <AlertTriangle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

function DurationPreview({ startTime, endTime }: { startTime: string; endTime: string }) {
  const startMin = toMinutes(startTime);
  const endMin = toMinutes(endTime);
  if (Number.isNaN(startMin) || Number.isNaN(endMin) || endMin <= startMin) return null;
  const dur = endMin - startMin;
  return (
    <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
      <span className="text-slate-500">
        Requested: {formatTime(startMin)}–{formatTime(endMin)}
      </span>
      <span className={`font-medium ${dur > 120 ? 'text-rose-600' : 'text-slate-700'}`}>
        {durationLabel(dur)}
        {dur > 120 && ' · exceeds 120 min'}
      </span>
    </div>
  );
}
