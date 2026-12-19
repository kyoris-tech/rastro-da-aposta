import type { Metadata } from 'next';
import { fetchReports } from '@/features/reports/api.server';
import { ReportsView } from '@/features/reports/components/ReportsView';
import { REPORTS_LABELS } from '@/features/reports/labels';
import { parseListParams } from '@/features/reports/lib/params';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: REPORTS_LABELS.title };

export default async function ReportsPage({ searchParams }: PageProps<'/denuncias'>) {
  const params = parseListParams(await searchParams);
  const result = await fetchReports(params);
  return <ReportsView result={result} status={params.status} />;
}
