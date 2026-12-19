import type { TrackingSessionInput } from '@rastro/contracts';
import type { TrackingSessionResult } from './types';

export const TRACKING_SESSION_ENDPOINT = '/api/bff/tracking/session';

const REJECTED_STATUSES = new Set([401, 404]);

export async function openTrackingSession(
  input: TrackingSessionInput,
): Promise<TrackingSessionResult> {
  try {
    const response = await fetch(TRACKING_SESSION_ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (response.ok) {
      return 'ok';
    }
    return REJECTED_STATUSES.has(response.status) ? 'rejected' : 'unavailable';
  } catch {
    return 'offline';
  }
}
