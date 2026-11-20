import { describe, it, expect } from 'vitest';
import {
  explainAvailability,
  ExplanationUnavailableError,
} from './explanationAdapter';

describe('explainAvailability', () => {
  it('uses the blocked-room template for a blocked reason without the word "blocked"', async () => {
    const { explanation } = await explainAvailability({
      roomLabel: 'Science Block · Room 204',
      startTime: '9:00 AM',
      endTime: '10:00 AM',
      isAvailable: false,
      reason:
        'Science Block · Room 204 is unavailable: Maintenance in progress.',
    });
    expect(explanation).toContain('currently blocked');
    expect(explanation).toContain('Pick a different room');
  });

  it('uses the overlap template for overlap reasons', async () => {
    const { explanation } = await explainAvailability({
      roomLabel: 'Engineering Hall · Room 101',
      startTime: '9:00 AM',
      endTime: '10:00 AM',
      isAvailable: false,
      reason: 'Overlaps with “Calculus 201” (10:00 AM–11:00 AM).',
    });
    expect(explanation).toContain('already has a booking');
  });

  it('throws ExplanationUnavailableError when simulateError is set', async () => {
    await expect(
      explainAvailability({
        roomLabel: 'Engineering Hall · Room 101',
        startTime: '9:00 AM',
        endTime: '10:00 AM',
        isAvailable: true,
        reason: '',
        simulateError: true,
      })
    ).rejects.toBeInstanceOf(ExplanationUnavailableError);
  });
});
