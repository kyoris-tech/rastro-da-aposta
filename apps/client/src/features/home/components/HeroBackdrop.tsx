import { memo } from 'react';

function HeroBackdropComponent() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_85%_30%,color-mix(in_oklab,var(--rastro-color-trail)_45%,transparent),transparent_70%),radial-gradient(40%_50%_at_10%_100%,color-mix(in_oklab,var(--rastro-color-trail-end)_40%,transparent),transparent_70%),radial-gradient(35%_45%_at_55%_0%,color-mix(in_oklab,var(--rastro-color-violet)_35%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(var(--rastro-color-inverse-border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1 bg-linear-to-r from-trail via-highlight to-trail-end"
      />
    </>
  );
}

export const HeroBackdrop = memo(HeroBackdropComponent);
