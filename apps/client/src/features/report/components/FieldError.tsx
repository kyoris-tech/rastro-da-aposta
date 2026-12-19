import { memo } from 'react';

export interface FieldErrorProps {
  id: string;
  message?: string;
}

function FieldErrorComponent({ id, message }: FieldErrorProps) {
  if (!message) {
    return null;
  }
  return (
    <p id={id} className="m-0 mt-2 animate-fade-in text-sm font-medium text-signal-strong">
      {message}
    </p>
  );
}

export const FieldError = memo(FieldErrorComponent);
