import Link from 'next/link';
import { memo } from 'react';
import { ArrowRightIcon, cn } from '@rastro/ui';
import type { AdminModule } from '../types';
import { ModuleIcon } from './ModuleIcon';

export interface ModuleCardProps {
  module: AdminModule;
  highlight?: string | null;
}

const ARROW_SIZE = 16;

const TONE_EDGE: Record<AdminModule['tone'], string> = {
  primary: 'border-l-primary',
  signal: 'border-l-signal',
  violet: 'border-l-violet',
  rose: 'border-l-rose',
  sky: 'border-l-sky',
  amber: 'border-l-amber',
};

function FeatureModuleCardComponent({ module, highlight = null }: ModuleCardProps) {
  return (
    <article
      className={cn(
        'group relative flex h-full min-w-0 items-center gap-3 rounded-xl border border-l-4 border-border bg-surface px-3 py-2.5 transition-[border-color,box-shadow] duration-200 focus-within:border-primary hover:border-primary hover:shadow-float',
        TONE_EDGE[module.tone],
      )}
    >
      <ModuleIcon icon={module.icon} tone={module.tone} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <h2 className="m-0 text-base leading-tight font-semibold">
            <Link
              href={module.href ?? '/'}
              className="text-ink no-underline after:absolute after:inset-0 after:rounded-xl"
            >
              {module.title}
            </Link>
          </h2>
          {highlight ? (
            <span className="rounded-full bg-signal-tint px-2 py-px text-[11px] font-semibold whitespace-nowrap text-signal-strong">
              {highlight}
            </span>
          ) : null}
        </div>
        <p className="m-0 mt-0.5 truncate text-xs text-muted">{module.text}</p>
      </div>
      <ArrowRightIcon
        size={ARROW_SIZE}
        aria-hidden="true"
        className="flex-none text-primary-strong transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </article>
  );
}

function CompactModuleCardComponent({ module }: ModuleCardProps) {
  return (
    <article className="flex h-full items-center gap-2.5 rounded-xl border border-dashed border-border bg-surface/60 px-3 py-2.5">
      <ModuleIcon icon={module.icon} tone={module.tone} />
      <h3 className="m-0 min-w-0 truncate text-sm font-semibold text-muted">{module.title}</h3>
    </article>
  );
}

export const FeatureModuleCard = memo(FeatureModuleCardComponent);
export const CompactModuleCard = memo(CompactModuleCardComponent);
