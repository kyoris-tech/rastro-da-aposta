import 'server-only';
import { isIP } from 'node:net';

export function clientIpFrom(headers: Headers): string | null {
  const candidate = headers.get('x-real-ip') ?? headers.get('x-forwarded-for')?.split(',')[0];
  const value = candidate?.trim();
  return value && isIP(value) ? value : null;
}
