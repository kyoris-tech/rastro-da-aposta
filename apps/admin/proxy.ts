import { type NextRequest, NextResponse } from 'next/server';

/**
 * Primeira camada do BFF do painel interno:
 * CSP com nonce, cabeçalhos de segurança e bloqueio de mutações vindas de outra origem.
 */
export function proxy(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;

  if (pathname.startsWith('/api/bff') && !['GET', 'HEAD'].includes(request.method)) {
    const site = request.headers.get('sec-fetch-site');
    const requestOrigin = request.headers.get('origin');
    if ((site && site !== 'same-origin') || (requestOrigin && requestOrigin !== origin)) {
      return new NextResponse(null, { status: 403 });
    }
  }

  const nonce = btoa(crypto.randomUUID());
  const isDev = process.env.NODE_ENV !== 'production';
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    // Uploads diretos ao R2 entram aqui quando o bucket for configurado.
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('content-security-policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  // Admin nunca indexado nem cacheado; acesso protegido pelo Cloudflare Access.
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('Referrer-Policy', 'no-referrer');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
