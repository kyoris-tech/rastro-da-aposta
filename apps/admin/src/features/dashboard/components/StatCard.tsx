import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@rastro/ui';

export interface StatCardProps {
  label: string;
  value: string;
  hint?: ReactNode;
  href?: { url: string; label: string };
  accent?: 'primary' | 'signal' | 'sky' | 'violet';
}

const ACCENTS = {
  primary: 'border-t-primary',
  signal: 'border-t-signal',
  sky: 'border-t-sky',
  violet: 'border-t-violet',
} as const;

export function StatCard({ label, value, hint, href, accent = 'primary' }: StatCardProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-0.5 rounded-2xl border border-t-4 border-border bg-surface px-4 py-3',
        ACCENTS[accent],
      )}
    >
      <p className="m-0 text-xs font-semibold tracking-wide text-muted uppercase">{label}</p>
      <p className="m-0 font-display text-3xl leading-tight font-bold tabular-nums">{value}</p>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs text-muted">
        {hint ? <span>{hint}</span> : null}
        {href ? (
          <Link href={href.url} className="font-semibold">
            {href.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
