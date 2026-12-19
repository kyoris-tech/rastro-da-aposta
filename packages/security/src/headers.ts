export const NONCE_HEADER = 'x-nonce';

const HSTS_MAX_AGE_SECONDS = 63_072_000;

export function buildContentSecurityPolicy(nonce: string, isDev: boolean): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export const PUBLIC_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Strict-Transport-Security': `max-age=${HSTS_MAX_AGE_SECONDS}; includeSubDomains; preload`,
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

const SAFE_METHODS = new Set(['GET', 'HEAD']);

export function isCrossSiteMutation(method: string, headers: Headers, origin: string): boolean {
  if (SAFE_METHODS.has(method)) {
    return false;
  }
  const fetchSite = headers.get('sec-fetch-site');
  const requestOrigin = headers.get('origin');
  return Boolean((fetchSite && fetchSite !== 'same-origin') || (requestOrigin && requestOrigin !== origin));
}

export const ADMIN_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  ...PUBLIC_SECURITY_HEADERS,
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
};
