import { Container } from '@rastro/ui';
import { tracking } from '@/content/home';
import { TrackForm } from '@/components/tracking/track-form';

export function TrackSection() {
  return (
    <section id="acompanhar" aria-labelledby="acompanhar-titulo">
      <Container className="py-20 md:py-28">
        <div className="flex flex-wrap items-center gap-10 rounded-3xl bg-primary-tint p-7 sm:p-12 lg:p-14">
          <div className="min-w-0 flex-[1_1_340px]">
            <h2 id="acompanhar-titulo" className="m-0 mb-2.5 text-[26px] leading-snug font-bold tracking-tight sm:text-[30px]">
              {tracking.title}
            </h2>
            <p className="m-0 text-md text-muted">{tracking.lead}</p>
          </div>
          <TrackForm className="min-w-0 flex-[1_1_440px]" />
        </div>
      </Container>
    </section>
  );
}
