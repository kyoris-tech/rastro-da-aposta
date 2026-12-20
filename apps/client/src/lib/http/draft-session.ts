import 'server-only';
import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import type { NextResponse } from 'next/server';
import { DRAFT_TOKEN_HEADER, DRAFT_TTL_SECONDS, DraftToken } from '@rastro/contracts';

const IS_PRODUCTION = process.env.NODE_ENV === 'production';
/** Cookie do rascunho (rp_draft). Em produção ganha o prefixo __Host-, que impede sobrescrita por subdomínio. */
export const DRAFT_COOKIE = IS_PRODUCTION ? '__Host-rp_draft' : 'rp_draft';
const TOKEN_BYTES = 32;

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'strict',
  secure: IS_PRODUCTION,
  path: '/',
} as const;

export async function readDraftToken(): Promise<string | null> {
  const token = DraftToken.safeParse((await cookies()).get(DRAFT_COOKIE)?.value);
  return token.success ? token.data : null;
}

export function newDraftToken(): string {
  return randomBytes(TOKEN_BYTES).toString('base64url');
}

export function draftHeaders(token: string): Record<string, string> {
  return { [DRAFT_TOKEN_HEADER]: token };
}

/** Renova o cookie a cada gravação: o rascunho vale 24 horas desde a última alteração. */
export function attachDraftCookie(response: NextResponse, token: string): NextResponse {
  response.cookies.set(DRAFT_COOKIE, token, { ...COOKIE_OPTIONS, maxAge: DRAFT_TTL_SECONDS });
  return response;
}

export function clearDraftCookie(response: NextResponse): NextResponse {
  response.cookies.set(DRAFT_COOKIE, '', { ...COOKIE_OPTIONS, maxAge: 0 });
  return response;
}
