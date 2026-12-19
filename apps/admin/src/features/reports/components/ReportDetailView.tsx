import Link from 'next/link';
import type { AdminReportDetail } from '@rastro/contracts';
import { Card } from '@rastro/ui';
import { AdminHeader } from '@/features/modules/components/AdminHeader';
import { PLATFORM_LABELS, REPORT_DETAIL_LABELS } from '../labels';
import { formatDateTime } from '../lib/format';
import { DetailList } from './DetailList';
import { StatusBadge } from './StatusBadge';

export interface ReportDetailViewProps {
  report: AdminReportDetail;
}

export function ReportDetailView({ report }: ReportDetailViewProps) {
  const profile = report.profile
    ? [
        `@${report.profile.handle} · ${PLATFORM_LABELS[report.profile.platform] ?? report.profile.platform}`,
      ]
    : [];
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <AdminHeader />
      <div className="mt-10 flex animate-fade-up flex-col gap-6">
        <Link href="/denuncias" className="w-fit text-sm font-medium">
          ← {REPORT_DETAIL_LABELS.back}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 font-display text-3xl font-bold">{report.category.name}</h1>
          <StatusBadge status={report.status} />
        </div>
        <dl className="m-0 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-muted">{REPORT_DETAIL_LABELS.receivedAt}</dt>
          <dd className="m-0">{formatDateTime(report.createdAt)}</dd>
          <dt className="text-muted">{REPORT_DETAIL_LABELS.updatedAt}</dt>
          <dd className="m-0">{formatDateTime(report.updatedAt)}</dd>
          <dt className="text-muted">ID</dt>
          <dd className="m-0 font-mono text-xs [overflow-wrap:anywhere]">{report.id}</dd>
        </dl>
        <Card className="flex flex-col gap-6">
          <DetailList title={REPORT_DETAIL_LABELS.profile} items={profile} />
          <DetailList title={REPORT_DETAIL_LABELS.links} items={report.links} mono />
          <DetailList title={REPORT_DETAIL_LABELS.codes} items={report.promoCodes} mono />
        </Card>
        <p className="m-0 text-sm text-muted">{REPORT_DETAIL_LABELS.externalLinkNote}</p>
      </div>
    </main>
  );
}
