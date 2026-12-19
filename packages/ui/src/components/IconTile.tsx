import { memo, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export type IconTileTone = 'primary' | 'signal';

const TONE_CLASSES: Record<IconTileTone, string> = {
  primary: 'bg-primary-tint text-primary-strong',
  signal: 'bg-signal-tint text-signal-strong',
};

export interface IconTileProps {
  tone?: IconTileTone;
  children: ReactNode;
  className?: string;
}

function IconTileComponent({ tone = 'primary', children, className }: IconTileProps) {
  return (
    <span className={cn('flex size-11 flex-none items-center justify-center rounded-md', TONE_CLASSES[tone], className)}>
      {children}
    </span>
  );
}

export const IconTile = memo(IconTileComponent);
