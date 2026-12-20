import { NextResponse } from 'next/server';
import { ReportDraftResponse, ReportDraftState } from '@rastro/contracts';
import { backendUnavailable, invalidInput } from '@/lib/http/bff-response';
import { backendFetch } from '@/lib/http/backend-client';
import { clientIpFrom } from '@/lib/http/client-ip';
import {
  attachDraftCookie,
  clearDraftCookie,
  draftHeaders,
  newDraftToken,
  readDraftToken,
} from '@/lib/http/draft-session';

const HTTP_NOT_FOUND = 404;
const HTTP_NO_CONTENT = 204;

export async function GET() {
  const token = await readDraftToken();
  if (!token) {
    return new NextResponse(null, { status: HTTP_NO_CONTENT });
  }
  try {
    const response = await backendFetch('/v1/drafts', { headers: draftHeaders(token) });
    if (response.status === HTTP_NOT_FOUND) {
      return clearDraftCookie(new NextResponse(null, { status: HTTP_NO_CONTENT }));
    }
    const stored = response.ok ? ReportDraftResponse.safeParse(await response.json()) : null;
    return stored?.success ? NextResponse.json(stored.data) : backendUnavailable();
  } catch {
    return backendUnavailable();
  }
}

export async function PUT(request: Request) {
  const draft = ReportDraftState.safeParse(await request.json().catch(() => null));
  if (!draft.success) {
    return invalidInput();
  }
  const token = (await readDraftToken()) ?? newDraftToken();
  try {
    const response = await backendFetch('/v1/drafts', {
      method: 'PUT',
      body: draft.data,
      headers: draftHeaders(token),
      clientIp: clientIpFrom(request.headers),
    });
    if (!response.ok) {
      return NextResponse.json({ error: 'rejected' }, { status: response.status });
    }
    return attachDraftCookie(new NextResponse(null, { status: HTTP_NO_CONTENT }), token);
  } catch {
    return backendUnavailable();
  }
}

export async function DELETE() {
  const token = await readDraftToken();
  if (token) {
    await backendFetch('/v1/drafts', { method: 'DELETE', headers: draftHeaders(token) }).catch(
      () => undefined,
    );
  }
  return clearDraftCookie(new NextResponse(null, { status: HTTP_NO_CONTENT }));
}
