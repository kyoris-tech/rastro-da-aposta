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

const HEAD_CELL = 'px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted uppercase';
const CELL = 'px-4 py-3 align-top';

function ReportsTableComponent({ reports }: ReportsTableProps) {
  const { columns } = REPORTS_LABELS;
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead className="border-b border-border bg-surface-2">
          <tr>
            <th scope="col" className={HEAD_CELL}>
              {columns.date}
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
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr
              key={report.id}
              className="border-b border-border transition-colors last:border-0 hover:bg-surface-2"
            >
              <td className={CELL}>
                <Link href={`/denuncias/${report.id}`} className="font-medium">
                  {formatDateTime(report.createdAt)}
                </Link>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const ReportsTable = memo(ReportsTableComponent);
