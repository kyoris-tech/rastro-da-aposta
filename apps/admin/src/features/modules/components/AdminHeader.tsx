import { memo } from 'react';
import { ThemeToggle, TrailMark } from '@rastro/ui';
import { ADMIN_HEADER_LABELS } from '../labels';

const HEADER_MARK_SIZE = 28;

function AdminHeaderComponent() {
  return (
    <header className="flex items-center gap-3">
      <TrailMark size={HEADER_MARK_SIZE} />
      <span className="font-display text-lg font-bold">{ADMIN_HEADER_LABELS.wordmark}</span>
      <ThemeToggle className="ml-auto" />
    </header>
  );
}

export const AdminHeader = memo(AdminHeaderComponent);
