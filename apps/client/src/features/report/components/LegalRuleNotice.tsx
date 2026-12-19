import { memo } from 'react';
import type { LegalRuleResponse } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { RULE_LABELS } from '../labels';
import { RuleDetails } from './RuleDetails';
import { RuleDot } from './RuleDot';

const HEADING_ID = 'regra-vigente';

export interface LegalRuleNoticeProps {
  rule: LegalRuleResponse;
  className?: string;
}

function LegalRuleNoticeComponent({ rule, className }: LegalRuleNoticeProps) {
  return (
    <aside
      aria-labelledby={HEADING_ID}
      className={cn('animate-fade-up rounded-2xl border border-border bg-surface p-5', className)}
    >
      <p
        id={HEADING_ID}
        className="m-0 flex items-center gap-2 text-sm font-semibold text-signal-strong"
      >
        <RuleDot />
        {RULE_LABELS.heading}
      </p>
      <p className="m-0 mt-2 font-semibold text-ink">{rule.title}</p>
      <RuleDetails rule={rule} />
    </aside>
  );
}

export const LegalRuleNotice = memo(LegalRuleNoticeComponent);
