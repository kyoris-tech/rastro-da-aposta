import type { AdminProfile, AdminReportListResponse } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { AdminPageHeader } from '@/components/layout/AdminPageHeader';
import { AdminShell } from '@/components/layout/AdminShell';
import { REPORTS_LABELS } from '../labels';
import { pageCount } from '../lib/format';
import type { ReportListParams } from '../types';
import { Pagination } from './Pagination';
import { ReportSearch } from './ReportSearch';
import { ReportsTable } from './ReportsTable';
import { StatusFilter } from './StatusFilter';

export interface ReportsViewProps {
  admin: AdminProfile;
  result: AdminReportListResponse | undefined;
  params: ReportListParams;
  fetching?: boolean;
  failed?: boolean;
}

const MESSAGE =
  'm-0 rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-muted';

export function ReportsView({
  admin,
  result,
  params,
  fetching = false,
  failed = false,
}: ReportsViewProps) {
  const listParams = result ? { ...params, page: result.page, pageSize: result.pageSize } : params;
  return (
    <AdminShell admin={admin}>
      <AdminPageHeader
        back={{ href: '/', label: REPORTS_LABELS.back }}
        title={REPORTS_LABELS.title}
        aside={<ReportSearch key={params.q ?? ''} params={listParams} />}
      />
      <StatusFilter params={listParams} />
      <div
        aria-busy={fetching}
        className={cn(
          'mt-3 flex min-h-0 flex-1 flex-col transition-opacity',
          fetching && 'opacity-60',
        )}
      >
        {failed ? (
          <p role="alert" className={MESSAGE}>
            {REPORTS_LABELS.unavailable}
          </p>
        ) : !result ? (
          <p className={MESSAGE}>{REPORTS_LABELS.loading}</p>
        ) : result.data.length > 0 ? (
          <ReportsTable reports={result.data} />
        ) : (
          <p className={MESSAGE}>
            {params.q ? REPORTS_LABELS.emptySearch(params.q) : REPORTS_LABELS.empty}
          </p>
        )}
      </div>
      {result ? (
        <Pagination
          params={listParams}
          pages={pageCount(result.total, result.pageSize)}
          total={result.total}
        />
      ) : null}
    </AdminShell>
  );
}
