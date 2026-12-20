'use client';

import type { AdminProfile } from '@rastro/contracts';
import { AdminShell } from '@/components/layout/AdminShell';
import { REPORT_DETAIL_LABELS } from '../labels';
import { useReportQuery } from '../queries';
import { ReportDetailView } from './ReportDetailView';

export function ReportDetailScreen({ admin, id }: { admin: AdminProfile; id: string }) {
  const { data } = useReportQuery(id);
  if (!data) {
    return (
      <AdminShell admin={admin}>
        <p role="alert" className="m-0 text-muted">
          {REPORT_DETAIL_LABELS.unavailable}
        </p>
      </AdminShell>
    );
  }
  return <ReportDetailView admin={admin} report={data} />;
}
