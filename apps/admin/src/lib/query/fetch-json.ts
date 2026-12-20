import type { z } from 'zod';
import { SessionExpiredError } from './query-client';

const HTTP_UNAUTHORIZED = 401;
export const EXPIRED_SESSION_URL = '/entrar?sessao=expirada';

/** Busca JSON numa rota interna do admin e valida com o contrato. */
export async function fetchJson<T>(
  url: string,
  schema: z.ZodType<T>,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { signal, headers: { accept: 'application/json' } });
  if (response.status === HTTP_UNAUTHORIZED) {
    window.location.assign(EXPIRED_SESSION_URL);
    throw new SessionExpiredError();
  }
  if (!response.ok) {
    throw new Error(`Falha ao carregar ${url}: ${response.status}`);
  }
  return schema.parse(await response.json());
}
