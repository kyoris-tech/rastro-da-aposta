import { memo, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  mono?: boolean;
  hideLabel?: boolean;
  wrapperClassName?: string;
}

function TextFieldComponent({
  label,
  hint,
  error,
  mono,
  hideLabel,
  id,
  className,
  wrapperClassName,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      <label htmlFor={inputId} className={cn('text-[15px] font-medium', hideLabel && 'sr-only')}>
        {label}
      </label>
      <input
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={cn(
          'h-target-lg w-full rounded-md border bg-surface px-3.5 text-base text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted/80 hover:border-muted/60',
          error ? 'border-signal' : 'border-border',
          mono && 'font-mono',
          className,
        )}
        {...props}
      />
      {hint ? (
        <p id={hintId} className="m-0 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="m-0 animate-fade-in text-sm font-medium text-signal-strong">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const TextField = memo(TextFieldComponent);
