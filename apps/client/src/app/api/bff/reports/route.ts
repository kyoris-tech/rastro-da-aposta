import { NextResponse } from 'next/server';
import {
  type ReportRegistrationResult,
  SaveReportDraftInput,
  SaveReportDraftResponse,
} from '@rastro/contracts';
import { backendUnavailable, invalidInput } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';
import { clientIpFrom } from '@/lib/http/client-ip';
import { attachTrackingSession } from '@/lib/http/tracking-session';

const RETRY_AFTER_HEADER = 'retry-after';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = SaveReportDraftInput.safeParse(body);
  if (!parsed.success) {
    return invalidInput();
  }

  try {
    const response = await backendFetch('/v1/reports', {
      method: 'POST',
      body: parsed.data,
      clientIp: clientIpFrom(request.headers),
    });
    if (!response.ok) {
      const retryAfter = response.headers.get(RETRY_AFTER_HEADER);
      return NextResponse.json(
        { error: 'rejected' },
        {
          status: response.status,
          headers: retryAfter ? { [RETRY_AFTER_HEADER]: retryAfter } : undefined,
        },
      );
    }
    const saved = SaveReportDraftResponse.safeParse(await response.json());
    if (!saved.success) {
      return backendUnavailable();
    }
    const { protocol, accessCode, trackingToken, trackingExpiresAt } = saved.data;
    const result: ReportRegistrationResult = { protocol, ...(accessCode ? { accessCode } : {}) };
    return attachTrackingSession(NextResponse.json(result), trackingToken, trackingExpiresAt);
  } catch {
    return backendUnavailable();
  }
}
