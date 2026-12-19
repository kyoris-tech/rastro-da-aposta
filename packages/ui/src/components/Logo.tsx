import { memo } from 'react';
import { cn } from '../lib/cn.js';
import { TrailMark } from './TrailMark.js';

const BRAND_WORDMARK = 'rastro da aposta';

export interface LogoProps {
  size?: number;
  label?: string;
  className?: string;
  wordmarkClassName?: string;
}

function LogoComponent({
  size = 34,
  label = BRAND_WORDMARK,
  className,
  wordmarkClassName,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-ink', className)}>
      <TrailMark size={size} />
      <span
        className={cn(
          'font-display text-[21px] font-bold tracking-[-0.01em] whitespace-nowrap',
          wordmarkClassName,
        )}
      >
        {label}
      </span>
    </span>
  );
}

export const Logo = memo(LogoComponent);
