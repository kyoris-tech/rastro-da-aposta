import Link from 'next/link';
import { memo } from 'react';
import { Card, cn } from '@rastro/ui';
import { MODULE_CARD_LABELS } from '../labels';
import type { AdminModule } from '../types';

export interface ModuleCardProps {
  module: AdminModule;
}

function ModuleCardComponent({ module }: ModuleCardProps) {
  const available = Boolean(module.href);
  return (
    <Card
      className={cn(
        'relative h-full transition-[transform,border-color] duration-200',
        available ? 'hover:-translate-y-0.5 hover:border-primary' : 'opacity-75',
      )}
    >
      <span
        className={cn(
          'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
          available ? 'bg-primary-tint text-primary-strong' : 'bg-surface-2 text-muted',
        )}
      >
        {available ? MODULE_CARD_LABELS.available : MODULE_CARD_LABELS.soon}
      </span>
      <h2 className="mt-3 mb-0 font-display text-lg font-semibold">
        {module.href ? (
          <Link href={module.href} className="text-ink no-underline after:absolute after:inset-0">
            {module.title}
          </Link>
        ) : (
          module.title
        )}
      </h2>
      <p className="mt-2 mb-0 text-muted">{module.text}</p>
    </Card>
  );
}

export const ModuleCard = memo(ModuleCardComponent);
