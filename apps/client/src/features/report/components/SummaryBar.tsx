'use client';

import { memo } from 'react';
import type { ReportTargetsInput } from '@rastro/contracts';
import { Button, CheckIcon } from '@rastro/ui';
import { platformLabel } from '../constants';
import { SEND_LABELS } from '../labels';

const CHECK_SIZE = 15;

export interface SummaryBarProps {
  registered?: boolean;
  protocol?: string;
  onShowProtocol?: () => void;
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

function SummaryBarComponent({
  registered = false,
  protocol,
  onShowProtocol,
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
        {registered && protocol && onShowProtocol ? (
          <li className="flex">
            <button
              type="button"
              onClick={onShowProtocol}
              className="flex items-center gap-1 rounded-full bg-primary-tint px-3 py-1 text-sm font-semibold text-primary-strong hover:bg-primary/20"
            >
              <CheckIcon size={CHECK_SIZE} aria-hidden="true" />
              <span className="sr-only">{SEND_LABELS.registered}, ver protocolo </span>
              <span className="font-mono">{protocol}</span>
            </button>
          </li>
        ) : registered ? (
          <li className="flex">
            <span
              role="status"
              className="flex items-center gap-1 rounded-full bg-primary-tint px-3 py-1 text-sm font-semibold text-primary-strong"
            >
              <CheckIcon size={CHECK_SIZE} aria-hidden="true" />
              {SEND_LABELS.registered}
            </span>
          </li>
        ) : null}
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
