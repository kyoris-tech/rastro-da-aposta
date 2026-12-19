import { memo } from 'react';
import { Badge, Container, Eyebrow } from '@rastro/ui';
import { HOME_SECTION_IDS } from '../constants';
import { JOURNAL_LABELS } from '../labels';

const TITLE_ID = `${HOME_SECTION_IDS.journal}-titulo`;

function JournalTeaserComponent() {
  return (
    <section id={HOME_SECTION_IDS.journal} aria-labelledby={TITLE_ID}>
      <Container className="pb-24 md:pb-32">
        <div className="reveal flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-7 sm:px-12 sm:py-11">
          <div className="min-w-0 flex-[1_1_480px]">
            <Eyebrow tone="signal" className="mb-2.5">
              {JOURNAL_LABELS.eyebrow}
            </Eyebrow>
            <h2 id={TITLE_ID} className="m-0 mb-2 text-2xl font-bold tracking-tight">
              {JOURNAL_LABELS.title}
            </h2>
            <p className="m-0 text-md text-muted">{JOURNAL_LABELS.lead}</p>
          </div>
          <Badge tone="neutral" shape="pill">
            {JOURNAL_LABELS.badge}
          </Badge>
        </div>
      </Container>
    </section>
  );
}

export const JournalTeaser = memo(JournalTeaserComponent);
