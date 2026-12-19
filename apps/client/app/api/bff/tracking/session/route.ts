import { NextResponse } from 'next/server';
import { TrackingSessionInput } from '@rastro/contracts';
import { apiFetch } from '@/lib/api';

/**
 * Abre a sessão de acompanhamento. Valida a entrada antes de ir à API e repassa só o status.
 * O endpoint /v1/tracking/session da API entra com a história de acompanhamento (Sprint 3).
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = TrackingSessionInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
  }

  try {
    const res = await apiFetch('/v1/tracking/session', { method: 'POST', body: parsed.data });
    return NextResponse.json({ ok: res.ok }, { status: res.status });
  } catch {
    return NextResponse.json({ error: 'unavailable' }, { status: 502 });
  }
}
