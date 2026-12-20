import type { Metadata } from 'next';
import { AccountView } from '@/features/account/components/AccountView';
import { ACCOUNT_LABELS } from '@/features/account/labels';
import { requireAdmin } from '@/features/auth/session.server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: ACCOUNT_LABELS.title };

export default async function AccountPage() {
  return <AccountView admin={await requireAdmin()} />;
}
