import { memo, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export type EyebrowTone = 'muted' | 'signal' | 'primary';

const TONE_CLASSES: Record<EyebrowTone, string> = {
  muted: 'text-muted',
  signal: 'text-signal-strong',
  primary: 'text-primary-strong',
};

export interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  tone?: EyebrowTone;
}

function EyebrowComponent({ tone = 'muted', className, ...props }: EyebrowProps) {
  return (
    <p
      className={cn('m-0 font-mono text-xs tracking-wide uppercase', TONE_CLASSES[tone], className)}
      {...props}
    />
  );
}

export const Eyebrow = memo(EyebrowComponent);
