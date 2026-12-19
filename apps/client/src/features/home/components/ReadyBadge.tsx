import { memo } from 'react';

export interface ReadyBadgeProps {
  label: string;
}

function ReadyBadgeComponent({ label }: ReadyBadgeProps) {
  return (
    <p
      aria-hidden="true"
      className="absolute -top-4 right-6 m-0 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-float sm:right-8"
    >
      <span className="size-2 rounded-full bg-primary" />
      {label}
    </p>
  );
}

export const ReadyBadge = memo(ReadyBadgeComponent);
