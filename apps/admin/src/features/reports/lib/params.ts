import { ReportStatus } from '@rastro/contracts';
import type { ReportListParams } from '../api.server';

export function parseListParams(
  raw: Record<string, string | string[] | undefined>,
): ReportListParams {
  const page = Number(Array.isArray(raw.page) ? raw.page[0] : raw.page);
  const status = ReportStatus.safeParse(Array.isArray(raw.status) ? raw.status[0] : raw.status);
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    status: status.success ? status.data : undefined,
  };
}

export function listHref({ page, status }: ReportListParams): string {
  const query = new URLSearchParams();
  if (page > 1) {
    query.set('page', String(page));
  }
  if (status) {
    query.set('status', status);
  }
  const search = query.toString();
  return search ? `/denuncias?${search}` : '/denuncias';
}
