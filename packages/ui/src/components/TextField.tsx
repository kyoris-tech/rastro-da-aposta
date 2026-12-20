import { memo, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  mono?: boolean;
  hideLabel?: boolean;
  wrapperClassName?: string;
  fieldSize?: TextFieldSize;
}

export type TextFieldSize = 'sm' | 'md';

const FIELD_SIZE_CLASSES: Record<
  TextFieldSize,
  { wrapper: string; label: string; input: string; note: string }
> = {
  sm: { wrapper: 'gap-1', label: 'text-sm', input: 'h-10 px-3 text-sm', note: 'text-xs' },
  md: {
    wrapper: 'gap-1.5',
    label: 'text-[15px]',
    input: 'h-target-lg px-3.5 text-base',
    note: 'text-sm',
  },
};

function TextFieldComponent({
  label,
  hint,
  error,
  mono,
  hideLabel,
  id,
  className,
  wrapperClassName,
  fieldSize = 'md',
  ...props
}: TextFieldProps) {
  const sizes = FIELD_SIZE_CLASSES[fieldSize];
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col', sizes.wrapper, wrapperClassName)}>
      <label htmlFor={inputId} className={cn('font-medium', sizes.label, hideLabel && 'sr-only')}>
        {label}
      </label>
      <input
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={cn(
          'w-full rounded-md border bg-surface text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted/80 hover:border-muted/60',
          sizes.input,
          error ? 'border-signal' : 'border-border',
          mono && 'font-mono',
          className,
        )}
        {...props}
      />
      {hint ? (
        <p id={hintId} className={cn('m-0 text-muted', sizes.note)}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className={cn('m-0 animate-fade-in font-medium text-signal-strong', sizes.note)}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const TextField = memo(TextFieldComponent);
