import Link from 'next/link';
import { memo } from 'react';
import { ReportStatus } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { REPORTS_LABELS, STATUS_LABELS } from '../labels';
import { listHref } from '../lib/params';

const FILTER_OPTIONS: (ReportStatus | undefined)[] = [undefined, ...ReportStatus.options];

export interface StatusFilterProps {
  current?: ReportStatus;
}

function StatusFilterComponent({ current }: StatusFilterProps) {
  return (
    <nav aria-label={REPORTS_LABELS.filterLabel}>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {FILTER_OPTIONS.map((status) => {
          const active = status === current;
          return (
            <li key={status ?? 'all'}>
              <Link
                href={listHref({ page: 1, status })}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex rounded-full border px-3 py-1 text-sm font-medium no-underline transition-colors',
                  active
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-border bg-surface text-ink hover:border-primary',
                )}
              >
                {status ? STATUS_LABELS[status] : REPORTS_LABELS.allStatuses}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export const StatusFilter = memo(StatusFilterComponent);
