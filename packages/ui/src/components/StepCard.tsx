import { memo, type ReactNode } from 'react';
import { Card } from './Card.js';

export interface StepCardProps {
  number: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}

function StepCardComponent({ number, title, children, className }: StepCardProps) {
  return (
    <Card tone="bg" className={className}>
      <p className="m-0 mb-3.5 font-mono text-[15px] font-medium text-primary" aria-hidden="true">
        {number}
      </p>
      <h3 className="m-0 mb-2 font-body text-lg font-semibold">{title}</h3>
      <div className="text-muted [&>p]:m-0">{children}</div>
    </Card>
  );
}

export const StepCard = memo(StepCardComponent);
