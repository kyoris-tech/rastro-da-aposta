import { NextResponse } from 'next/server';
import { DestinationSlug, TrackingReportResponse, UpdateSubmissionInput } from '@rastro/contracts';
import { backendUnavailable, invalidInput } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';
import { clientIpFrom } from '@/lib/http/client-ip';
import { clearTrackingSession, trackingSessionHeaders } from '@/lib/http/tracking-session';

const HTTP_UNAUTHORIZED = 401;

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const slug = DestinationSlug.safeParse((await params).slug);
  const body = UpdateSubmissionInput.safeParse(await request.json().catch(() => null));
  if (!slug.success || !body.success) {
    return invalidInput();
  }
  const headers = await trackingSessionHeaders();
  if (!headers) {
    return NextResponse.json({ error: 'no_session' }, { status: HTTP_UNAUTHORIZED });
  }
  try {
    const response = await backendFetch(`/v1/tracking/submissions/${slug.data}`, {
      method: 'PUT',
      body: body.data,
      headers,
      clientIp: clientIpFrom(request.headers),
    });
    if (response.status === HTTP_UNAUTHORIZED) {
      return clearTrackingSession(
        NextResponse.json({ error: 'no_session' }, { status: HTTP_UNAUTHORIZED }),
      );
    }
    if (!response.ok) {
      return NextResponse.json({ error: 'rejected' }, { status: response.status });
    }
    const report = TrackingReportResponse.safeParse(await response.json());
    return report.success ? NextResponse.json(report.data) : backendUnavailable();
  } catch {
    return backendUnavailable();
  }
}
