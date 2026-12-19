import { memo } from 'react';
import { Section, SectionHeader, StepCard } from '@rastro/ui';
import { formatStepNumber } from '@/lib/format';
import { HOME_SECTION_IDS } from '../constants';
import { HOW_IT_WORKS_LABELS } from '../labels';

const TITLE_ID = `${HOME_SECTION_IDS.howItWorks}-titulo`;

function HowItWorksComponent() {
  return (
    <Section id={HOME_SECTION_IDS.howItWorks} tone="surface" aria-labelledby={TITLE_ID}>
      <SectionHeader id={TITLE_ID} title={HOW_IT_WORKS_LABELS.title} lead={HOW_IT_WORKS_LABELS.lead} />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-6 p-0">
        {HOW_IT_WORKS_LABELS.steps.map((step, index) => (
          <li key={step.title}>
            <StepCard number={formatStepNumber(index)} title={step.title} className="h-full">
              <p>{step.text}</p>
            </StepCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export const HowItWorks = memo(HowItWorksComponent);
