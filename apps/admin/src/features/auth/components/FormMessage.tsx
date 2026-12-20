import { memo } from 'react';
import { cn } from '@rastro/ui';

export interface FormMessageProps {
  tone: 'error' | 'success' | 'info';
  children: string;
}

const TONES = {
  error: 'border-signal/30 bg-signal-tint text-signal-strong',
  success: 'border-primary/30 bg-primary-tint text-primary-strong',
  info: 'border-border bg-surface-2 text-ink',
} as const;

function FormMessageComponent({ tone, children }: FormMessageProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('m-0 rounded-md border px-3.5 py-2.5 text-sm font-medium', TONES[tone])}
    >
      {children}
    </p>
  );
}

export const FormMessage = memo(FormMessageComponent);
