import type { CheckResult, Room } from '@/types';
import { formatTime } from './time';

export function checkAvailability(
  room: Room | null,
  start: number,
  end: number,
  currentTime: number
): CheckResult {
  // AC1 — valid interval bounds
  if (Number.isNaN(start) || Number.isNaN(end)) {
    return {
      decision: 'unavailable',
      reason: 'Please enter valid start and end times.',
      startTime: Number.isNaN(start) ? '' : formatTime(start),
      endTime: Number.isNaN(end) ? '' : formatTime(end),
    };
  }
  if (start < 0 || end > 1440 || start >= end) {
    return {
      decision: 'unavailable',
      reason: 'The interval is invalid. Start must be earlier than end, and both within 12:00 AM–11:59 PM.',
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }
  if (start <= currentTime) {
    return {
      decision: 'unavailable',
      reason: 'The start time must be after the current time.',
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }

  if (!room) {
    return {
      decision: 'unavailable',
      reason: 'Please select a room to check.',
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }

// AC2 — max 120 minutes
  if (end - start > 120) {
    return {
      decision: 'unavailable',
      reason: `Booking duration is ${end - start} minutes. Maximum allowed duration is 120 minutes. Please shorten your interval.`,
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }

  // AC3 — room blocked
  if (room.blocked) {
    return {
      decision: 'unavailable',
      reason: `${room.building} · ${room.name} is unavailable: ${room.blockReason ?? 'blocked'}.`,
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }

  // AC4 — overlap (touching endpoints allowed)
  const clash = room.bookings.find((b) => start < b.end && end > b.start);
  if (clash) {
    return {
      decision: 'unavailable',
      reason: `Overlaps with “${clash.title}” (${formatTime(clash.start)}–${formatTime(clash.end)}).`,
      startTime: formatTime(start),
      endTime: formatTime(end),
    };
  }

  return {
    decision: 'available',
    reason: `${room.building} · ${room.name} is available ${formatTime(start)}–${formatTime(end)}.`,
    startTime: formatTime(start),
    endTime: formatTime(end),
  };
}
