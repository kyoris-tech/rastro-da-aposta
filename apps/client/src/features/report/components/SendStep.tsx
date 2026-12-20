'use client';

import { memo, useMemo, useState } from 'react';
import type {
  CategoryResponse,
  LegalRuleResponse,
  PlatformChannelResponse,
  ReportRegistrationResult,
  ReportTargetsInput,
} from '@rastro/contracts';
import { staggerStyle } from '@/lib/motion';
import { SEND_LABELS } from '../labels';
import { channelsForReport } from '../lib/select-channels';
import type { OccurrenceDetails, ReportTextExtras } from '../types';
import { GovernmentDestination } from './GovernmentDestination';
import { PlatformDestination } from './PlatformDestination';
import { ProtocolDialog } from './ProtocolDialog';
import { StepHeading } from './StepHeading';
import { SubmissionsDialog } from './SubmissionsDialog';
import { SummaryBar } from './SummaryBar';

export interface SendStepProps {
  category: CategoryResponse;
  targets: ReportTargetsInput;
  narrative: string;
  details: OccurrenceDetails;
  registration: ReportRegistrationResult;
  channels: PlatformChannelResponse[];
  rule: LegalRuleResponse | null;
  onEditCategory: () => void;
  onEditTargets: () => void;
}

const HEADING_ID = 'etapa-envio';

type OpenDialog = 'protocol' | 'submissions' | null;

function SendStepComponent({
  category,
  targets,
  narrative,
  details,
  registration,
  channels,
  rule,
  onEditCategory,
  onEditTargets,
}: SendStepProps) {
  const [dialog, setDialog] = useState<OpenDialog>(registration.accessCode ? 'protocol' : null);
  const available = useMemo(
    () => channelsForReport(category, targets, channels),
    [category, targets, channels],
  );
  const extras = useMemo<ReportTextExtras>(
    () => ({ narrative, ...details, protocol: registration.protocol }),
    [narrative, details, registration.protocol],
  );

  return (
    <section aria-labelledby={HEADING_ID} data-report-step>
      <StepHeading
        id={HEADING_ID}
        title={SEND_LABELS.title}
        lead={SEND_LABELS.lead}
        hideLeadOnShortScreens
      />
      <SummaryBar
        registered
        protocol={registration.protocol}
        onShowProtocol={() => setDialog('protocol')}
        categoryName={category.name}
        targets={targets}
        onEditCategory={onEditCategory}
        onEditTargets={onEditTargets}
      />
      <div data-step-actions className="mt-4 grid gap-4 md:grid-cols-2">
        {available.length > 0 ? (
          <PlatformDestination
            channels={available}
            targets={targets}
            extras={extras}
            categoryName={category.name}
            rule={rule}
            style={staggerStyle(1)}
          />
        ) : null}
        <GovernmentDestination
          category={category}
          targets={targets}
          extras={extras}
          rule={rule}
          style={staggerStyle(2)}
          onReportProtocol={() => setDialog('submissions')}
        />
      </div>
      <ProtocolDialog
        open={dialog === 'protocol'}
        registration={registration}
        onClose={() => {
          setDialog(null);
          document.getElementById(HEADING_ID)?.focus();
        }}
      />
      <SubmissionsDialog
        open={dialog === 'submissions'}
        category={category}
        onClose={() => setDialog(null)}
      />
    </section>
  );
}

export const SendStep = memo(SendStepComponent);
