'use client';

import { memo } from 'react';
import { ADMIN_PAGE_SIZES } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import type { ReportListParams } from '../types';
import { REPORTS_LABELS } from '../labels';
import { ClientLink } from '@/components/navigation/ClientLink';
import { listHref, pageWindow } from '../lib/params';

export interface PaginationProps {
  params: ReportListParams;
  pages: number;
  total: number;
}

const CHIP =
  'inline-flex min-w-8 items-center justify-center rounded-full border px-2.5 py-1 text-sm font-medium no-underline transition-colors';
const IDLE = 'border-border bg-surface text-ink hover:border-primary';
const ACTIVE = 'border-primary bg-primary text-on-primary';

function PaginationComponent({ params, pages, total }: PaginationProps) {
  const { page, pageSize } = params;
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);

  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p className="m-0 text-sm text-muted" aria-live="polite">
        {REPORTS_LABELS.range(from, to, total)}
      </p>
      {pages > 1 ? (
        <nav aria-label={REPORTS_LABELS.pagination}>
          <ul className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
            <li>
              {page > 1 ? (
                <ClientLink
                  href={listHref({ ...params, page: page - 1 })}
                  className={cn(CHIP, IDLE)}
                >
                  {REPORTS_LABELS.previous}
                </ClientLink>
              ) : null}
            </li>
            {pageWindow(page, pages).map((number, index) =>
              number === null ? (
                <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted">
                  …
                </li>
              ) : (
                <li key={number}>
                  <ClientLink
                    href={listHref({ ...params, page: number })}
                    aria-label={REPORTS_LABELS.goToPage(number)}
                    aria-current={number === page ? 'page' : undefined}
                    className={cn(CHIP, number === page ? ACTIVE : IDLE)}
                  >
                    {number}
                  </ClientLink>
                </li>
              ),
            )}
            <li>
              {page < pages ? (
                <ClientLink
                  href={listHref({ ...params, page: page + 1 })}
                  className={cn(CHIP, IDLE)}
                >
                  {REPORTS_LABELS.next}
                </ClientLink>
              ) : null}
            </li>
          </ul>
        </nav>
      ) : null}
      <nav aria-label={REPORTS_LABELS.perPage} className="flex items-center gap-1.5">
        <span className="text-sm text-muted" aria-hidden="true">
          {REPORTS_LABELS.perPage}
        </span>
        <ul className="m-0 flex list-none gap-1 p-0">
          {ADMIN_PAGE_SIZES.map((size) => (
            <li key={size}>
              <ClientLink
                href={listHref({ ...params, pageSize: size, page: 1 })}
                aria-label={REPORTS_LABELS.perPageOption(size)}
                aria-current={size === pageSize ? 'true' : undefined}
                className={cn(CHIP, size === pageSize ? ACTIVE : IDLE)}
              >
                {size}
              </ClientLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export const Pagination = memo(PaginationComponent);
