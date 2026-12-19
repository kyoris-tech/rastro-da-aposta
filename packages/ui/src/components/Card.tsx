import { memo, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export type CardTone = 'bg' | 'surface' | 'tint';
export type CardElevation = 'flat' | 'raised';

const TONE_CLASSES: Record<CardTone, string> = {
  bg: 'bg-bg border border-border',
  surface: 'bg-surface border border-border',
  tint: 'bg-primary-tint',
};

const ELEVATION_CLASSES: Record<CardElevation, string> = {
  flat: '',
  raised: 'shadow-card',
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  elevation?: CardElevation;
}

function CardComponent({ tone = 'surface', elevation = 'flat', className, ...props }: CardProps) {
  return (
    <div
      className={cn('rounded-lg p-6', TONE_CLASSES[tone], ELEVATION_CLASSES[elevation], className)}
      {...props}
    />
  );
}

export const Card = memo(CardComponent);
