'use client';

import { useFormStatus } from 'react-dom';
import { Button, type ButtonSize, type ButtonVariant } from '@rastro/ui';

export interface SubmitButtonProps {
  label: string;
  pendingLabel: string;
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

export function SubmitButton({
  label,
  pendingLabel,
  className,
  size = 'sm',
  variant = 'primary',
}: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size={size}
      variant={variant}
      disabled={pending}
      aria-disabled={pending}
      className={className}
    >
      {pending ? pendingLabel : label}
    </Button>
  );
}
