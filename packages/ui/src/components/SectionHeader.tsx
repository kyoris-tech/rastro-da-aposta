import { memo, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export interface SectionHeaderProps {
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
}

function SectionHeaderComponent({ title, lead, id, className }: SectionHeaderProps) {
  return (
    <header className={cn('mb-12 md:mb-14', className)}>
      <h2
        id={id}
        className="m-0 font-display text-[28px] leading-snug font-bold tracking-tight md:text-3xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-3 mb-0 max-w-[600px] text-base text-muted md:text-md">{lead}</p>
      ) : null}
    </header>
  );
}

export const SectionHeader = memo(SectionHeaderComponent);
