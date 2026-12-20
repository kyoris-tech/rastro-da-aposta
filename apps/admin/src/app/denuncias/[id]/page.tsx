import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { requireAdmin } from '@/features/auth/session.server';
import { fetchReport } from '@/features/reports/api.server';
import { ReportDetailScreen } from '@/features/reports/components/ReportDetailScreen';
import { REPORT_DETAIL_LABELS } from '@/features/reports/labels';
import { isReportId } from '@/features/reports/lib/params';
import { reportKeys } from '@/features/reports/query-keys';
import { getQueryClient } from '@/lib/query/query-client';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: REPORT_DETAIL_LABELS.title };

export default async function ReportPage({ params }: PageProps<'/denuncias/[id]'>) {
  const admin = await requireAdmin();
  const { id } = await params;
  if (!isReportId(id)) {
    notFound();
  }
  const queryClient = getQueryClient();
  const report = await queryClient.fetchQuery({
    queryKey: reportKeys.detail(id),
    queryFn: () => fetchReport(id),
  });
  if (!report) {
    notFound();
  }
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ReportDetailScreen admin={admin} id={id} />
    </HydrationBoundary>
  );
}
