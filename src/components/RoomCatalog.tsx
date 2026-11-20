import { DoorClosed, Users, Wrench, Ban, SearchX } from 'lucide-react';
import type { Room } from '@/types';

interface Props {
  rooms: Room[];
  selectedRoomId: string | null;
  onSelectRoom: (id: string) => void;
}

export default function RoomCatalog({ rooms, selectedRoomId, onSelectRoom }: Props) {
  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 py-12 text-center">
        <SearchX className="mb-2 text-slate-400" size={28} />
        <p className="text-sm font-medium text-slate-600">No rooms match your filters</p>
        <p className="mt-1 text-xs text-slate-400">
          Try lowering the attendee count or removing required equipment.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
        <DoorClosed size={18} className="text-teal-600" />
        Matching rooms
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
          {rooms.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {rooms.map((room) => {
          const selected = room.id === selectedRoomId;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all duration-150 ${
                selected
                  ? 'border-teal-500 bg-teal-50 ring-1 ring-teal-500'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">{room.name}</span>
                {room.blocked && (
                  <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    <Ban size={10} /> Blocked
                  </span>
                )}
              </div>
              <span className="mt-0.5 text-xs text-slate-500">{room.building}</span>
              <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Users size={12} /> {room.capacity} seats
                </span>
                {room.equipment.length > 0 && (
                  <span className="flex items-center gap-1">
                    <Wrench size={12} /> {room.equipment.join(', ')}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
