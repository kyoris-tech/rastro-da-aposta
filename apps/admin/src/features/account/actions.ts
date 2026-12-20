'use server';

import { revalidatePath } from 'next/cache';
import { AdminChangePasswordInput, UpdateAdminProfileInput } from '@rastro/contracts';
import { HTTP_STATUS } from '@/features/auth/constants';
import { adminFetch } from '@/features/auth/session.server';
import type { FormState } from '@/features/auth/types';
import { ACCOUNT_LABELS } from './labels';

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

async function failure(response: Response): Promise<FormState> {
  if (response.status === HTTP_STATUS.badRequest) {
    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    return {
      status: 'error',
      message: typeof body?.message === 'string' ? body.message : ACCOUNT_LABELS.invalid,
    };
  }
  if (response.status === HTTP_STATUS.tooManyRequests) {
    return { status: 'error', message: ACCOUNT_LABELS.throttled };
  }
  return { status: 'error', message: ACCOUNT_LABELS.unavailable };
}

export async function updateProfileAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = UpdateAdminProfileInput.safeParse({ displayName: field(formData, 'displayName') });
  if (!parsed.success) {
    return { status: 'error', message: ACCOUNT_LABELS.invalid };
  }
  const response = await adminFetch('/v1/admin/auth/me', { method: 'PATCH', body: parsed.data });
  if (!response.ok) {
    return failure(response);
  }
  revalidatePath('/', 'layout');
  return { status: 'saved', message: ACCOUNT_LABELS.profileSaved };
}

export async function changePasswordAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const password = field(formData, 'password');
  if (password !== field(formData, 'confirm')) {
    return { status: 'error', message: ACCOUNT_LABELS.mismatch };
  }
  const parsed = AdminChangePasswordInput.safeParse({
    currentPassword: field(formData, 'currentPassword'),
    password,
    code: field(formData, 'code'),
  });
  if (!parsed.success) {
    return { status: 'error', message: ACCOUNT_LABELS.newPasswordHint };
  }
  const response = await adminFetch('/v1/admin/auth/password', {
    method: 'POST',
    body: parsed.data,
  });
  return response.ok
    ? { status: 'saved', message: ACCOUNT_LABELS.passwordSaved }
    : failure(response);
}
