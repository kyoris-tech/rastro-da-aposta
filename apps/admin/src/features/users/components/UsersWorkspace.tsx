'use client';

import { useState } from 'react';
import type { AdminUserSummary } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { USERS_LABELS } from '../labels';
import { CreateUserForm } from './CreateUserForm';
import { UserCard } from './UserCard';

type Tab = 'team' | 'create';

export interface UsersWorkspaceProps {
  users: AdminUserSummary[];
  selfId: string;
}

const TAB_CLASSES = 'flex-1 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors';

export function UsersWorkspace({ users, selfId }: UsersWorkspaceProps) {
  const [tab, setTab] = useState<Tab>('team');

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-5">
      <div
        role="group"
        aria-label={USERS_LABELS.tabsLabel}
        className="flex gap-1 rounded-lg bg-surface-2 p-1 lg:hidden"
      >
        {(['team', 'create'] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              TAB_CLASSES,
              tab === value ? 'bg-surface text-ink shadow-sm' : 'text-muted',
            )}
          >
            {value === 'team'
              ? `${USERS_LABELS.teamTab} (${users.length})`
              : USERS_LABELS.createTab}
          </button>
        ))}
      </div>
      <section
        aria-label={USERS_LABELS.listTitle}
        className={cn('scroll-area min-h-0 flex-1 lg:block', tab === 'team' ? 'block' : 'hidden')}
      >
        <ul className="m-0 flex list-none flex-col gap-2 p-0 pr-1">
          {users.map((user) => (
            <li key={user.id}>
              <UserCard user={user} self={user.id === selfId} />
            </li>
          ))}
        </ul>
      </section>
      <div
        className={cn('scroll-area min-h-0 flex-1 lg:block', tab === 'create' ? 'block' : 'hidden')}
      >
        <CreateUserForm />
      </div>
    </div>
  );
}
