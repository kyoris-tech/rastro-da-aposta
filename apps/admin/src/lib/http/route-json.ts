import 'server-only';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { NextResponse } from 'next/server';

const HTTP_UNAUTHORIZED = 401;
const HTTP_NOT_FOUND = 404;
const HTTP_BAD_GATEWAY = 502;

/** Responde JSON para as rotas internas; sessão vencida vira 401 em vez de redirecionar. */
export async function routeJson<T>(load: () => Promise<T | null>): Promise<NextResponse> {
  try {
    const data = await load();
    return data === null
      ? NextResponse.json({ error: 'not_found' }, { status: HTTP_NOT_FOUND })
      : NextResponse.json(data, { headers: { 'cache-control': 'no-store' } });
  } catch (error) {
    if (isRedirectError(error)) {
      return NextResponse.json({ error: 'session_expired' }, { status: HTTP_UNAUTHORIZED });
    }
    return NextResponse.json({ error: 'unavailable' }, { status: HTTP_BAD_GATEWAY });
  }
}
