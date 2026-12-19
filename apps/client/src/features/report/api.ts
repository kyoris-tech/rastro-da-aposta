import type { SaveReportDraftInput } from '@rastro/contracts';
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
      return 'saved';
    }
    if (response.status === HTTP_FORBIDDEN) {
      return 'human-check-failed';
    }
    return response.status === HTTP_TOO_MANY_REQUESTS ? 'rate-limited' : 'error';
  } catch {
    return 'error';
  }
}
