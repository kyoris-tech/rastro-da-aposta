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
        <div className="reveal relative isolate flex flex-wrap items-center gap-10 overflow-hidden rounded-3xl border border-signal/25 bg-signal-tint p-7 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--rastro-color-trail-end)_45%,transparent),transparent_70%)]"
          />
          <div className="min-w-0 flex-[1_1_340px]">
            <h2
              id={TITLE_ID}
              className="m-0 mb-2.5 text-[26px] leading-snug font-bold tracking-tight sm:text-[30px]"
            >
              {TRACK_SECTION_LABELS.title}
            </h2>
            <p className="m-0 text-md text-muted">{TRACK_SECTION_LABELS.lead}</p>
          </div>
          <TrackForm className="min-w-0 flex-[1_1_440px]" />
        </div>
      </Container>
    </section>
  );
}

export const TrackSection = memo(TrackSectionComponent);
