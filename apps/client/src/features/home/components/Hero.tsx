import Link from 'next/link';
import { memo } from 'react';
import { ArrowRightIcon, buttonClasses, Container } from '@rastro/ui';
import { ROUTES } from '@/config/site';
import { staggerStyle } from '@/lib/motion';
import { HERO_ARROW_SIZE, HOME_SECTION_IDS } from '../constants';
import { HERO_LABELS } from '../labels';
import { HeroBackdrop } from './HeroBackdrop';
import { TrailExample } from './TrailExample';

const HERO_CTA = { size: 'lg', shape: 'pill', className: 'group px-7' } as const;

function HeroComponent() {
  return (
    <div className="relative isolate overflow-hidden bg-inverse-bg text-inverse-ink">
      <HeroBackdrop />
      <Container className="grid items-center gap-14 pt-36 pb-24 md:pt-44 md:pb-32 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <h1 className="m-0 mb-6 animate-fade-up text-[34px] leading-[1.08] font-bold tracking-tighter sm:text-[44px] lg:text-[50px]">
            {HERO_LABELS.title}{' '}
            <span className="relative inline-block whitespace-nowrap text-highlight">
              {HERO_LABELS.titleAccent}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-linear-to-r from-trail to-trail-end"
              />
            </span>
          </h1>
          <p
            className="stagger m-0 mb-10 max-w-[500px] animate-fade-up text-base text-inverse-muted sm:text-md"
            style={staggerStyle(1)}
          >
            {HERO_LABELS.lead}
          </p>
          <div className="stagger flex animate-fade-up flex-wrap gap-3" style={staggerStyle(2)}>
            <Link href={ROUTES.report} className={buttonClasses(HERO_CTA)}>
              {HERO_LABELS.primaryCta}
              <ArrowRightIcon
                size={HERO_ARROW_SIZE}
                className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={`/#${HOME_SECTION_IDS.tracking}`}
              className={buttonClasses({ ...HERO_CTA, variant: 'inverse' })}
            >
              {HERO_LABELS.secondaryCta}
            </Link>
          </div>
          <p
            className="stagger m-0 mt-10 flex max-w-[480px] animate-fade-up gap-3 text-sm text-inverse-muted"
            style={staggerStyle(3)}
          >
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 flex-none rounded-full bg-trail-end"
            />
            {HERO_LABELS.rule}
          </p>
        </div>

        <div className="stagger min-w-0 animate-fade-up lg:pl-4" style={staggerStyle(2)}>
          <TrailExample />
        </div>
      </Container>
    </div>
  );
}

export const Hero = memo(HeroComponent);
