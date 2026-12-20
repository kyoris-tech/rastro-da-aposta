import {
  ADMIN_DEFAULT_PAGE_SIZE,
  ADMIN_PAGE_SIZES,
  ADMIN_STATS_PERIODS,
  ReportStatus,
} from '@rastro/contracts';
import type { ReportListParams } from '../types';

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
const SEARCH_MIN = 2;
const SEARCH_MAX = 64;

export function parseListParams(raw: RawParams): ReportListParams {
  const page = Number(first(raw.page));
  const pageSize = Number(first(raw.tamanho));
  const status = ReportStatus.safeParse(first(raw.status));
  const q = first(raw.q)?.trim().slice(0, SEARCH_MAX);
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    pageSize: (ADMIN_PAGE_SIZES as readonly number[]).includes(pageSize)
      ? pageSize
      : ADMIN_DEFAULT_PAGE_SIZE,
    status: status.success ? status.data : undefined,
    q: q && q.length >= SEARCH_MIN ? q : undefined,
  };
}

export function listHref({ page, pageSize, status, q }: Partial<ReportListParams>): string {
  const query = new URLSearchParams();
  if (q) {
    query.set('q', q);
  }
  if (status) {
    query.set('status', status);
  }
  if (pageSize && pageSize !== ADMIN_DEFAULT_PAGE_SIZE) {
    query.set('tamanho', String(pageSize));
  }
  if (page && page > 1) {
    query.set('page', String(page));
  }
  const search = query.toString();
  return search ? `/denuncias?${search}` : '/denuncias';
}

export type StatsPeriod = (typeof ADMIN_STATS_PERIODS)[number];
export const DEFAULT_STATS_PERIOD: StatsPeriod = 30;

export function parseStatsPeriod(raw: RawParams): StatsPeriod {
  const days = Number(first(raw.dias));
  return (ADMIN_STATS_PERIODS as readonly number[]).includes(days)
    ? (days as StatsPeriod)
    : DEFAULT_STATS_PERIOD;
}

/** Páginas a mostrar, com null no lugar das reticências. */
export function pageWindow(page: number, pages: number): (number | null)[] {
  const wanted = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
  const sorted = [...wanted].sort((a, b) => a - b);
  const result: (number | null)[] = [];
  for (const [index, value] of sorted.entries()) {
    const previous = sorted[index - 1];
    if (previous !== undefined && value - previous > 1) {
      result.push(value - previous === 2 ? value - 1 : null);
    }
    result.push(value);
  }
  return result;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isReportId(id: string): boolean {
  return UUID_PATTERN.test(id);
}

/** Query string da listagem, na forma que a rota interna e a página entendem. */
export function listSearch(params: ReportListParams): string {
  return listHref(params).replace('/denuncias', '');
}
