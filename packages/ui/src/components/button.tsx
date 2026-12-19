import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../lib/cx.js';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'md' | 'lg';
export type ButtonShape = 'rounded' | 'pill';

const base =
  'inline-flex items-center justify-center gap-2 font-semibold no-underline cursor-pointer select-none ' +
  'transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary',
  secondary: 'bg-surface text-ink border border-border hover:bg-surface-2 hover:text-ink',
};

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-target px-5 text-base',
  lg: 'min-h-target-lg px-6 text-base',
};

/** Classes do botão, para usar também em links (<a> ou <Link> do Next). */
export function buttonClasses({
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; shape?: ButtonShape; className?: string } = {}): string {
  return cx(base, variants[variant], sizes[size], shape === 'pill' ? 'rounded-full' : 'rounded-md', className);
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
};

/** Botão base: área de toque mínima de 44 px e foco visível herdado do base.css. */
export function Button({ variant, size, shape, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, shape, className })} {...props} />;
}
