import { memo, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export type TrailDot = 'start' | 'middle' | 'end';

export interface TrailStep {
  label: string;
  value: ReactNode;
  mono?: boolean;
  dot?: TrailDot;
}

const DOT_CLASSES: Record<TrailDot, string> = {
  start: 'bg-ink',
  middle: 'bg-trail',
  end: 'bg-trail-end',
};

export interface TrailStepsProps {
  steps: TrailStep[];
  className?: string;
}

function TrailStepsComponent({ steps, className }: TrailStepsProps) {
  return (
    <ol className={cn('m-0 list-none p-0', className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center pt-1.5" aria-hidden="true">
              <span className={cn('size-3.5 flex-none rounded-full', DOT_CLASSES[step.dot ?? 'middle'])} />
              {isLast ? null : <span className="my-1 flex-1 border-l-2 border-dashed border-trail" />}
            </div>
            <div className={cn('min-w-0', !isLast && 'pb-5.5')}>
              <p className="m-0 text-sm text-muted">{step.label}</p>
              <p className={cn('m-0 mt-0.5 [overflow-wrap:anywhere]', step.mono ? 'font-mono text-[15px]' : 'font-semibold')}>
                {step.value}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export const TrailSteps = memo(TrailStepsComponent);
