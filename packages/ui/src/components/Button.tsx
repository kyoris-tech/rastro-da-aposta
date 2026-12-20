import { memo, type ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
export type ButtonShape = 'rounded' | 'pill';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  className?: string;
}

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-semibold no-underline cursor-pointer select-none transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-out-soft active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary',
  secondary: 'bg-surface text-ink border border-border hover:bg-surface-2 hover:text-ink',
  ghost: 'bg-transparent text-ink hover:bg-surface-2 hover:text-ink',
  inverse:
    'bg-transparent text-inverse-ink border border-inverse-border hover:bg-inverse-border hover:text-inverse-ink',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'min-h-9 px-3.5 text-sm',
  sm: 'min-h-target px-5 text-sm',
  md: 'min-h-target px-5 text-base',
  lg: 'min-h-target-lg px-6 text-base',
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
  rounded: 'rounded-md',
  pill: 'rounded-full',
};

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    SHAPE_CLASSES[shape],
    className,
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, Omit<ButtonStyleOptions, 'className'> {}

function ButtonComponent({
  variant,
  size,
  shape,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, shape, className })} {...props} />
  );
}

export const Button = memo(ButtonComponent);
