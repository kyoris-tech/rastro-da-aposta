import { Badge, Container, Eyebrow } from '@rastro/ui';
import { formatLongDate } from '@/lib/format';
import { LEGAL_LABELS } from '../labels';
import type { LegalDocument } from '../types';
import { LegalSectionView } from './LegalSectionView';
import { LegalToc } from './LegalToc';

export interface LegalViewProps {
  document: LegalDocument;
}

export function LegalView({ document }: LegalViewProps) {
  return (
    <Container className="pt-36 pb-24 md:pt-44 md:pb-32">
      <header className="max-w-[720px] animate-fade-up">
        <Eyebrow className="mb-3">
          {LEGAL_LABELS.updatedAt}{' '}
          <time dateTime={document.updatedAt}>{formatLongDate(document.updatedAt)}</time>
        </Eyebrow>
        <h1 className="m-0 text-[34px] leading-snug font-bold tracking-tight sm:text-4xl">
          {document.title}
        </h1>
        <p className="m-0 mt-4 text-md text-muted">{document.description}</p>
        {document.draft ? (
          <Badge tone="signal" shape="pill" className="mt-6">
            {LEGAL_LABELS.draft}
          </Badge>
        ) : null}
      </header>

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[240px_minmax(0,720px)] lg:gap-16">
        <LegalToc sections={document.sections} />
        <article className="min-w-0 text-base leading-relaxed text-muted">
          {document.sections.map((section, index) => (
            <LegalSectionView key={section.id} section={section} index={index} />
          ))}
        </article>
      </div>
    </Container>
  );
}
