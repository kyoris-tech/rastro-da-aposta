import { NextResponse } from 'next/server';
import { backendFetch } from '@/lib/http/backend-client';
import { clearTrackingSession, trackingSessionHeaders } from '@/lib/http/tracking-session';

export async function POST() {
  const headers = await trackingSessionHeaders();
  if (headers) {
    await backendFetch('/v1/tracking/logout', { method: 'POST', headers }).catch(() => undefined);
  }
  return clearTrackingSession(new NextResponse(null, { status: 204 }));
}
