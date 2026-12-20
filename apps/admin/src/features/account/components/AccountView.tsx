import type { AdminProfile } from '@rastro/contracts';
import { AdminPageHeader } from '@/components/layout/AdminPageHeader';
import { AdminShell } from '@/components/layout/AdminShell';
import { ACCOUNT_LABELS } from '../labels';
import { PasswordForm } from './PasswordForm';
import { ProfileForm } from './ProfileForm';

export interface AccountViewProps {
  admin: AdminProfile;
}

export function AccountView({ admin }: AccountViewProps) {
  return (
    <AdminShell admin={admin} layout="flow">
      <AdminPageHeader
        back={{ href: '/', label: ACCOUNT_LABELS.back }}
        title={ACCOUNT_LABELS.title}
      />
      <div className="scroll-area grid min-h-0 flex-1 content-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-5">
        <ProfileForm admin={admin} />
        <PasswordForm />
      </div>
    </AdminShell>
  );
}
