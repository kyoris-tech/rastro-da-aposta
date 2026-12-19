import { memo, useMemo } from 'react';
import { Badge, Card, Eyebrow, TrailHighlight, TrailSteps, type TrailStep } from '@rastro/ui';
import {
  TRAIL_EXAMPLE_AFFILIATE_INDEX,
  TRAIL_EXAMPLE_REF_PARAM,
  TRAIL_EXAMPLE_STEPS,
} from '../constants';
import { TRAIL_EXAMPLE_LABELS } from '../labels';
import { ReadyBadge } from './ReadyBadge';

function withHighlightedRef(steps: TrailStep[]): TrailStep[] {
  return steps.map((step, index) =>
    index === TRAIL_EXAMPLE_AFFILIATE_INDEX
      ? {
          ...step,
          value: (
            <>
              {step.value}
              <TrailHighlight>{TRAIL_EXAMPLE_REF_PARAM}</TrailHighlight>
            </>
          ),
        }
      : step,
  );
}

function TrailExampleComponent() {
  const steps = useMemo(() => withHighlightedRef(TRAIL_EXAMPLE_STEPS), []);

  return (
    <figure className="relative m-0">
      <Card elevation="raised" className="rounded-2xl p-6 text-ink sm:p-8">
        <Eyebrow className="mb-5">{TRAIL_EXAMPLE_LABELS.eyebrow}</Eyebrow>
        <div aria-hidden="true">
          <TrailSteps steps={steps} animated staggerOffset={4} />
          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4.5">
            <Badge tone="primary">
              {TRAIL_EXAMPLE_LABELS.codeLabel}: {TRAIL_EXAMPLE_LABELS.code}
            </Badge>
            <Badge tone="neutral">{TRAIL_EXAMPLE_LABELS.evidence}</Badge>
          </div>
        </div>
      </Card>
      <ReadyBadge label={TRAIL_EXAMPLE_LABELS.readyBadge} />
      <figcaption className="sr-only">{TRAIL_EXAMPLE_LABELS.description}</figcaption>
    </figure>
  );
}

export const TrailExample = memo(TrailExampleComponent);
