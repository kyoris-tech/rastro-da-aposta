import { memo, type ReactNode } from 'react';
import { CheckIcon, cn } from '@rastro/ui';

const CHECK_ICON_SIZE = 12;

export type ChoiceCardLayout = 'tile' | 'row';

const LAYOUT_CLASSES: Record<ChoiceCardLayout, string> = {
  tile: 'flex-col px-3 py-2.5 sm:flex-row sm:items-start sm:gap-3.5 sm:p-4',
  row: 'flex-row items-center gap-3 px-3.5 py-2.5',
};

export interface ChoiceCardProps {
  name: string;
  value: string;
  checked: boolean;
  title: string;
  description: string;
  icon?: ReactNode;
  describedBy?: string;
  layout?: ChoiceCardLayout;
  onSelect: (value: string) => void;
}

function ChoiceCardComponent({
  name,
  value,
  checked,
  title,
  description,
  icon,
  describedBy,
  layout = 'tile',
  onSelect,
}: ChoiceCardProps) {
  return (
    <label
      className={cn(
        'group relative flex h-full cursor-pointer rounded-2xl border border-border bg-surface transition-[background-color,border-color,transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-surface-2 hover:shadow-float active:translate-y-0 active:scale-[0.99] has-[:checked]:border-primary has-[:checked]:bg-primary-tint has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary',
        LAYOUT_CLASSES[layout],
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        aria-describedby={describedBy}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      {icon ? (
        <span
          className={cn(
            'transition-transform duration-300 ease-out-soft group-hover:scale-105 group-has-[:checked]:*:bg-surface',
            layout === 'tile' && 'max-sm:hidden',
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className={cn('min-w-0', layout === 'row' && 'flex flex-wrap items-baseline gap-x-2')}>
        <span className="block text-sm leading-snug font-semibold text-ink sm:text-base">
          {title}
        </span>
        <span
          className={cn(
            'text-xs leading-snug text-muted sm:text-sm',
            layout === 'tile' ? 'mt-1 line-clamp-2' : 'block max-sm:hidden',
          )}
        >
          {description}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 flex size-5 scale-50 items-center justify-center rounded-full bg-primary text-on-primary opacity-0 transition-[opacity,transform] duration-300 ease-out-soft group-has-[:checked]:scale-100 group-has-[:checked]:opacity-100"
      >
        <CheckIcon size={CHECK_ICON_SIZE} strokeWidth={3} />
      </span>
    </label>
  );
}

export const ChoiceCard = memo(ChoiceCardComponent);
