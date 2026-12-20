'use client';

import { memo } from 'react';
import { ReportStatus } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { REPORTS_LABELS, STATUS_LABELS } from '../labels';
import type { ReportListParams } from '../types';
import { ClientLink } from '@/components/navigation/ClientLink';
import { listHref } from '../lib/params';

const FILTER_OPTIONS: (ReportStatus | undefined)[] = [undefined, ...ReportStatus.options];

export interface StatusFilterProps {
  params: ReportListParams;
}

function StatusFilterComponent({ params }: StatusFilterProps) {
  const current = params.status;
  return (
    <nav aria-label={REPORTS_LABELS.filterLabel}>
      <ul className="scroll-area m-0 flex list-none gap-1.5 overflow-x-auto p-0 pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {FILTER_OPTIONS.map((status) => {
          const active = status === current;
          return (
            <li key={status ?? 'all'}>
              <ClientLink
                href={listHref({ ...params, page: 1, status })}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex rounded-full border px-3 py-1 text-sm font-medium whitespace-nowrap no-underline transition-colors',
                  active
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-border bg-surface text-ink hover:border-primary',
                )}
              >
                {status ? STATUS_LABELS[status] : REPORTS_LABELS.allStatuses}
              </ClientLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export const StatusFilter = memo(StatusFilterComponent);
