import type { ReactNode } from 'react';
import { cn, ThemeToggle, TrailMark } from '@rastro/ui';
import { ADMIN_HEADER_LABELS } from '@/features/modules/labels';

const MARK_SIZE = 26;

export interface AuthShellProps {
  title: string;
  lead: ReactNode;
  children: ReactNode;
  wide?: boolean;
}

export function AuthShell({ title, lead, children, wide = false }: AuthShellProps) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
      <header className="flex items-center gap-2.5">
        <TrailMark size={MARK_SIZE} />
        <span className="font-display text-base font-bold">{ADMIN_HEADER_LABELS.wordmark}</span>
        <ThemeToggle className="ml-auto" />
      </header>
      <main className="flex min-h-0 flex-1 items-center justify-center py-3">
        <div
          className={cn(
            'scroll-area max-h-full w-full animate-fade-up rounded-2xl border border-t-4 border-border border-t-primary bg-surface p-5 shadow-card sm:p-7',
            wide ? 'max-w-3xl' : 'max-w-md',
          )}
        >
          <h1 className="m-0 font-display text-xl font-bold sm:text-2xl">{title}</h1>
          {lead ? <p className="mt-1 mb-4 text-sm text-muted">{lead}</p> : <div className="mb-4" />}
          {children}
        </div>
      </main>
    </div>
  );
}
