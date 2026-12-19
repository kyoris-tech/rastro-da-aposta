import { memo } from 'react';
import { LEGAL_LABELS } from '../labels';
import type { LegalSection } from '../types';

export interface LegalTocProps {
  sections: LegalSection[];
}

function LegalTocComponent({ sections }: LegalTocProps) {
  return (
    <nav aria-label={LEGAL_LABELS.toc} className="lg:sticky lg:top-28 lg:self-start">
      <p className="m-0 mb-3 text-sm font-semibold text-ink">{LEGAL_LABELS.toc}</p>
      <ol className="m-0 flex list-none flex-col gap-2 border-l border-border p-0 text-sm">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-muted no-underline hover:border-primary hover:text-ink"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const LegalToc = memo(LegalTocComponent);
