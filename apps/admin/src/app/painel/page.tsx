import type { Metadata } from 'next';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { requireAdmin } from '@/features/auth/session.server';
import { DashboardScreen } from '@/features/dashboard/components/DashboardScreen';
import { DASHBOARD_LABELS } from '@/features/dashboard/labels';
import { fetchReportStats } from '@/features/reports/api.server';
import { parseStatsPeriod } from '@/features/reports/lib/params';
import { reportKeys } from '@/features/reports/query-keys';
import { getQueryClient } from '@/lib/query/query-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: DASHBOARD_LABELS.title };

export default async function DashboardPage({ searchParams }: PageProps<'/painel'>) {
  const admin = await requireAdmin();
  const days = parseStatsPeriod(await searchParams);
  const queryClient = getQueryClient();
  await queryClient.fetchQuery({
    queryKey: reportKeys.stats(days),
    queryFn: () => fetchReportStats(days),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardScreen admin={admin} />
    </HydrationBoundary>
  );
}
