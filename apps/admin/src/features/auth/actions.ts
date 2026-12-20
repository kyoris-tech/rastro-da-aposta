'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  AdminActivateInput,
  AdminForcedPasswordInput,
  AdminLoginInput,
  AdminLoginResponse,
  AdminSessionResponse,
} from '@rastro/contracts';
import { backendFetch } from '@/lib/http/backend-client';
import { HTTP_STATUS, LOGIN_PATH, SESSION_COOKIE } from './constants';
import { ACTIVATION_LABELS, LOGIN_LABELS } from './labels';
import { readSessionToken, requestClientIp } from './session.server';
import type { FormState, LoginState } from './types';

const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
} as const;

async function startSession(session: AdminSessionResponse): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, session.token, {
    ...SESSION_COOKIE_OPTIONS,
    expires: new Date(session.expiresAt),
  });
}

async function clearSessionCookie(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, '', { ...SESSION_COOKIE_OPTIONS, maxAge: 0 });
}

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = AdminLoginInput.safeParse({
    username: field(formData, 'username'),
    password: field(formData, 'password'),
    code: field(formData, 'code'),
  });
  if (!parsed.success) {
    return { status: 'error', message: LOGIN_LABELS.invalid };
  }

  let response: Response;
  try {
    response = await backendFetch('/v1/admin/auth/login', {
      method: 'POST',
      body: parsed.data,
      clientIp: await requestClientIp(),
    });
  } catch {
    return { status: 'error', message: LOGIN_LABELS.unavailable };
  }
  if (response.status === HTTP_STATUS.tooManyRequests) {
    return { status: 'error', message: LOGIN_LABELS.throttled };
  }
  if (!response.ok) {
    return {
      status: 'error',
      message:
        response.status === HTTP_STATUS.unauthorized
          ? LOGIN_LABELS.invalid
          : LOGIN_LABELS.unavailable,
    };
  }
  const outcome = AdminLoginResponse.safeParse(await response.json());
  if (!outcome.success) {
    return { status: 'error', message: LOGIN_LABELS.unavailable };
  }
  if (outcome.data.status === 'password_change_required') {
    return { status: 'idle', ticket: outcome.data.ticket };
  }
  await startSession(outcome.data);
  redirect('/');
}

export async function logoutAction(): Promise<void> {
  const session = await readSessionToken();
  if (session) {
    await backendFetch('/v1/admin/auth/logout', {
      method: 'POST',
      session,
      clientIp: await requestClientIp(),
    }).catch(() => undefined);
  }
  await clearSessionCookie();
  redirect(LOGIN_PATH);
}

export async function activateAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const password = field(formData, 'password');
  if (password !== field(formData, 'confirm')) {
    return { status: 'error', message: ACTIVATION_LABELS.mismatch };
  }
  const parsed = AdminActivateInput.safeParse({
    token: field(formData, 'token'),
    password,
    code: field(formData, 'code'),
  });
  if (!parsed.success) {
    return { status: 'error', message: ACTIVATION_LABELS.passwordHint };
  }

  let response: Response;
  try {
    response = await backendFetch('/v1/admin/auth/activation', {
      method: 'POST',
      body: parsed.data,
      clientIp: await requestClientIp(),
    });
  } catch {
    return { status: 'error', message: ACTIVATION_LABELS.unavailable };
  }
  if (response.status === HTTP_STATUS.badRequest) {
    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    return {
      status: 'error',
      message: typeof body?.message === 'string' ? body.message : ACTIVATION_LABELS.passwordHint,
    };
  }
  if (response.status === HTTP_STATUS.notFound) {
    return { status: 'error', message: ACTIVATION_LABELS.invalidLink };
  }
  if (response.status === HTTP_STATUS.tooManyRequests) {
    return { status: 'error', message: ACTIVATION_LABELS.throttled };
  }
  if (!response.ok) {
    return { status: 'error', message: ACTIVATION_LABELS.unavailable };
  }
  await clearSessionCookie();
  redirect(`${LOGIN_PATH}?ativado=1`);
}

export async function requiredPasswordAction(
  previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const ticket = previous.ticket ?? field(formData, 'ticket');
  const password = field(formData, 'password');
  if (password !== field(formData, 'confirm')) {
    return { status: 'error', message: LOGIN_LABELS.mismatch, ticket };
  }
  const parsed = AdminForcedPasswordInput.safeParse({ ticket, password });
  if (!parsed.success) {
    return { status: 'error', message: LOGIN_LABELS.newPasswordHint, ticket };
  }

  let response: Response;
  try {
    response = await backendFetch('/v1/admin/auth/password/required', {
      method: 'POST',
      body: parsed.data,
      clientIp: await requestClientIp(),
    });
  } catch {
    return { status: 'error', message: LOGIN_LABELS.unavailable, ticket };
  }
  if (response.status === HTTP_STATUS.notFound) {
    return { status: 'error', message: LOGIN_LABELS.ticketExpired };
  }
  if (response.status === HTTP_STATUS.badRequest) {
    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    return {
      status: 'error',
      message: typeof body?.message === 'string' ? body.message : LOGIN_LABELS.newPasswordHint,
      ticket,
    };
  }
  if (response.status === HTTP_STATUS.tooManyRequests) {
    return { status: 'error', message: LOGIN_LABELS.throttled, ticket };
  }
  const session = response.ok ? AdminSessionResponse.safeParse(await response.json()) : null;
  if (!session?.success) {
    return { status: 'error', message: LOGIN_LABELS.unavailable, ticket };
  }
  await startSession(session.data);
  redirect('/');
}
