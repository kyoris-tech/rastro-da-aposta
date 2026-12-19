import Link from 'next/link';
import { memo } from 'react';
import type { ReportStatus } from '@rastro/contracts';
import { REPORTS_LABELS } from '../labels';
import { listHref } from '../lib/params';

export interface PaginationProps {
  page: number;
  pages: number;
  status?: ReportStatus;
}

const PAGE_LINK =
  'rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium no-underline hover:border-primary';

function PaginationComponent({ page, pages, status }: PaginationProps) {
  if (pages <= 1) {
    return null;
  }
  return (
    <nav
      aria-label={REPORTS_LABELS.pageOf(page, pages)}
      className="flex items-center justify-between gap-3"
    >
      {page > 1 ? (
        <Link href={listHref({ page: page - 1, status })} className={PAGE_LINK}>
          {REPORTS_LABELS.previous}
        </Link>
      ) : (
        <span />
      )}
      <span className="text-sm text-muted">{REPORTS_LABELS.pageOf(page, pages)}</span>
      {page < pages ? (
        <Link href={listHref({ page: page + 1, status })} className={PAGE_LINK}>
          {REPORTS_LABELS.next}
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export const Pagination = memo(PaginationComponent);
