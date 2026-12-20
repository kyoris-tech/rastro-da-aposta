import 'server-only';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { AdminProfile, type AdminRole } from '@rastro/contracts';
import { backendFetch, type BackendRequest } from '@/lib/http/backend-client';
import { clientIpFrom } from '@/lib/http/client-ip';
import { HTTP_STATUS, LOGIN_PATH, SESSION_COOKIE } from './constants';

export async function readSessionToken(): Promise<string | null> {
  return (await cookies()).get(SESSION_COOKIE)?.value ?? null;
}

export async function requestClientIp(): Promise<string | null> {
  return clientIpFrom(await headers());
}

export const getCurrentAdmin = cache(async (): Promise<AdminProfile | null> => {
  const session = await readSessionToken();
  if (!session) {
    return null;
  }
  const response = await backendFetch('/v1/admin/auth/me', {
    session,
    clientIp: await requestClientIp(),
  }).catch(() => null);
  if (!response?.ok) {
    return null;
  }
  const parsed = AdminProfile.safeParse(await response.json());
  return parsed.success ? parsed.data : null;
});

export async function requireAdmin(roles?: readonly AdminRole[]): Promise<AdminProfile> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect(`${LOGIN_PATH}?sessao=expirada`);
  }
  if (roles && !roles.includes(admin.role)) {
    redirect('/');
  }
  return admin;
}

export async function adminFetch(
  path: string,
  request: Omit<BackendRequest, 'session' | 'clientIp'> = {},
): Promise<Response> {
  const response = await backendFetch(path, {
    ...request,
    session: await readSessionToken(),
    clientIp: await requestClientIp(),
  });
  if (response.status === HTTP_STATUS.unauthorized) {
    redirect(`${LOGIN_PATH}?sessao=expirada`);
  }
  return response;
}
