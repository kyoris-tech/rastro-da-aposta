import type { Metadata } from 'next';
import { requireAdmin } from '@/features/auth/session.server';
import { fetchAdminUsers } from '@/features/users/api.server';
import { UsersView } from '@/features/users/components/UsersView';
import { USERS_LABELS } from '@/features/users/labels';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: USERS_LABELS.title };

export default async function UsersPage() {
  const admin = await requireAdmin(['ADMIN']);
  return <UsersView admin={admin} users={await fetchAdminUsers()} />;
}
