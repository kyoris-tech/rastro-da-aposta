import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../lib/cx.js';

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Fonte mono, para protocolos e códigos. */
  mono?: boolean;
  wrapperClassName?: string;
};

/** Campo com rótulo visível, dica e erro ligados por aria-describedby. */
export function TextField({ label, hint, error, mono, id, className, wrapperClassName, ...props }: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('flex flex-col gap-1.5', wrapperClassName)}>
      <label htmlFor={inputId} className="text-[15px] font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={cx(
          'h-target-lg w-full rounded-md border bg-surface px-3.5 text-base text-ink',
          'placeholder:text-muted/80',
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
        <p id={errorId} className="m-0 text-sm font-medium text-signal-strong">
          {error}
        </p>
      ) : null}
    </div>
  );
}
