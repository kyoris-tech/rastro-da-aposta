import 'server-only';
import { ADMIN_SESSION_HEADER } from '@rastro/contracts';
import { signRequest } from '@rastro/security';
import { getServerEnv } from '@/config/env';

export type BackendMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export const CLIENT_IP_HEADER = 'x-rastro-client-ip';

export interface BackendRequest {
  method?: BackendMethod;
  body?: unknown;
  session?: string | null;
  clientIp?: string | null;
}

export async function backendFetch(
  path: string,
  { method = 'GET', body, session, clientIp }: BackendRequest = {},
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
      ...(session ? { [ADMIN_SESSION_HEADER]: session } : {}),
      ...(clientIp ? { [CLIENT_IP_HEADER]: clientIp } : {}),
    },
  });
}
