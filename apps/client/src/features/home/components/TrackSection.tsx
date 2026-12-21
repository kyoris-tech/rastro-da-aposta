import { memo } from 'react';
import { Container } from '@rastro/ui';
import { TrackForm } from '@/features/tracking/components/TrackForm';
import { HOME_SECTION_IDS } from '../constants';
import { TRACK_SECTION_LABELS } from '../labels';

const TITLE_ID = `${HOME_SECTION_IDS.tracking}-titulo`;

function TrackSectionComponent() {
  return (
    <section id={HOME_SECTION_IDS.tracking} aria-labelledby={TITLE_ID}>
      <Container className="py-20 md:py-28">
        <div className="reveal relative isolate flex flex-wrap items-center gap-10 overflow-hidden rounded-3xl border border-signal/25 bg-signal-tint p-5 sm:p-12 lg:p-14">
          <div className="min-w-0 flex-[1_1_340px]">
            <h2
              id={TITLE_ID}
              className="m-0 mb-2.5 text-[22px] leading-snug font-bold tracking-tight sm:text-[30px]"
            >
              {TRACK_SECTION_LABELS.title}
            </h2>
            <p className="m-0 text-[15px] text-muted sm:text-md">{TRACK_SECTION_LABELS.lead}</p>
          </div>
          <TrackForm className="min-w-0 flex-[1_1_440px]" />
        </div>
      </Container>
    </section>
  );
}

export const TrackSection = memo(TrackSectionComponent);
