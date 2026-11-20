export interface Booking {
  id: string;
  start: number; // minutes from midnight
  end: number; // minutes from midnight
  title: string;
  bookedBy?: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  equipment: string[];
  blocked: boolean;
  blockReason?: string;
  bookings: Booking[];
}

export type Decision = 'available' | 'unavailable';

export interface CheckResult {
  decision: Decision;
  reason: string;
  startTime: string;
  endTime: string;
}
