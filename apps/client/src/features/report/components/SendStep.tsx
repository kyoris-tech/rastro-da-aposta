'use client';

import { memo, useMemo } from 'react';
import type {
  CategoryResponse,
  LegalRuleResponse,
  PlatformChannelResponse,
  ReportTargetsInput,
} from '@rastro/contracts';
import { staggerStyle } from '@/lib/motion';
import { SEND_LABELS } from '../labels';
import { useReportRegistration } from '../hooks/use-report-registration';
import { channelsForReport } from '../lib/select-channels';
import { GovernmentDestination } from './GovernmentDestination';
import { HumanCheck } from './HumanCheck';
import { PlatformDestination } from './PlatformDestination';
import { StepHeading } from './StepHeading';
import { SummaryBar } from './SummaryBar';

export interface SendStepProps {
  clientRef: string;
  turnstileSiteKey: string | null;
  verified: boolean;
  onVerified: () => void;
  category: CategoryResponse;
  targets: ReportTargetsInput;
  channels: PlatformChannelResponse[];
  rule: LegalRuleResponse | null;
  onEditCategory: () => void;
  onEditTargets: () => void;
}

function SendStepComponent({
  clientRef,
  turnstileSiteKey,
  verified,
  onVerified,
  category,
  targets,
  channels,
  rule,
  onEditCategory,
  onEditTargets,
}: SendStepProps) {
  const registration = useReportRegistration(clientRef, category.slug, targets, {
    siteKey: turnstileSiteKey,
    verified,
    onVerified,
  });
  const available = useMemo(
    () => channelsForReport(category, targets, channels),
    [category, targets, channels],
  );

  return (
    <section aria-labelledby="etapa-envio" data-report-step>
      <StepHeading id="etapa-envio" title={SEND_LABELS.title} lead={SEND_LABELS.lead} />
      <SummaryBar
        registration={registration.status}
        onRetry={registration.retry}
        categoryName={category.name}
        targets={targets}
        onEditCategory={onEditCategory}
        onEditTargets={onEditTargets}
      />
      {registration.humanCheck ? (
        <div className="mt-3">
          <HumanCheck
            key={registration.humanCheck.key}
            siteKey={registration.humanCheck.siteKey}
            onToken={registration.humanCheck.onToken}
            onUnavailable={registration.humanCheck.onUnavailable}
          />
        </div>
      ) : null}
      <div data-step-actions className="mt-4 grid gap-4 md:grid-cols-2">
        {available.length > 0 ? (
          <PlatformDestination
            channels={available}
            targets={targets}
            categoryName={category.name}
            rule={rule}
            style={staggerStyle(1)}
          />
        ) : null}
        <GovernmentDestination
          category={category}
          targets={targets}
          rule={rule}
          style={staggerStyle(2)}
        />
      </div>
    </section>
  );
}

export const SendStep = memo(SendStepComponent);
