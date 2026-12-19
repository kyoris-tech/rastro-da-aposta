import Link from 'next/link';
import { memo } from 'react';
import { ArrowRightIcon, buttonClasses, Container } from '@rastro/ui';
import { ROUTES } from '@/config/site';
import { HERO_ARROW_SIZE, HOME_SECTION_IDS } from '../constants';
import { HERO_LABELS } from '../labels';
import { HeroBackdrop } from './HeroBackdrop';
import { TrailExample } from './TrailExample';

const HERO_CTA = { size: 'lg', shape: 'pill', className: 'px-7' } as const;

function HeroComponent() {
  return (
    <div className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <Container className="grid items-center gap-14 pt-36 pb-24 md:pt-44 md:pb-32 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <h1 className="m-0 mb-6 text-[34px] leading-[1.08] font-bold tracking-tighter sm:text-[44px] lg:text-[50px]">
            {HERO_LABELS.title}
          </h1>
          <p className="m-0 mb-10 max-w-[500px] text-base text-muted sm:text-md">{HERO_LABELS.lead}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={ROUTES.report} className={buttonClasses(HERO_CTA)}>
              {HERO_LABELS.primaryCta}
              <ArrowRightIcon size={HERO_ARROW_SIZE} />
            </Link>
            <Link href={`/#${HOME_SECTION_IDS.tracking}`} className={buttonClasses({ ...HERO_CTA, variant: 'secondary' })}>
              {HERO_LABELS.secondaryCta}
            </Link>
          </div>
          <p className="m-0 mt-10 flex max-w-[480px] gap-3 text-sm text-muted">
            <span aria-hidden="true" className="mt-2 size-1.5 flex-none rounded-full bg-trail-end" />
            {HERO_LABELS.rule}
          </p>
        </div>

        <div className="min-w-0 lg:pl-4">
          <TrailExample />
        </div>
      </Container>
    </div>
  );
}

export const Hero = memo(HeroComponent);
