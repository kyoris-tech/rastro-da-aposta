'use client';

import { memo } from 'react';
import type { ReportTargetsInput } from '@rastro/contracts';
import { Button, CheckIcon, cn } from '@rastro/ui';
import { platformLabel } from '../constants';
import { SEND_LABELS } from '../labels';
import type { RegistrationStatus } from '../types';

export interface SummaryBarProps {
  registration: RegistrationStatus;
  onRetry: () => void;
  categoryName: string;
  targets: ReportTargetsInput;
  onEditCategory: () => void;
  onEditTargets: () => void;
}

function SummaryChip({ children }: { children: string }) {
  return (
    <li className="rounded-full bg-surface-2 px-3 py-1 text-sm font-medium [overflow-wrap:anywhere] text-ink">
      {children}
    </li>
  );
}

const REGISTRATION_TONE: Record<RegistrationStatus, string> = {
  verifying: 'text-muted',
  saving: 'text-muted',
  'rate-limited': 'text-signal-strong',
  saved: 'text-primary-strong',
  error: 'text-signal-strong',
};

function RegistrationBadge({
  status,
  onRetry,
}: {
  status: RegistrationStatus;
  onRetry: () => void;
}) {
  return (
    <p
      role="status"
      className={cn('m-0 flex items-center gap-1.5 text-sm font-medium', REGISTRATION_TONE[status])}
    >
      {status === 'saved' ? <CheckIcon aria-hidden className="size-4 animate-pop-in" /> : null}
      {SEND_LABELS.registration[status]}
      {status === 'error' || status === 'rate-limited' ? (
        <Button variant="ghost" size="sm" onClick={onRetry} className="px-2 text-primary-strong">
          {SEND_LABELS.registration.retry}
        </Button>
      ) : null}
    </p>
  );
}

function SummaryBarComponent({
  registration,
  onRetry,
  categoryName,
  targets,
  onEditCategory,
  onEditTargets,
}: SummaryBarProps) {
  return (
    <div className="flex animate-fade-up flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-border bg-surface px-4 py-2.5">
      <ul
        aria-label={SEND_LABELS.summaryLabel}
        className="m-0 flex min-w-0 flex-1 list-none flex-wrap gap-2 p-0"
      >
        <SummaryChip>{categoryName}</SummaryChip>
        {targets.profile ? (
          <SummaryChip>{`@${targets.profile.handle} · ${platformLabel(targets.profile.platform)}`}</SummaryChip>
        ) : null}
        {targets.links.length > 0 ? (
          <SummaryChip>{SEND_LABELS.links(targets.links.length)}</SummaryChip>
        ) : null}
        {targets.promoCodes.length > 0 ? (
          <SummaryChip>{SEND_LABELS.promoCodes(targets.promoCodes.length)}</SummaryChip>
        ) : null}
      </ul>
      <RegistrationBadge status={registration} onRetry={onRetry} />
      <div className="flex flex-wrap gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onEditCategory}
          className="px-3 text-primary-strong"
        >
          {SEND_LABELS.editCategory}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onEditTargets}
          className="px-3 text-primary-strong"
        >
          {SEND_LABELS.editTargets}
        </Button>
      </div>
    </div>
  );
}

export const SummaryBar = memo(SummaryBarComponent);
