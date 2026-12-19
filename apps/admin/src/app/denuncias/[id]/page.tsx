import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchReport } from '@/features/reports/api.server';
import { ReportDetailView } from '@/features/reports/components/ReportDetailView';
import { REPORT_DETAIL_LABELS } from '@/features/reports/labels';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: REPORT_DETAIL_LABELS.title };

export default async function ReportPage({ params }: PageProps<'/denuncias/[id]'>) {
  const { id } = await params;
  const report = UUID_PATTERN.test(id) ? await fetchReport(id) : null;
  if (!report) {
    notFound();
  }
  return <ReportDetailView report={report} />;
}
