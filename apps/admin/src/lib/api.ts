import 'server-only';
import { signRequest } from '@rastro/security';

/**
 * Chamada do BFF para a API, sempre assinada com HMAC.
 * Só roda no servidor: o segredo nunca chega ao navegador.
 */
export async function apiFetch(path: string, init: { method?: string; body?: unknown } = {}): Promise<Response> {
  const apiUrl = process.env.API_URL;
  const keyId = process.env.BFF_KEY_ID;
  const secret = process.env.BFF_HMAC_SECRET;
  if (!apiUrl || !keyId || !secret) {
    throw new Error('API_URL, BFF_KEY_ID e BFF_HMAC_SECRET precisam estar definidas.');
  }

  const method = (init.method ?? 'GET').toUpperCase();
  const body = init.body === undefined ? undefined : JSON.stringify(init.body);
  const headers = signRequest({ method, path, body, keyId, secret });

  return fetch(new URL(path, apiUrl), {
    method,
    body,
    cache: 'no-store',
    headers: { ...headers, ...(body ? { 'content-type': 'application/json' } : {}) },
  });
}
