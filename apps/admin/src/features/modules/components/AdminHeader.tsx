import Link from 'next/link';
import { memo } from 'react';
import type { AdminProfile } from '@rastro/contracts';
import { Button, LogoutIcon, PersonIcon, ThemeToggle, TrailMark } from '@rastro/ui';
import { logoutAction } from '@/features/auth/actions';
import { ROLE_LABELS } from '@/features/auth/labels';
import { ADMIN_HEADER_LABELS } from '../labels';

const HEADER_MARK_SIZE = 26;
const ICON_SIZE = 18;

export interface AdminHeaderProps {
  admin: AdminProfile;
}

function AdminHeaderComponent({ admin }: AdminHeaderProps) {
  return (
    <header className="flex items-center gap-2 sm:gap-3">
      <Link href="/" className="flex min-w-0 items-center gap-2 text-ink no-underline">
        <TrailMark size={HEADER_MARK_SIZE} />
        <span className="truncate font-display text-base font-bold sm:text-lg">
          {ADMIN_HEADER_LABELS.brand}
          <span className="hidden min-[400px]:inline">{ADMIN_HEADER_LABELS.brandSuffix}</span>
        </span>
      </Link>
      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <Link
          href="/conta"
          className="flex items-center gap-2 rounded-md px-1.5 py-1 text-ink no-underline transition-colors hover:bg-surface-2"
        >
          <span className="sr-only">{ADMIN_HEADER_LABELS.account}: </span>
          <span className="hidden text-right leading-tight sm:block">
            <span className="block text-sm font-semibold">{admin.displayName}</span>
            <span className="block text-xs text-muted">{ROLE_LABELS[admin.role]}</span>
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-violet-tint text-violet-strong">
            <PersonIcon size={ICON_SIZE} />
          </span>
        </Link>
        <ThemeToggle />
        <form action={logoutAction}>
          <Button
            type="submit"
            variant="secondary"
            size="xs"
            className="gap-1.5"
            aria-label={ADMIN_HEADER_LABELS.logout}
          >
            <LogoutIcon size={ICON_SIZE} />
            <span className="hidden sm:inline">{ADMIN_HEADER_LABELS.logout}</span>
          </Button>
        </form>
      </div>
    </header>
  );
}

export const AdminHeader = memo(AdminHeaderComponent);
