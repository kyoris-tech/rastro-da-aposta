import { memo, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export type IconTileTone = 'primary' | 'signal' | 'violet' | 'rose' | 'sky' | 'amber' | 'neutral';

const TONE_CLASSES: Record<IconTileTone, string> = {
  primary: 'bg-primary-tint text-primary-strong',
  signal: 'bg-signal-tint text-signal-strong',
  violet: 'bg-violet-tint text-violet-strong',
  rose: 'bg-rose-tint text-rose-strong',
  sky: 'bg-sky-tint text-sky-strong',
  amber: 'bg-amber-tint text-amber-strong',
  neutral: 'bg-surface-2 text-muted',
};

export type IconTileSize = 'sm' | 'md';

const SIZE_CLASSES: Record<IconTileSize, string> = {
  sm: 'size-8 rounded-lg',
  md: 'size-11 rounded-md',
};

export interface IconTileProps {
  tone?: IconTileTone;
  size?: IconTileSize;
  children: ReactNode;
  className?: string;
}

function IconTileComponent({ tone = 'primary', size = 'md', children, className }: IconTileProps) {
  return (
    <span
      className={cn(
        'flex flex-none items-center justify-center',
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export const IconTile = memo(IconTileComponent);
