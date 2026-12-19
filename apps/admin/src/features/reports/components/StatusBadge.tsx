import { memo } from 'react';
import type { ReportStatus } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { STATUS_LABELS } from '../labels';

const STATUS_TONE: Record<ReportStatus, string> = {
  DRAFT: 'bg-surface-2 text-muted',
  ANALYZING: 'bg-surface-2 text-ink',
  READY_FOR_REVIEW: 'bg-signal-tint text-signal-strong',
  FINALIZED: 'bg-primary-tint text-primary-strong',
  SPAM: 'bg-surface-2 text-muted line-through',
  INVALID: 'bg-surface-2 text-muted',
};

export interface StatusBadgeProps {
  status: ReportStatus;
}

function StatusBadgeComponent({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        STATUS_TONE[status],
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

export const StatusBadge = memo(StatusBadgeComponent);
