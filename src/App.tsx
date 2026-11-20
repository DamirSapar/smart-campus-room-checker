import { Building2, Clock3, DoorOpen } from 'lucide-react';
import CheckForm from '@/components/CheckForm';
import ResultBanner from '@/components/ResultBanner';
import ScheduleTimeline from '@/components/ScheduleTimeline';
import RoomFilterControls from '@/components/RoomFilterControls';
import RoomCatalog from '@/components/RoomCatalog';
import { useRoomAvailability } from '@/features/availability/useRoomAvailability';

export default function App() {
  const {
    filteredRooms,
    equipmentOptions,
    selectedRoom,
    selectedRoomId,
    attendees,
    requiredEquipment,
    currentTime,
    startTime,
    endTime,
    candidateStart,
    candidateEnd,
    fieldErrors,
    result,
    selectRoom,
    changeAttendees,
    toggleEquipment,
    changeCurrentTime,
    changeStartTime,
    changeEndTime,
    check,
  } = useRoomAvailability();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <Building2 size={22} />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 sm:text-lg">
                Smart Campus Room Availability
              </h1>
              <p className="text-xs text-slate-500">Find a free room and check a time slot in seconds.</p>
            </div>
          </div>
          <div className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 sm:flex">
            <Clock3 size={14} className="text-teal-600" />
            Now {currentTime}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left column: filters + time form */}
          <div className="space-y-5 lg:col-span-2">
            <RoomFilterControls
              attendees={attendees}
              requiredEquipment={requiredEquipment}
              equipmentOptions={equipmentOptions}
              onAttendeesChange={changeAttendees}
              onEquipmentToggle={toggleEquipment}
            />
            <CheckForm
              currentTime={currentTime}
              startTime={startTime}
              endTime={endTime}
              fieldErrors={fieldErrors}
              onCurrentTimeChange={changeCurrentTime}
              onStartTimeChange={changeStartTime}
              onEndTimeChange={changeEndTime}
              onCheck={check}
            />
          </div>

          {/* Right column: catalog + result + schedule */}
          <div className="space-y-5 lg:col-span-3">
            <RoomCatalog
              rooms={filteredRooms}
              selectedRoomId={selectedRoomId}
              onSelectRoom={selectRoom}
            />

            {result ? (
              <ResultBanner result={result} roomLabel={selectedRoom ? `${selectedRoom.building} · ${selectedRoom.name}` : 'No room selected'} />
            ) : (
              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-5 text-sm text-slate-500">
                <DoorOpen size={20} className="text-slate-400" />
                Pick a room, set a time range, and press “Check availability” to see the result.
              </div>
            )}

            <ScheduleTimeline
              room={selectedRoom}
              candidateStart={candidateStart}
              candidateEnd={candidateEnd}
              showCandidate={result !== null}
            />
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Sample data for demonstration only — no real bookings are created or modified.
        </p>
      </main>
    </div>
  );
}
