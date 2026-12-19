import { NextResponse } from 'next/server';
import { TrackingSessionInput } from '@rastro/contracts';
import { backendUnavailable, invalidInput } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = TrackingSessionInput.safeParse(body);
  if (!parsed.success) {
    return invalidInput();
  }

  try {
    const response = await backendFetch('/v1/tracking/session', { method: 'POST', body: parsed.data });
    return NextResponse.json({ ok: response.ok }, { status: response.status });
  } catch {
    return backendUnavailable();
  }
}
