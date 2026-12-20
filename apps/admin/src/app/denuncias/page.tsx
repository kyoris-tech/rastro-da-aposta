import type { Metadata } from 'next';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { requireAdmin } from '@/features/auth/session.server';
import { fetchReports } from '@/features/reports/api.server';
import { ReportsScreen } from '@/features/reports/components/ReportsScreen';
import { REPORTS_LABELS } from '@/features/reports/labels';
import { parseListParams } from '@/features/reports/lib/params';
import { reportKeys } from '@/features/reports/query-keys';
import { getQueryClient } from '@/lib/query/query-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: REPORTS_LABELS.title };

export default async function ReportsPage({ searchParams }: PageProps<'/denuncias'>) {
  const admin = await requireAdmin();
  const params = parseListParams(await searchParams);
  const queryClient = getQueryClient();
  await queryClient.fetchQuery({
    queryKey: reportKeys.list(params),
    queryFn: () => fetchReports(params),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ReportsScreen admin={admin} />
    </HydrationBoundary>
  );
}
