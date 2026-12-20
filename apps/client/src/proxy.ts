import { type NextRequest, NextResponse } from 'next/server';
import {
  buildContentSecurityPolicy,
  isCrossSiteMutation,
  NONCE_HEADER,
  PUBLIC_SECURITY_HEADERS,
} from '@rastro/security/headers';

const BFF_PREFIX = '/api/bff';
const HTTP_FORBIDDEN = 403;

export function proxy(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;

  if (
    pathname.startsWith(BFF_PREFIX) &&
    isCrossSiteMutation(request.method, request.headers, origin)
  ) {
    return new NextResponse(null, { status: HTTP_FORBIDDEN });
  }

  const nonce = btoa(crypto.randomUUID());
  const csp = buildContentSecurityPolicy(nonce, process.env.NODE_ENV !== 'production', {
    turnstile: true,
    secureTransport: request.nextUrl.protocol === 'https:',
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(NONCE_HEADER, nonce);
  requestHeaders.set('content-security-policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  for (const [name, value] of Object.entries(PUBLIC_SECURITY_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
