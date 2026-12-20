export const NONCE_HEADER = 'x-nonce';

const HSTS_MAX_AGE_SECONDS = 63_072_000;

export const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';

export interface ContentSecurityOptions {
  turnstile?: boolean;
  secureTransport?: boolean;
}

export function buildContentSecurityPolicy(
  nonce: string,
  isDev: boolean,
  { turnstile = false, secureTransport = true }: ContentSecurityOptions = {},
): string {
  const turnstileSource = turnstile ? ` ${TURNSTILE_ORIGIN}` : '';
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${turnstileSource}${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    `frame-src ${turnstile ? TURNSTILE_ORIGIN : "'none'"}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    ...(secureTransport ? ['upgrade-insecure-requests'] : []),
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
  return Boolean(
    (fetchSite && fetchSite !== 'same-origin') || (requestOrigin && requestOrigin !== origin),
  );
}

export const ADMIN_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  ...PUBLIC_SECURITY_HEADERS,
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
};
