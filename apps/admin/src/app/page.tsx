import { requireAdmin } from '@/features/auth/session.server';
import { ModulesView } from '@/features/modules/components/ModulesView';
import { countWaitingReview } from '@/features/reports/api.server';

export const dynamic = 'force-dynamic';

export default async function AdminHomePage() {
  const admin = await requireAdmin();
  return <ModulesView admin={admin} waitingReview={await countWaitingReview()} />;
}
