import 'server-only';
import { signRequest } from '@rastro/security';
import { getServerEnv } from '@/config/env';

export type BackendMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface BackendRequest {
  method?: BackendMethod;
  body?: unknown;
  clientIp?: string | null;
  headers?: Record<string, string>;
}

export const CLIENT_IP_HEADER = 'x-rastro-client-ip';

export async function backendFetch(
  path: string,
  { method = 'GET', body, clientIp, headers }: BackendRequest = {},
): Promise<Response> {
  const env = getServerEnv();
  const payload = body === undefined ? undefined : JSON.stringify(body);
  const signature = signRequest({
    method,
    path,
    body: payload,
    keyId: env.bffKeyId,
    secret: env.bffHmacSecret,
  });

  return fetch(new URL(path, env.apiUrl), {
    method,
    body: payload,
    cache: 'no-store',
    headers: {
      ...signature,
      ...(payload ? { 'content-type': 'application/json' } : {}),
      ...(clientIp ? { [CLIENT_IP_HEADER]: clientIp } : {}),
      ...headers,
    },
  });
}
