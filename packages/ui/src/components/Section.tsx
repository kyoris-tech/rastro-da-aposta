import { memo, type HTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';
import { Container } from './Container.js';

export type SectionTone = 'plain' | 'surface';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  innerClassName?: string;
}

function SectionComponent({
  tone = 'plain',
  className,
  innerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(tone === 'surface' && 'border-y border-border bg-surface', className)}
      {...props}
    >
      <Container className={cn('py-20 md:py-28', innerClassName)}>{children}</Container>
    </section>
  );
}

export const Section = memo(SectionComponent);
