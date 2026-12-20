'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AdminReportDetail, AdminReportListResponse, AdminReportStats } from '@rastro/contracts';
import { fetchJson } from '@/lib/query/fetch-json';
import type { ReportListParams } from './types';
import { reportKeys } from './query-keys';
import { listSearch } from './lib/params';

export function useReportsQuery(params: ReportListParams) {
  return useQuery({
    queryKey: reportKeys.list(params),
    queryFn: ({ signal }) =>
      fetchJson(
        `/api/admin/reports${listSearch({ ...params, page: params.page })}`,
        AdminReportListResponse,
        signal,
      ),
    placeholderData: keepPreviousData,
  });
}

export function useReportQuery(id: string) {
  return useQuery({
    queryKey: reportKeys.detail(id),
    queryFn: ({ signal }) =>
      fetchJson(`/api/admin/reports/${encodeURIComponent(id)}`, AdminReportDetail, signal),
  });
}

export function useReportStatsQuery(days: number) {
  return useQuery({
    queryKey: reportKeys.stats(days),
    queryFn: ({ signal }) =>
      fetchJson(`/api/admin/reports/stats?dias=${days}`, AdminReportStats, signal),
    placeholderData: keepPreviousData,
  });
}
