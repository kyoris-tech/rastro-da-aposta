import Link from 'next/link';
import type { AdminReportListResponse, ReportStatus } from '@rastro/contracts';
import { AdminHeader } from '@/features/modules/components/AdminHeader';
import { REPORTS_LABELS } from '../labels';
import { pageCount } from '../lib/format';
import { Pagination } from './Pagination';
import { ReportsTable } from './ReportsTable';
import { StatusFilter } from './StatusFilter';

export interface ReportsViewProps {
  result: AdminReportListResponse;
  status?: ReportStatus;
}

export function ReportsView({ result, status }: ReportsViewProps) {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <AdminHeader />
      <div className="mt-10 flex animate-fade-up flex-col gap-6">
        <Link href="/" className="w-fit text-sm font-medium">
          ← {REPORTS_LABELS.back}
        </Link>
        <div>
          <h1 className="m-0 font-display text-3xl font-bold">{REPORTS_LABELS.title}</h1>
          <p className="mt-2 mb-0 max-w-2xl text-muted">{REPORTS_LABELS.lead}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StatusFilter current={status} />
          <p className="m-0 text-sm font-medium text-muted">{REPORTS_LABELS.total(result.total)}</p>
        </div>
        {result.data.length > 0 ? (
          <ReportsTable reports={result.data} />
        ) : (
          <p className="m-0 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-muted">
            {REPORTS_LABELS.empty}
          </p>
        )}
        <Pagination
          page={result.page}
          pages={pageCount(result.total, result.pageSize)}
          status={status}
        />
      </div>
    </main>
  );
}
