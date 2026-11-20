export interface ExplanationInput {
  roomLabel: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  reason: string;
  simulateError?: boolean;
}

export interface Explanation {
  explanation: string;
}

export class ExplanationUnavailableError extends Error {
  fallbackText: string;

  constructor() {
    super('API Unavailable');
    this.name = 'ExplanationUnavailableError';
    this.fallbackText =
      'Explanation is temporarily unavailable, but the booking status above is confirmed.';
  }
}

/**
 * Mock LLM adapter. Deterministic, no network, no secrets. Accepts structured
 * data and returns a plain-language explanation of the availability decision.
 */
export async function explainAvailability(input: ExplanationInput): Promise<Explanation> {
  if (input.simulateError || /error/i.test(input.roomLabel)) {
    throw new ExplanationUnavailableError();
  }

  const window = `${input.startTime} to ${input.endTime}`;
  const room = input.roomLabel;
  // checkAvailability renders blocked rooms as "<room> is unavailable: <blockReason>."
  // The literal word "blocked" only appears in the fallback, so match the structure.
  const isBlocked =
    input.reason.toLowerCase().includes('blocked') || / is unavailable: .+\.$/.test(input.reason);

  let explanation: string;
  if (input.isAvailable) {
    explanation = `${room} is free from ${window}. No existing booking overlaps the requested time and the room is not blocked, so you can reserve it.`;
  } else if (isBlocked) {
    explanation = `${room} cannot be booked during ${window} because the room is currently blocked (e.g. maintenance or renovation). Pick a different room and check again.`;
  } else if (input.reason.toLowerCase().includes('overlap')) {
    explanation = `${room} already has a booking that overlaps ${window}. Try shifting the start or end time, or choose a room whose schedule is clear.`;
  } else {
    explanation = `${room} is unavailable from ${window}. ${input.reason}`;
  }

  return { explanation };
}
