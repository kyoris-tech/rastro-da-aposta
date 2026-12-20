import {
  ReportDraftResponse,
  type ReportDraftState,
  ReportRegistrationResult,
  type SaveReportDraftInput,
} from '@rastro/contracts';
import type { SaveOutcome } from './types';

export const REPORTS_ENDPOINT = '/api/bff/reports';

const HTTP_FORBIDDEN = 403;
const HTTP_TOO_MANY_REQUESTS = 429;

export async function saveReportDraft(input: SaveReportDraftInput): Promise<SaveOutcome> {
  try {
    const response = await fetch(REPORTS_ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (response.ok) {
      const registration = ReportRegistrationResult.safeParse(await response.json());
      return registration.success
        ? { kind: 'saved', registration: registration.data }
        : { kind: 'error' };
    }
    if (response.status === HTTP_FORBIDDEN) {
      return { kind: 'human-check-failed' };
    }
    return { kind: response.status === HTTP_TOO_MANY_REQUESTS ? 'rate-limited' : 'error' };
  } catch {
    return { kind: 'error' };
  }
}

export const DRAFT_ENDPOINT = '/api/bff/draft';

export async function loadDraft(): Promise<ReportDraftState | null> {
  try {
    const response = await fetch(DRAFT_ENDPOINT, { cache: 'no-store' });
    if (response.status !== 200) {
      return null;
    }
    const stored = ReportDraftResponse.safeParse(await response.json());
    return stored.success ? stored.data.draft : null;
  } catch {
    return null;
  }
}

export function saveDraft(draft: ReportDraftState, { keepalive = false } = {}): Promise<void> {
  return fetch(DRAFT_ENDPOINT, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(draft),
    keepalive,
  }).then(
    () => undefined,
    () => undefined,
  );
}

export function discardDraft(): Promise<void> {
  return fetch(DRAFT_ENDPOINT, { method: 'DELETE' }).then(
    () => undefined,
    () => undefined,
  );
}
