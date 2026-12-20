import type { AdminProfile, AdminUserSummary } from '@rastro/contracts';
import { AdminPageHeader } from '@/components/layout/AdminPageHeader';
import { AdminShell } from '@/components/layout/AdminShell';
import { USERS_LABELS } from '../labels';
import { UsersWorkspace } from './UsersWorkspace';

export interface UsersViewProps {
  admin: AdminProfile;
  users: AdminUserSummary[];
}

export function UsersView({ admin, users }: UsersViewProps) {
  return (
    <AdminShell admin={admin}>
      <AdminPageHeader back={{ href: '/', label: USERS_LABELS.back }} title={USERS_LABELS.title} />
      <UsersWorkspace users={users} selfId={admin.id} />
    </AdminShell>
  );
}
