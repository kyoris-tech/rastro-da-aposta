'use client';

import { memo } from 'react';
import type { Platform } from '@rastro/contracts';
import { PLATFORM_OPTIONS } from '../constants';
import { TARGETS_LABELS } from '../labels';
import { FieldError } from './FieldError';

const ERROR_ID = 'plataforma-erro';

export interface PlatformOption {
  value: Platform;
  label: string;
}

export interface PlatformPickerProps {
  value: Platform | null;
  error?: string;
  name?: string;
  legend?: string;
  options?: PlatformOption[];
  onChange: (platform: Platform) => void;
}

function PlatformPickerComponent({
  value,
  error,
  name = 'plataforma',
  legend = TARGETS_LABELS.platformLegend,
  options = PLATFORM_OPTIONS,
  onChange,
}: PlatformPickerProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={error ? ERROR_ID : undefined}>
      <legend className="sr-only">{legend}</legend>
      <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative inline-flex min-h-target flex-none cursor-pointer items-center rounded-full border border-border bg-surface px-4 text-sm font-medium whitespace-nowrap sm:min-h-10 sm:px-3.5 text-ink transition-[background-color,border-color,color,transform] duration-200 ease-out-soft hover:bg-surface-2 active:scale-95 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-on-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      <FieldError id={ERROR_ID} message={error} />
    </fieldset>
  );
}

export const PlatformPicker = memo(PlatformPickerComponent);
