import 'server-only';
import { AdminUserListResponse, type AdminUserSummary } from '@rastro/contracts';
import { adminFetch } from '@/features/auth/session.server';

export async function fetchAdminUsers(): Promise<AdminUserSummary[]> {
  const response = await adminFetch('/v1/admin/users');
  if (!response.ok) {
    throw new Error(`Falha ao listar usuários: ${response.status}`);
  }
  return AdminUserListResponse.parse(await response.json()).data;
}
