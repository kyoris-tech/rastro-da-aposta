import { memo, useMemo, type CSSProperties } from 'react';
import { Button } from '@rastro/ui';
import type { CategoryResponse, LegalRuleResponse, ReportTargetsInput } from '@rastro/contracts';
import { SEND_LABELS } from '../labels';
import type { ReportTextExtras } from '../types';
import { buildReportText } from '../lib/build-report-text';
import { DestinationCard } from './DestinationCard';

const PLATFORM_DESTINATIONS = new Set(['rede-social', 'loja-apps']);
const FALA_BR = 'fala-br';

export interface GovernmentDestinationProps {
  category: CategoryResponse;
  targets: ReportTargetsInput;
  extras?: ReportTextExtras;
  rule: LegalRuleResponse | null;
  style?: CSSProperties;
  onReportProtocol?: () => void;
}

function GovernmentDestinationComponent({
  category,
  targets,
  extras,
  rule,
  style,
  onReportProtocol,
}: GovernmentDestinationProps) {
  const destinations = category.destinations.filter(
    (destination) => !PLATFORM_DESTINATIONS.has(destination.slug),
  );
  const primary = destinations.find((destination) => destination.isPrimary) ?? destinations[0];
  const others = destinations.filter((destination) => destination !== primary);
  const text = useMemo(
    () =>
      buildReportText({
        audience: 'government',
        categoryName: category.name,
        targets,
        rule,
        extras,
      }),
    [category.name, targets, rule, extras],
  );

  if (!primary) {
    return null;
  }

  return (
    <DestinationCard
      eyebrow={SEND_LABELS.governmentEyebrow}
      title={primary.name}
      steps={primary.slug === FALA_BR ? [...SEND_LABELS.falaBrSteps] : undefined}
      links={[
        {
          label:
            primary.slug === FALA_BR
              ? SEND_LABELS.falaBrOpen
              : (primary.name.split(' — ')[0] ?? primary.name),
          url: primary.url,
        },
      ]}
      primaryLink
      text={text}
      style={style}
      extraAction={
        onReportProtocol ? (
          <Button variant="ghost" size="sm" shape="pill" onClick={onReportProtocol}>
            {SEND_LABELS.reportProtocol}
          </Button>
        ) : undefined
      }
      footer={
        others.length > 0 ? (
          <p className="m-0 mt-3 border-t border-border pt-3 text-sm text-muted">
            {SEND_LABELS.otherDestinations}{' '}
            {others.map((destination, index) => (
              <span key={destination.slug}>
                {index > 0 ? ', ' : ''}
                <a
                  href={destination.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium"
                >
                  {destination.name}
                  <span className="sr-only"> {SEND_LABELS.newTab}</span>
                </a>
              </span>
            ))}
          </p>
        ) : null
      }
    />
  );
}

export const GovernmentDestination = memo(GovernmentDestinationComponent);
