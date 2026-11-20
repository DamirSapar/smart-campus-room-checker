import { describe, it, expect } from 'vitest';
import { filterRooms } from './roomFilter';
import type { Room } from '@/types';

const baseRooms: Room[] = [
  {
    id: 'r1',
    name: 'Room A',
    building: 'Building 1',
    capacity: 20,
    equipment: ['Projector', 'Whiteboard'],
    blocked: false,
    bookings: [],
  },
  {
    id: 'r2',
    name: 'Room B',
    building: 'Building 2',
    capacity: 40,
    equipment: ['Projector', 'VC System', 'Microphone'],
    blocked: false,
    bookings: [],
  },
  {
    id: 'r3',
    name: 'Room C',
    building: 'Building 3',
    capacity: 10,
    equipment: ['Whiteboard'],
    blocked: true,
    blockReason: 'Renovation',
    bookings: [],
  },
];

describe('filterRooms', () => {
  it('F1: room at exact capacity is included', () => {
    expect(filterRooms(baseRooms, 20, []).map((r) => r.id)).toContain('r1');
  });

  it('F1: room below requested capacity is excluded', () => {
    const result = filterRooms(baseRooms, 21, []);
    expect(result.map((r) => r.id)).not.toContain('r1');
    expect(result.map((r) => r.id)).toContain('r2');
  });

  it('F1: zero attendees returns all rooms, including blocked ones', () => {
    expect(filterRooms(baseRooms, 0, []).map((r) => r.id)).toEqual(['r1', 'r2', 'r3']);
  });

  it('F2: room with all required equipment is included', () => {
    const result = filterRooms(baseRooms, 0, ['Projector', 'VC System']);
    expect(result.map((r) => r.id)).toEqual(['r2']);
  });

  it('F2: room missing one required item is excluded', () => {
    const result = filterRooms(baseRooms, 0, ['Projector', 'Whiteboard', 'Microphone']);
    expect(result.map((r) => r.id)).toEqual([]);
  });

  it('F2: empty required equipment returns all rooms, including blocked ones', () => {
    expect(filterRooms(baseRooms, 0, []).map((r) => r.id)).toEqual(['r1', 'r2', 'r3']);
  });

  it('F3: blocked rooms remain visible so users can select them', () => {
    const result = filterRooms(baseRooms, 10, ['Whiteboard']);
    expect(result.map((r) => r.id)).toContain('r3');
  });

  it('F4: no matches returns empty array', () => {
    expect(filterRooms(baseRooms, 100, [])).toEqual([]);
  });

  it('F4: equipment no room satisfies returns empty array', () => {
    expect(filterRooms(baseRooms, 0, ['Teleporter'])).toEqual([]);
  });

  it('does not mutate input rooms array', () => {
    const snapshot = baseRooms.map((r) => ({ ...r }));
    filterRooms(baseRooms, 30, ['Projector']);
    expect(baseRooms).toEqual(snapshot);
  });
});
