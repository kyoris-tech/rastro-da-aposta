import {
  TrackingReportResponse,
  type TrackingSessionInput,
  type UpdateSubmissionInput,
} from '@rastro/contracts';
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

export const TRACKING_REPORT_ENDPOINT = '/api/bff/tracking/report';
export const TRACKING_LOGOUT_ENDPOINT = '/api/bff/tracking/logout';
export const trackingSubmissionEndpoint = (slug: string) =>
  `/api/bff/tracking/submissions/${encodeURIComponent(slug)}`;

const HTTP_UNAUTHORIZED = 401;

export type TrackingFetchResult =
  { kind: 'ok'; report: TrackingReportResponse } | { kind: 'no-session' } | { kind: 'error' };

async function readReport(response: Response): Promise<TrackingFetchResult> {
  if (response.status === HTTP_UNAUTHORIZED) {
    return { kind: 'no-session' };
  }
  if (!response.ok) {
    return { kind: 'error' };
  }
  const report = TrackingReportResponse.safeParse(await response.json());
  return report.success ? { kind: 'ok', report: report.data } : { kind: 'error' };
}

export async function fetchTrackingReport(): Promise<TrackingFetchResult> {
  try {
    return await readReport(await fetch(TRACKING_REPORT_ENDPOINT, { cache: 'no-store' }));
  } catch {
    return { kind: 'error' };
  }
}

export async function saveSubmission(
  slug: string,
  input: UpdateSubmissionInput,
): Promise<TrackingFetchResult> {
  try {
    return await readReport(
      await fetch(trackingSubmissionEndpoint(slug), {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      }),
    );
  } catch {
    return { kind: 'error' };
  }
}

export async function closeTrackingSession(): Promise<void> {
  await fetch(TRACKING_LOGOUT_ENDPOINT, { method: 'POST' }).catch(() => undefined);
}
