import { Users, Filter } from 'lucide-react';

interface Props {
  attendees: number;
  requiredEquipment: string[];
  equipmentOptions: string[];
  onAttendeesChange: (value: number) => void;
  onEquipmentToggle: (item: string) => void;
}

export default function RoomFilterControls({
  attendees,
  requiredEquipment,
  equipmentOptions,
  onAttendeesChange,
  onEquipmentToggle,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
        <Filter size={18} className="text-teal-600" />
        Filter rooms
      </h2>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium text-slate-600">Attendees</label>
        <div className="relative">
          <Users size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="number"
            min={0}
            value={Number.isFinite(attendees) ? attendees : 0}
            onChange={(e) => onAttendeesChange(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-lg border border-slate-300 px-9 py-2 text-sm text-slate-800 outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>
      </div>

      <div className="mt-4">
        <span className="mb-2 block text-xs font-medium text-slate-600">Required equipment</span>
        <div className="grid grid-cols-2 gap-2">
          {equipmentOptions.map((item) => {
            const checked = requiredEquipment.includes(item);
            return (
              <label
                key={item}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  checked
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onEquipmentToggle(item)}
                  className="h-3.5 w-3.5 accent-teal-600"
                />
                {item}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
