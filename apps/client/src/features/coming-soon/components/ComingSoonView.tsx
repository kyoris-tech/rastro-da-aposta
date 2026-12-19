import Link from 'next/link';
import { buttonClasses, Container, Eyebrow } from '@rastro/ui';
import { ROUTES } from '@/config/site';
import { COMING_SOON_LABELS } from '../labels';
import type { ComingSoonContent } from '../types';

export interface ComingSoonViewProps {
  content: ComingSoonContent;
}

export function ComingSoonView({ content }: ComingSoonViewProps) {
  return (
    <Container className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="max-w-[640px] animate-fade-up">
        <Eyebrow tone="signal" className="mb-3">
          {COMING_SOON_LABELS.inProgress} · {content.sprint}
        </Eyebrow>
        <h1 className="m-0 mb-4 text-4xl font-bold tracking-tight">{content.title}</h1>
        <div className="text-md text-muted">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className="m-0 [&+p]:mt-3">
              {paragraph}
            </p>
          ))}
        </div>
        <Link
          href={ROUTES.home}
          className={buttonClasses({ variant: 'secondary', className: 'mt-8' })}
        >
          {COMING_SOON_LABELS.backHome}
        </Link>
      </div>
    </Container>
  );
}
