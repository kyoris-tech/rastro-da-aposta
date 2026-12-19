import 'server-only';
import { AdminReportDetail, AdminReportListResponse, type ReportStatus } from '@rastro/contracts';
import { backendFetch } from '@/lib/http/backend-client';

const HTTP_NOT_FOUND = 404;

export interface ReportListParams {
  page: number;
  status?: ReportStatus;
}

export async function fetchReports({
  page,
  status,
}: ReportListParams): Promise<AdminReportListResponse> {
  const query = new URLSearchParams({ page: String(page) });
  if (status) {
    query.set('status', status);
  }
  const response = await backendFetch(`/v1/admin/reports?${query.toString()}`);
  if (!response.ok) {
    throw new Error(`Falha ao listar denúncias: ${response.status}`);
  }
  return AdminReportListResponse.parse(await response.json());
}

export async function fetchReport(id: string): Promise<AdminReportDetail | null> {
  const response = await backendFetch(`/v1/admin/reports/${encodeURIComponent(id)}`);
  if (response.status === HTTP_NOT_FOUND) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Falha ao carregar denúncia: ${response.status}`);
  }
  return AdminReportDetail.parse(await response.json());
}
