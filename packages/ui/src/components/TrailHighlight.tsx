import { memo, type ReactNode } from 'react';

export interface TrailHighlightProps {
  children: ReactNode;
}

function TrailHighlightComponent({ children }: TrailHighlightProps) {
  return (
    <mark className="rounded-[4px] bg-signal-tint px-1 py-px text-signal-strong">{children}</mark>
  );
}

export const TrailHighlight = memo(TrailHighlightComponent);
