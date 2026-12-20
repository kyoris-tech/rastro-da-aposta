import 'server-only';
import { cookies } from 'next/headers';
import type { NextResponse } from 'next/server';
import { TRACKING_SESSION_HEADER } from '@rastro/contracts';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';
export const TRACKING_COOKIE = IS_PRODUCTION ? '__Host-rastro-acompanhar' : 'rastro-acompanhar';

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'strict',
  secure: IS_PRODUCTION,
  path: '/',
} as const;

export function attachTrackingSession(
  response: NextResponse,
  token: string,
  expiresAt: string,
): NextResponse {
  const maxAge = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
  response.cookies.set(TRACKING_COOKIE, token, { ...COOKIE_OPTIONS, maxAge });
  return response;
}

export function clearTrackingSession(response: NextResponse): NextResponse {
  response.cookies.set(TRACKING_COOKIE, '', { ...COOKIE_OPTIONS, maxAge: 0 });
  return response;
}

export async function trackingSessionHeaders(): Promise<Record<string, string> | null> {
  const token = (await cookies()).get(TRACKING_COOKIE)?.value;
  return token ? { [TRACKING_SESSION_HEADER]: token } : null;
}
