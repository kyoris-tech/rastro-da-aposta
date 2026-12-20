'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import {
  AdminDisplayName,
  AdminInviteResponse,
  AdminRole,
  CreateAdminUserInput,
} from '@rastro/contracts';
import { HTTP_STATUS } from '@/features/auth/constants';
import { adminFetch, requireAdmin } from '@/features/auth/session.server';
import { USERS_LABELS } from './labels';
import type { UserActionState } from './types';

const USERS_PATH = '/usuarios';
const UserId = z.uuid();

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

async function errorFrom(response: Response): Promise<UserActionState> {
  if (response.status === HTTP_STATUS.conflict || response.status === HTTP_STATUS.badRequest) {
    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    return {
      status: 'error',
      message: typeof body?.message === 'string' ? body.message : USERS_LABELS.invalid,
    };
  }
  return { status: 'error', message: USERS_LABELS.unavailable };
}

async function invited(response: Response): Promise<UserActionState> {
  const invite = AdminInviteResponse.safeParse(await response.json());
  if (!invite.success) {
    return { status: 'error', message: USERS_LABELS.unavailable };
  }
  revalidatePath(USERS_PATH);
  return {
    status: 'invited',
    activationUrl: invite.data.activationUrl,
    expiresAt: invite.data.expiresAt,
    username: invite.data.user.username,
  };
}

export async function createUserAction(
  _previous: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  await requireAdmin(['ADMIN']);
  const parsed = CreateAdminUserInput.safeParse({
    username: field(formData, 'username'),
    displayName: field(formData, 'displayName'),
    role: field(formData, 'role'),
  });
  if (!parsed.success) {
    return { status: 'error', message: USERS_LABELS.invalid };
  }
  const response = await adminFetch('/v1/admin/users', { method: 'POST', body: parsed.data });
  return response.ok ? invited(response) : errorFrom(response);
}

export async function resetAccessAction(
  _previous: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  await requireAdmin(['ADMIN']);
  const id = UserId.safeParse(field(formData, 'id'));
  if (!id.success) {
    return { status: 'error', message: USERS_LABELS.invalid };
  }
  const response = await adminFetch(`/v1/admin/users/${id.data}/reset`, { method: 'POST' });
  return response.ok ? invited(response) : errorFrom(response);
}

export async function updateUserAction(
  _previous: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  await requireAdmin(['ADMIN']);
  const id = UserId.safeParse(field(formData, 'id'));
  const role = AdminRole.optional().safeParse(field(formData, 'role') || undefined);
  const displayName = AdminDisplayName.optional().safeParse(
    field(formData, 'displayName') || undefined,
  );
  const activeRaw = field(formData, 'active');
  if (
    !id.success ||
    !role.success ||
    !displayName.success ||
    (!role.data && !activeRaw && !displayName.data)
  ) {
    return { status: 'error', message: USERS_LABELS.invalid };
  }
  const body = {
    ...(role.data ? { role: role.data } : {}),
    ...(displayName.data ? { displayName: displayName.data } : {}),
    ...(activeRaw ? { active: activeRaw === 'true' } : {}),
  };
  const response = await adminFetch(`/v1/admin/users/${id.data}`, { method: 'PATCH', body });
  if (!response.ok) {
    return errorFrom(response);
  }
  revalidatePath(USERS_PATH);
  return { status: 'saved', message: USERS_LABELS.saved };
}

export async function requirePasswordChangeAction(
  _previous: UserActionState,
  formData: FormData,
): Promise<UserActionState> {
  await requireAdmin(['ADMIN']);
  const id = UserId.safeParse(field(formData, 'id'));
  if (!id.success) {
    return { status: 'error', message: USERS_LABELS.invalid };
  }
  const response = await adminFetch(`/v1/admin/users/${id.data}/require-password-change`, {
    method: 'POST',
  });
  if (!response.ok) {
    return errorFrom(response);
  }
  revalidatePath(USERS_PATH);
  return { status: 'saved', message: USERS_LABELS.requested };
}
