import 'server-only';
import { AdminReportDetail, AdminReportListResponse, AdminReportStats } from '@rastro/contracts';
import { adminFetch } from '@/features/auth/session.server';
import type { ReportListParams } from './types';

const HTTP_NOT_FOUND = 404;

export type { ReportListParams } from './types';

export async function fetchReports({
  page,
  pageSize,
  status,
  q,
}: ReportListParams): Promise<AdminReportListResponse> {
  const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (status) {
    query.set('status', status);
  }
  if (q) {
    query.set('q', q);
  }
  const response = await adminFetch(`/v1/admin/reports?${query.toString()}`);
  if (!response.ok) {
    throw new Error(`Falha ao listar denúncias: ${response.status}`);
  }
  return AdminReportListResponse.parse(await response.json());
}

export async function fetchReport(id: string): Promise<AdminReportDetail | null> {
  const response = await adminFetch(`/v1/admin/reports/${encodeURIComponent(id)}`);
  if (response.status === HTTP_NOT_FOUND) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Falha ao carregar denúncia: ${response.status}`);
  }
  return AdminReportDetail.parse(await response.json());
}

export async function countWaitingReview(): Promise<number | null> {
  try {
    return (await fetchReports({ page: 1, pageSize: 10, status: 'READY_FOR_REVIEW' })).total;
  } catch {
    return null;
  }
}

export async function fetchReportStats(days: number): Promise<AdminReportStats> {
  const response = await adminFetch(`/v1/admin/reports/stats?days=${days}`);
  if (!response.ok) {
    throw new Error(`Falha ao carregar o painel: ${response.status}`);
  }
  return AdminReportStats.parse(await response.json());
}
