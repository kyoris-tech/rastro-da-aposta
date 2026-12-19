'use client';

import type { LegalRuleResponse } from '@rastro/contracts';
import { ChevronDownIcon, cn } from '@rastro/ui';
import { usePopover } from '../hooks/use-popover';
import { RULE_LABELS } from '../labels';
import { RuleDetails } from './RuleDetails';
import { RuleDot } from './RuleDot';

const CHEVRON_SIZE = 16;

export interface RulePopoverProps {
  rule: LegalRuleResponse;
  className?: string;
}

export function RulePopover({ rule, className }: RulePopoverProps) {
  const { open, toggle, rootRef, triggerRef, panelId } = usePopover();

  return (
    <div ref={rootRef} className={cn('relative min-w-0', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className={cn(
          'flex min-h-9 max-w-full cursor-pointer items-center gap-2 rounded-full border bg-surface px-3 text-sm transition-[border-color,box-shadow,background-color] duration-200 hover:bg-surface-2 sm:px-3.5',
          open ? 'border-primary shadow-float' : 'border-border',
        )}
      >
        <RuleDot />
        <span className="font-semibold whitespace-nowrap text-signal-strong">
          {RULE_LABELS.heading}
        </span>
        <span className="min-w-0 truncate text-ink max-sm:hidden">{rule.title}</span>
        <ChevronDownIcon
          size={CHEVRON_SIZE}
          className={cn(
            'flex-none text-muted transition-transform duration-300 ease-out-soft',
            open && 'rotate-180',
          )}
        />
      </button>
      <div
        id={panelId}
        className={cn(
          'absolute top-full right-0 z-30 mt-2 w-[min(24rem,calc(100vw-3rem))] origin-top-right rounded-2xl border border-border bg-surface p-4 shadow-panel transition-[opacity,transform,visibility] duration-200 ease-out-soft',
          open
            ? 'visible translate-y-0 scale-100 opacity-100'
            : 'invisible -translate-y-1 scale-95 opacity-0',
        )}
      >
        <p className="m-0 font-semibold text-ink">{rule.title}</p>
        <RuleDetails rule={rule} />
      </div>
    </div>
  );
}
