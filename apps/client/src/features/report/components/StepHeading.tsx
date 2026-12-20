'use client';

import { memo } from 'react';
import { cn } from '@rastro/ui';
import { useFocusOnMount } from '../hooks/use-focus-on-mount';

export interface StepHeadingProps {
  id: string;
  title: string;
  lead?: string;
  autoFocus?: boolean;
  hideLeadOnMobile?: boolean;
  hideLeadOnShortScreens?: boolean;
}

function StepHeadingComponent({
  id,
  title,
  lead,
  autoFocus = true,
  hideLeadOnMobile = false,
  hideLeadOnShortScreens = false,
}: StepHeadingProps) {
  const ref = useFocusOnMount<HTMLHeadingElement>(autoFocus);

  return (
    <header className="mb-4 sm:mb-5">
      <h2
        ref={ref}
        id={id}
        tabIndex={-1}
        className="m-0 text-[22px] leading-tight font-bold tracking-tight outline-none sm:text-2xl"
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            'm-0 mt-1 text-[15px] leading-snug text-muted sm:text-base',
            hideLeadOnMobile && 'max-sm:sr-only',
            hideLeadOnShortScreens && '[@media(max-height:760px)]:sr-only',
          )}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}

export const StepHeading = memo(StepHeadingComponent);
