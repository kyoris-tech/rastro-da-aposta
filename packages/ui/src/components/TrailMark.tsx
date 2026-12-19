import { memo } from 'react';

export interface TrailMarkProps {
  size?: number;
  className?: string;
}

function TrailMarkComponent({ size = 32, className }: TrailMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M7 30L20 18L33 10"
        stroke="var(--rastro-color-trail)"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="3 3"
      />
      <circle cx="7" cy="30" r="4.5" fill="var(--rastro-color-ink)" />
      <circle cx="20" cy="18" r="4.5" fill="var(--rastro-color-trail)" />
      <circle cx="33" cy="10" r="4.5" fill="var(--rastro-color-trail-end)" />
    </svg>
  );
}

export const TrailMark = memo(TrailMarkComponent);
