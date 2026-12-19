import { memo } from 'react';
import { cn } from '@rastro/ui';
import { STEP_LABELS } from '../labels';

export interface StepIndicatorProps {
  current: number;
}

function StepIndicatorComponent({ current }: StepIndicatorProps) {
  const total = STEP_LABELS.items.length;

  return (
    <nav aria-label={STEP_LABELS.navigation}>
      <p className="m-0 mb-2 text-sm text-muted sm:sr-only">
        {STEP_LABELS.current(current + 1, total)} ·{' '}
        <span className="font-semibold text-ink">{STEP_LABELS.items[current]}</span>
      </p>
      <ol className="m-0 grid list-none grid-cols-3 gap-2 p-0">
        {STEP_LABELS.items.map((label, index) => (
          <li key={label} aria-current={index === current ? 'step' : undefined} className="min-w-0">
            <span className="block h-1.5 overflow-hidden rounded-full bg-border" aria-hidden="true">
              <span
                className={cn(
                  'block h-full origin-left rounded-full bg-linear-to-r from-primary to-trail transition-transform duration-500 ease-out-soft',
                  index <= current ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </span>
            <span
              className={cn(
                'mt-2 hidden truncate text-sm transition-colors duration-300 sm:block',
                index === current ? 'font-semibold text-ink' : 'text-muted',
              )}
            >
              {label}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const StepIndicator = memo(StepIndicatorComponent);
