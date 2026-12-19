import { memo } from 'react';
import { cn, Section, SectionHeader, StepCard } from '@rastro/ui';
import { formatStepNumber } from '@/lib/format';
import { HOME_SECTION_IDS } from '../constants';
import { HOW_IT_WORKS_LABELS } from '../labels';

const TITLE_ID = `${HOME_SECTION_IDS.howItWorks}-titulo`;

const STEP_TONES = [
  'border-t-primary [&_[aria-hidden]]:text-primary-strong',
  'border-t-violet [&_[aria-hidden]]:text-violet-strong',
  'border-t-signal [&_[aria-hidden]]:text-signal-strong',
  'border-t-sky [&_[aria-hidden]]:text-sky-strong',
] as const;

function HowItWorksComponent() {
  return (
    <Section id={HOME_SECTION_IDS.howItWorks} aria-labelledby={TITLE_ID}>
      <SectionHeader
        className="reveal"
        id={TITLE_ID}
        title={HOW_IT_WORKS_LABELS.title}
        lead={HOW_IT_WORKS_LABELS.lead}
      />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-6 p-0">
        {HOW_IT_WORKS_LABELS.steps.map((step, index) => (
          <li key={step.title} className="reveal">
            <StepCard
              number={formatStepNumber(index)}
              title={step.title}
              className={cn(
                'h-full border-t-4 bg-surface transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-float [&_[aria-hidden]]:text-2xl [&_[aria-hidden]]:font-semibold',
                STEP_TONES[index % STEP_TONES.length],
              )}
            >
              <p>{step.text}</p>
            </StepCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export const HowItWorks = memo(HowItWorksComponent);
