import { memo, useId } from 'react';
import { AdminRole } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { ROLE_LABELS } from '@/features/auth/labels';

export interface RoleSelectProps {
  label: string;
  defaultValue: AdminRole;
  hideLabel?: boolean;
  className?: string;
}

function RoleSelectComponent({
  label,
  defaultValue,
  hideLabel = false,
  className,
}: RoleSelectProps) {
  const id = useId();
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={id} className={cn('text-sm font-medium', hideLabel && 'sr-only')}>
        {label}
      </label>
      <select
        id={id}
        name="role"
        defaultValue={defaultValue}
        className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink"
      >
        {AdminRole.options.map((role) => (
          <option key={role} value={role}>
            {ROLE_LABELS[role]}
          </option>
        ))}
      </select>
    </div>
  );
}

export const RoleSelect = memo(RoleSelectComponent);
