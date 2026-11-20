import type { Room } from '@/types';

/**
 * F1 — capacity: keep rooms whose capacity is at least the requested attendee count.
 * F2 — equipment: keep rooms that contain ALL selected required items.
 * F3 — blocked: blocked rooms remain in the catalog so users can select them and
 * see their status; the availability check is what excludes them from booking.
 */
export function filterRooms(
  rooms: Room[],
  attendees: number,
  requiredEquipment: string[]
): Room[] {
  const meetsCapacity = (room: Room) =>
    Number.isFinite(attendees) && attendees >= 0 ? room.capacity >= attendees : true;
  const hasEquipment = (room: Room) =>
    requiredEquipment.length === 0 ||
    requiredEquipment.every((item) => room.equipment.includes(item));

  return rooms.filter((room) => meetsCapacity(room) && hasEquipment(room));
}
