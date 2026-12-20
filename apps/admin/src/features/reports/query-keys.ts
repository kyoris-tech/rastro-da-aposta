import type { ReportListParams } from './types';

export const reportKeys = {
  all: ['reports'] as const,
  list: ({ page, pageSize, status, q }: ReportListParams) =>
    ['reports', 'list', { page, pageSize, status: status ?? null, q: q ?? null }] as const,
  detail: (id: string) => ['reports', 'detail', id] as const,
  stats: (days: number) => ['reports', 'stats', days] as const,
};
