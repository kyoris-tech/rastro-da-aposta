import type { ReportStatus } from '@rastro/contracts';

export interface ReportListParams {
  page: number;
  pageSize: number;
  status?: ReportStatus;
  q?: string;
}
