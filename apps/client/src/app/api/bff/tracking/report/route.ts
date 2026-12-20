import { NextResponse } from 'next/server';
import { TrackingReportResponse } from '@rastro/contracts';
import { backendUnavailable } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';
import { clearTrackingSession, trackingSessionHeaders } from '@/lib/http/tracking-session';

const HTTP_UNAUTHORIZED = 401;

export async function GET() {
  const headers = await trackingSessionHeaders();
  if (!headers) {
    return NextResponse.json({ error: 'no_session' }, { status: HTTP_UNAUTHORIZED });
  }
  try {
    const response = await backendFetch('/v1/tracking/report', { headers });
    if (response.status === HTTP_UNAUTHORIZED) {
      return clearTrackingSession(
        NextResponse.json({ error: 'no_session' }, { status: HTTP_UNAUTHORIZED }),
      );
    }
    const report = response.ok ? TrackingReportResponse.safeParse(await response.json()) : null;
    return report?.success ? NextResponse.json(report.data) : backendUnavailable();
  } catch {
    return backendUnavailable();
  }
}
