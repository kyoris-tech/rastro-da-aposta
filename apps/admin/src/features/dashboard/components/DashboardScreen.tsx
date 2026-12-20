'use client';

import { useSearchParams } from 'next/navigation';
import type { AdminProfile } from '@rastro/contracts';
import { AdminShell } from '@/components/layout/AdminShell';
import { parseStatsPeriod } from '@/features/reports/lib/params';
import { useReportStatsQuery } from '@/features/reports/queries';
import { DASHBOARD_LABELS } from '../labels';
import { DashboardView } from './DashboardView';

export function DashboardScreen({ admin }: { admin: AdminProfile }) {
  const days = parseStatsPeriod(Object.fromEntries(useSearchParams()));
  const { data, isFetching } = useReportStatsQuery(days);
  if (!data) {
    return (
      <AdminShell admin={admin} layout="flow">
        <p role="alert" className="m-0 text-muted">
          {DASHBOARD_LABELS.unavailable}
        </p>
      </AdminShell>
    );
  }
  return <DashboardView admin={admin} stats={data} days={days} fetching={isFetching} />;
}
