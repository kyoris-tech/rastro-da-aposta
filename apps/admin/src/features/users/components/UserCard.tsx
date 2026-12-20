import type { AdminUserSummary } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { ROLE_LABELS } from '@/features/auth/labels';
import { formatDateTime } from '@/features/reports/lib/format';
import { STATUS_LABELS, USERS_LABELS } from '../labels';
import { UserActions } from './UserActions';

const STATUS_TONE = {
  active: 'bg-primary-tint text-primary-strong',
  pending: 'bg-amber-tint text-amber-strong',
  disabled: 'bg-surface-2 text-muted',
} as const;

export interface UserCardProps {
  user: AdminUserSummary;
  self: boolean;
}

export function UserCard({ user, self }: UserCardProps) {
  return (
    <article className="rounded-xl border border-border bg-surface p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="m-0 text-sm font-semibold">
            {user.displayName}
            {self ? (
              <span className="ml-1.5 font-normal text-muted">({USERS_LABELS.you})</span>
            ) : null}
          </p>
          <p className="m-0 font-mono text-xs text-muted">
            @{user.username} · {USERS_LABELS.lastLogin}:{' '}
            {user.lastLoginAt ? formatDateTime(user.lastLoginAt) : USERS_LABELS.never}
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-semibold">
            {ROLE_LABELS[user.role]}
          </span>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-[11px] font-semibold',
              STATUS_TONE[user.status],
            )}
          >
            {STATUS_LABELS[user.status]}
          </span>
          {user.mustChangePassword ? (
            <span className="rounded-full bg-signal-tint px-2 py-0.5 text-[11px] font-semibold text-signal-strong">
              {USERS_LABELS.passwordPending}
            </span>
          ) : null}
        </div>
      </div>
      <div className="mt-2 border-t border-border pt-2">
        {self ? (
          <p className="m-0 text-xs text-muted">{USERS_LABELS.yourAccount}</p>
        ) : (
          <UserActions user={user} />
        )}
      </div>
    </article>
  );
}
