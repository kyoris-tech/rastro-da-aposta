import { Section, SectionHeader, StepCard } from '@rastro/ui';
import { howItWorks } from '@/content/home';

export function HowItWorks() {
  return (
    <Section id="como-funciona" tone="surface" aria-labelledby="como-funciona-titulo">
      <SectionHeader id="como-funciona-titulo" title={howItWorks.title} lead={howItWorks.lead} />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-6 p-0">
        {howItWorks.steps.map((step, index) => (
          <li key={step.title}>
            <StepCard number={String(index + 1).padStart(2, '0')} title={step.title} className="h-full">
              <p>{step.text}</p>
            </StepCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}
