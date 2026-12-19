import { memo } from 'react';
import { formatStepNumber } from '@/lib/format';
import type { LegalSection } from '../types';
import { LegalBlockView } from './LegalBlockView';

export interface LegalSectionViewProps {
  section: LegalSection;
  index: number;
}

function LegalSectionViewComponent({ section, index }: LegalSectionViewProps) {
  const titleId = `${section.id}-titulo`;

  return (
    <section
      id={section.id}
      aria-labelledby={titleId}
      className="border-t border-border pt-10 pb-4 first:border-t-0 first:pt-0"
    >
      <h2
        id={titleId}
        className="m-0 flex gap-3 text-[22px] leading-snug font-bold tracking-tight text-ink sm:text-2xl"
      >
        <span aria-hidden="true" className="font-mono text-base font-medium text-primary sm:pt-1">
          {formatStepNumber(index)}
        </span>
        {section.title}
      </h2>
      {section.blocks.map((block, blockIndex) => (
        <LegalBlockView key={blockIndex} block={block} />
      ))}
    </section>
  );
}

export const LegalSectionView = memo(LegalSectionViewComponent);
