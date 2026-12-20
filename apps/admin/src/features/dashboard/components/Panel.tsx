import type { ReactNode } from 'react';
import { cn } from '@rastro/ui';

export function Panel({
  title,
  children,
  className,
  aside,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  aside?: ReactNode;
}) {
  const id = `painel-${title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <section
      aria-labelledby={id}
      className={cn(
        'flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-4',
        className,
      )}
    >
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h2 id={id} className="m-0 text-sm font-semibold tracking-wide text-muted uppercase">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
