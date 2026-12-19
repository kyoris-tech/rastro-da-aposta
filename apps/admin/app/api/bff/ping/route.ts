import { NextResponse } from 'next/server';
import { apiFetch } from '@/lib/api';

/** Testa a ligação navegador → BFF → API assinada. Remova quando houver rotas reais. */
export async function GET() {
  try {
    const res = await apiFetch('/v1/ping');
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 502 });
  }
}
