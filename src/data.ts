import type { Room } from '@/types';

export const rooms: Room[] = [
  {
    id: 'eng-101',
    name: 'Room 101',
    building: 'Engineering Hall',
    capacity: 40,
    equipment: ['Projector', 'Whiteboard'],
    blocked: false,
    bookings: [
      { id: 'b1', start: 540, end: 600, title: 'Calculus 201', bookedBy: 'Prof. Lin' },
      { id: 'b2', start: 780, end: 840, title: 'Physics Lab', bookedBy: 'Prof. Okafor' },
    ],
  },
  {
    id: 'sci-204',
    name: 'Room 204',
    building: 'Science Block',
    capacity: 30,
    equipment: ['Whiteboard', 'Microphone'],
    blocked: true,
    blockReason: 'Maintenance in progress',
    bookings: [],
  },
  {
    id: 'lib-a',
    name: 'Conference Room A',
    building: 'Main Library',
    capacity: 12,
    equipment: ['VC System', 'Whiteboard'],
    blocked: false,
    bookings: [
      { id: 'b3', start: 600, end: 660, title: 'Reading Group', bookedBy: 'Student Council' },
    ],
  },
  {
    id: 'biz-305',
    name: 'Room 305',
    building: 'Business Wing',
    capacity: 50,
    equipment: ['Projector', 'VC System', 'Microphone'],
    blocked: false,
    bookings: [
      { id: 'b4', start: 480, end: 540, title: 'Morning Seminar', bookedBy: 'Prof. Reyes' },
      { id: 'b5', start: 900, end: 960, title: 'Case Workshop', bookedBy: 'Prof. Tanaka' },
    ],
  },
  {
    id: 'exec-br',
    name: 'Executive Boardroom',
    building: 'Administration',
    capacity: 20,
    equipment: ['VC System', 'Projector', 'Whiteboard', 'Microphone'],
    blocked: false,
    bookings: [
      { id: 'b6', start: 660, end: 720, title: 'Board Sync', bookedBy: 'Dean Office' },
    ],
  },
  {
    id: 'arts-112',
    name: 'Studio 112',
    building: 'Arts Center',
    capacity: 25,
    equipment: ['Whiteboard'],
    blocked: false,
    bookings: [],
  },
];

export const equipmentOptions: string[] = ['Projector', 'Whiteboard', 'VC System', 'Microphone'];
