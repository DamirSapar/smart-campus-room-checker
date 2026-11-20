import { toMinutes } from '@/lib/time';

export interface CheckFormValues {
  currentTime: string;
  startTime: string;
  endTime: string;
}

export interface CheckFieldErrors {
  currentTime?: string;
  startTime?: string;
  endTime?: string;
  room?: string;
}

export function validateCheckForm({ currentTime, startTime, endTime }: CheckFormValues): CheckFieldErrors {
  const errors: CheckFieldErrors = {};
  if (!currentTime) errors.currentTime = 'Required';
  if (!startTime) errors.startTime = 'Required';
  if (!endTime) errors.endTime = 'Required';

  const start = toMinutes(startTime);
  const end = toMinutes(endTime);
  const current = toMinutes(currentTime);

  if (!Number.isNaN(start) && !Number.isNaN(end) && start >= end) {
    errors.endTime = 'End must be after start';
  }
  if (!Number.isNaN(start) && !Number.isNaN(end) && end > 1440) {
    errors.endTime = 'Must be within the day';
  }
  if (!Number.isNaN(start) && !Number.isNaN(current) && start <= current) {
    errors.startTime = 'Must be after current time';
  }

  return errors;
}
