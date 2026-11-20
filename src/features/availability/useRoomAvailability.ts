import { useEffect, useMemo, useState } from 'react';
import { rooms as allRooms, equipmentOptions } from '@/data';
import { filterRooms } from '@/lib/roomFilter';
import { checkAvailability } from '@/lib/availability';
import { toMinutes, toTime } from '@/lib/time';
import type { CheckResult, Room } from '@/types';
import { validateCheckForm, type CheckFieldErrors } from './validation';

function getCurrentTime(): string {
  const date = new Date();
  return toTime(date.getHours() * 60 + date.getMinutes());
}

export interface RoomAvailabilityController {
  allRooms: Room[];
  filteredRooms: Room[];
  equipmentOptions: string[];
  selectedRoom: Room | null;
  selectedRoomId: string | null;
  attendees: number;
  requiredEquipment: string[];
  currentTime: string;
  startTime: string;
  endTime: string;
  candidateStart: number | null;
  candidateEnd: number | null;
  fieldErrors: CheckFieldErrors;
  result: CheckResult | null;
  selectRoom: (id: string) => void;
  changeAttendees: (value: number) => void;
  toggleEquipment: (item: string) => void;
  changeCurrentTime: (value: string) => void;
  changeStartTime: (value: string) => void;
  changeEndTime: (value: string) => void;
  check: () => void;
}

export function useRoomAvailability(): RoomAvailabilityController {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [attendees, setAttendees] = useState<number>(0);
  const [requiredEquipment, setRequiredEquipment] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState(getCurrentTime);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [result, setResult] = useState<CheckResult | null>(null);

  const filteredRooms = useMemo(
    () => filterRooms(allRooms, attendees, requiredEquipment),
    [attendees, requiredEquipment]
  );

  const selectedRoom = useMemo(
    () => allRooms.find((room) => room.id === selectedRoomId) ?? null,
    [selectedRoomId]
  );

  // F5 — when filters change and the selected room no longer matches, reset selection.
  useEffect(() => {
    if (selectedRoomId && !filteredRooms.some((room) => room.id === selectedRoomId)) {
      setSelectedRoomId(null);
      setResult(null);
    }
  }, [filteredRooms, selectedRoomId]);

  const fieldErrors = useMemo(
    () => validateCheckForm({ currentTime, startTime, endTime }),
    [currentTime, startTime, endTime]
  );

  const candidateStart = toMinutes(startTime);
  const candidateEnd = toMinutes(endTime);
  const clearResult = () => setResult(null);

  const toggleEquipment = (item: string) => {
    setRequiredEquipment((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
    clearResult();
  };

  return {
    allRooms,
    filteredRooms,
    equipmentOptions,
    selectedRoom,
    selectedRoomId,
    attendees,
    requiredEquipment,
    currentTime,
    startTime,
    endTime,
    candidateStart: Number.isNaN(candidateStart) ? null : candidateStart,
    candidateEnd: Number.isNaN(candidateEnd) ? null : candidateEnd,
    fieldErrors,
    result,
    selectRoom: (id) => {
      setSelectedRoomId(id);
      clearResult();
    },
    changeAttendees: (value) => {
      setAttendees(value);
      clearResult();
    },
    toggleEquipment,
    changeCurrentTime: (value) => {
      setCurrentTime(value);
      clearResult();
    },
    changeStartTime: (value) => {
      setStartTime(value);
      clearResult();
    },
    changeEndTime: (value) => {
      setEndTime(value);
      clearResult();
    },
    check: () => {
      setResult(checkAvailability(selectedRoom, candidateStart, candidateEnd, toMinutes(currentTime)));
    },
  };
}
