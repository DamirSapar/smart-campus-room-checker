import { describe, it, expect } from 'vitest';
import { checkAvailability } from './availability';
import type { Room } from '@/types';

const baseRoom: Room = {
  id: 'r1',
  name: 'Room 101',
  building: 'Engineering Hall',
  capacity: 0,
  equipment: [],
  blocked: false,
  bookings: [{ id: 'b1', title: 'Existing', start: 600, end: 660 }],
};

describe('checkAvailability', () => {
  it('T01 (AC4): touching after existing booking is available', () => {
    expect(checkAvailability(baseRoom, 660, 720, 540).decision).toBe('available');
  });

  it('T02 (AC1): start equal to current time is unavailable', () => {
    expect(checkAvailability(baseRoom, 540, 570, 540).decision).toBe('unavailable');
  });

  it('T03 (AC1): zero duration is unavailable', () => {
    expect(checkAvailability(baseRoom, 720, 720, 540).decision).toBe('unavailable');
  });

  it('T04 (AC1): reversed interval (start > end) is unavailable', () => {
    expect(checkAvailability(baseRoom, 750, 720, 540).decision).toBe('unavailable');
  });

  it('T05 (AC1): end past 1440 is unavailable', () => {
    expect(checkAvailability(baseRoom, 1380, 1441, 540).decision).toBe('unavailable');
  });

  it('T06 (AC2): exactly 120 minutes is available', () => {
    expect(checkAvailability(baseRoom, 720, 840, 540).decision).toBe('available');
  });

  it('T07 (AC2): 121 minutes is unavailable', () => {
    expect(checkAvailability(baseRoom, 720, 841, 540).decision).toBe('unavailable');
  });

  it('T08 (AC4): touching before existing booking is available', () => {
    expect(checkAvailability(baseRoom, 570, 600, 540).decision).toBe('available');
  });

  it('T09 (AC4): partial overlap is unavailable', () => {
    expect(checkAvailability(baseRoom, 630, 690, 540).decision).toBe('unavailable');
  });

  it('T10 (AC4): candidate containing booking is unavailable', () => {
    expect(checkAvailability(baseRoom, 570, 690, 540).decision).toBe('unavailable');
  });

  it('T11 (AC4): candidate inside booking is unavailable', () => {
    expect(checkAvailability(baseRoom, 615, 645, 540).decision).toBe('unavailable');
  });

  it('T12 (AC4): identical interval is unavailable', () => {
    expect(checkAvailability(baseRoom, 600, 660, 540).decision).toBe('unavailable');
  });

  it('T13 (AC3): blocked room is unavailable', () => {
    expect(checkAvailability({ ...baseRoom, blocked: true }, 660, 720, 540).decision).toBe(
      'unavailable'
    );
  });

  it('T14 (AC4): empty bookings list is available', () => {
    expect(checkAvailability({ ...baseRoom, bookings: [] }, 630, 690, 540).decision).toBe(
      'available'
    );
  });

  it('T15: null room is unavailable', () => {
    expect(checkAvailability(null, 660, 720, 540).decision).toBe('unavailable');
  });

  it('T16: NaN start is unavailable', () => {
    expect(checkAvailability(baseRoom, NaN, 720, 540).decision).toBe('unavailable');
  });

  it('AC5: does not mutate the input room bookings', () => {
    const room: Room = {
      ...baseRoom,
      bookings: [{ id: 'b1', title: 'Existing', start: 600, end: 660 }],
    };
    const snapshot = room.bookings.map((b) => ({ ...b }));
    checkAvailability(room, 660, 720, 540);
    expect(room.bookings).toEqual(snapshot);
    expect(room.bookings).toHaveLength(1);
    expect(room.bookings[0]).toEqual({ id: 'b1', title: 'Existing', start: 600, end: 660 });
  });

  it('T18 (Regression): correctly handles interval ending exactly at midnight (1440 minutes)', () => {
    const result = checkAvailability(baseRoom, 1320, 1440, 540);
    expect(result.decision).toBe('available');
    expect(result.reason).not.toContain('12:00 PM');
  });

  it('T19 (Regression - Issue #2): rejects 121-minute duration with exact feedback message (AC2, AC6)', () => {
    const result = checkAvailability(baseRoom, 720, 841, 540);
    expect(result.decision).toBe('unavailable');
    expect(result.reason).toBe(
      'Booking duration is 121 minutes. Maximum allowed duration is 120 minutes. Please shorten your interval.'
    );
  });
});
