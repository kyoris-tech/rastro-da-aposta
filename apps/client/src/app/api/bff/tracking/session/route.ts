import { NextResponse } from 'next/server';
import { TrackingSessionInput, TrackingSessionResponse } from '@rastro/contracts';
import { backendUnavailable, invalidInput } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';
import { clientIpFrom } from '@/lib/http/client-ip';
import { attachTrackingSession } from '@/lib/http/tracking-session';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = TrackingSessionInput.safeParse(body);
  if (!parsed.success) {
    return invalidInput();
  }

  try {
    const response = await backendFetch('/v1/tracking/session', {
      method: 'POST',
      body: parsed.data,
      clientIp: clientIpFrom(request.headers),
    });
    if (!response.ok) {
      return NextResponse.json({ ok: false }, { status: response.status });
    }
    const session = TrackingSessionResponse.safeParse(await response.json());
    return session.success
      ? attachTrackingSession(
          NextResponse.json({ ok: true }),
          session.data.token,
          session.data.expiresAt,
        )
      : backendUnavailable();
  } catch {
    return backendUnavailable();
  }
}
