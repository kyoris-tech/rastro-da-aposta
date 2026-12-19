import { memo, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export type BadgeTone = 'signal' | 'primary' | 'neutral';
export type BadgeShape = 'pill' | 'chip';

const TONE_CLASSES: Record<BadgeTone, string> = {
  signal: 'bg-signal-tint text-signal-strong',
  primary: 'bg-primary-tint text-primary-strong',
  neutral: 'bg-surface-2 text-muted',
};

const SHAPE_CLASSES: Record<BadgeShape, string> = {
  pill: 'rounded-pill px-3 py-1.5',
  chip: 'rounded-sm px-2.5 py-1',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  shape?: BadgeShape;
}

function BadgeComponent({ tone = 'neutral', shape = 'chip', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-sm font-medium',
        TONE_CLASSES[tone],
        SHAPE_CLASSES[shape],
        className,
      )}
      {...props}
    />
  );
}

export const Badge = memo(BadgeComponent);
