import type { HTMLAttributes } from 'react';
import { cx } from '../lib/cx.js';

export type BadgeTone = 'signal' | 'primary' | 'neutral';
export type BadgeShape = 'pill' | 'chip';

const tones: Record<BadgeTone, string> = {
  signal: 'bg-signal-tint text-signal-strong',
  primary: 'bg-primary-tint text-primary-strong',
  neutral: 'bg-surface-2 text-muted',
};

const shapes: Record<BadgeShape, string> = {
  pill: 'rounded-pill px-3 py-1.5',
  chip: 'rounded-sm px-2.5 py-1',
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone; shape?: BadgeShape };

/** Selo curto de status ou destaque. */
export function Badge({ tone = 'neutral', shape = 'chip', className, ...props }: BadgeProps) {
  return (
    <span
      className={cx('inline-flex items-center gap-2 text-sm font-medium', tones[tone], shapes[shape], className)}
      {...props}
    />
  );
}

export type EyebrowProps = HTMLAttributes<HTMLParagraphElement> & { tone?: 'muted' | 'signal' | 'primary' };

/** Rótulo em mono, em caixa alta, acima de títulos e cartões. */
export function Eyebrow({ tone = 'muted', className, ...props }: EyebrowProps) {
  const color = { muted: 'text-muted', signal: 'text-signal-strong', primary: 'text-primary' }[tone];
  return <p className={cx('m-0 font-mono text-xs tracking-wide uppercase', color, className)} {...props} />;
}
