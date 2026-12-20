import { memo } from 'react';

function HeroBackdropComponent() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1 bg-linear-to-r from-trail via-highlight to-trail-end"
    />
  );
}

export const HeroBackdrop = memo(HeroBackdropComponent);
