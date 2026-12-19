import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx.js';

export type CardProps = HTMLAttributes<HTMLDivElement> & { tone?: 'bg' | 'surface' | 'tint' };

/** Caixa com borda e raio da identidade. */
export function Card({ tone = 'surface', className, ...props }: CardProps) {
  const background = { bg: 'bg-bg border border-border', surface: 'bg-surface border border-border', tint: 'bg-primary-tint' }[tone];
  return <div className={cx('rounded-lg p-6', background, className)} {...props} />;
}

export type StepCardProps = {
  number: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Etapa numerada (01, 02…) do "Como funciona". */
export function StepCard({ number, title, children, className }: StepCardProps) {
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

export type IconTileProps = { tone?: 'primary' | 'signal'; children: ReactNode; className?: string };

/** Quadrado colorido que abriga um ícone. */
export function IconTile({ tone = 'primary', children, className }: IconTileProps) {
  return (
    <span
      className={cx(
        'flex size-11 flex-none items-center justify-center rounded-md',
        tone === 'primary' ? 'bg-primary-tint text-primary-strong' : 'bg-signal-tint text-signal-strong',
        className,
      )}
    >
      {children}
    </span>
  );
}
