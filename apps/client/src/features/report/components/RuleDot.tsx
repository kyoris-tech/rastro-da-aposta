import { memo } from 'react';

function RuleDotComponent() {
  return (
    <span aria-hidden="true" className="relative flex size-2 flex-none">
      <span className="absolute inset-0 animate-ping rounded-full bg-trail-end opacity-60 motion-reduce:hidden" />
      <span className="relative size-2 rounded-full bg-trail-end" />
    </span>
  );
}

export const RuleDot = memo(RuleDotComponent);
