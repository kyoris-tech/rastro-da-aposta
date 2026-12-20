import Link from 'next/link';
import { memo } from 'react';
import type { AdminReportSummary } from '@rastro/contracts';
import { REPORTS_LABELS } from '../labels';
import { formatDateTime } from '../lib/format';
import { ProfileCell } from './ProfileCell';
import { StatusBadge } from './StatusBadge';

export interface ReportsTableProps {
  reports: AdminReportSummary[];
}

const HEAD_CELL =
  'sticky top-0 z-10 border-b border-border bg-surface-2 px-4 py-2.5 text-left text-xs font-semibold tracking-wide text-muted uppercase';
const CELL = 'px-4 py-2.5 align-top';

function ReportsTableComponent({ reports }: ReportsTableProps) {
  const { columns } = REPORTS_LABELS;
  return (
    <div className="scroll-area min-h-0 flex-1 overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr>
            <th scope="col" className={HEAD_CELL}>
              {columns.date}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.protocol}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.category}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.profile}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.links}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.codes}
            </th>
            <th scope="col" className={HEAD_CELL}>
              {columns.status}
            </th>
            <th scope="col" className={HEAD_CELL}>
              <span className="sr-only">{columns.open}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr
              key={report.id}
              className="cursor-default border-b border-border transition-colors last:border-0 hover:bg-surface-2"
            >
              <td className={CELL}>
                <Link href={`/denuncias/${report.id}`} className="font-medium">
                  {formatDateTime(report.createdAt)}
                </Link>
              </td>
              <td className={`${CELL} font-mono text-xs whitespace-nowrap`}>
                {report.protocol ? (
                  <Link href={`/denuncias/${report.id}`}>{report.protocol}</Link>
                ) : (
                  '—'
                )}
              </td>
              <td className={CELL}>{report.categoryName}</td>
              <td className={CELL}>
                <ProfileCell profile={report.profile} />
              </td>
              <td className={`${CELL} font-mono`}>{report.linkCount}</td>
              <td className={`${CELL} font-mono`}>{report.promoCodeCount}</td>
              <td className={CELL}>
                <StatusBadge status={report.status} />
              </td>
              <td className={`${CELL} text-right`}>
                <Link
                  href={`/denuncias/${report.id}`}
                  aria-label={REPORTS_LABELS.openReport(
                    report.protocol ?? formatDateTime(report.createdAt),
                  )}
                  className="inline-flex rounded-full border border-border px-3 py-0.5 text-xs font-semibold no-underline hover:border-primary"
                >
                  {REPORTS_LABELS.open}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const ReportsTable = memo(ReportsTableComponent);
