import { memo } from 'react';
import type { LegalRuleResponse } from '@rastro/contracts';
import { formatLongDate } from '@/lib/format';
import { RULE_LABELS } from '../labels';

export interface RuleDetailsProps {
  rule: LegalRuleResponse;
}

function RuleDetailsComponent({ rule }: RuleDetailsProps) {
  return (
    <>
      <p className="m-0 mt-1 text-sm text-muted">{rule.summary}</p>
      <p className="m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        <span>{RULE_LABELS.since(formatLongDate(rule.validFrom.slice(0, 10)))}</span>
        <a href={rule.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-medium">
          {RULE_LABELS.source} <span className="sr-only">{RULE_LABELS.newTab}</span>
        </a>
      </p>
    </>
  );
}

export const RuleDetails = memo(RuleDetailsComponent);
