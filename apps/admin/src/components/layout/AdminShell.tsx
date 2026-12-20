import type { ReactNode } from 'react';
import type { AdminProfile } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { AdminHeader } from '@/features/modules/components/AdminHeader';

/** Largura e respiro laterais de todas as páginas do admin. */
export const ADMIN_CONTAINER = 'mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10';

export interface AdminShellProps {
  admin: AdminProfile;
  children: ReactNode;
  /**
   * `fill`: ocupa a altura da tela e quem rola é a região interna (tabelas, textos longos).
   * `flow`: a página cresce com o conteúdo e a rolagem é a da própria página.
   */
  layout?: 'fill' | 'flow';
  mainClassName?: string;
}

export function AdminShell({ admin, children, layout = 'fill', mainClassName }: AdminShellProps) {
  const fill = layout === 'fill';
  return (
    <div className={cn('relative isolate', fill ? 'h-dvh overflow-hidden' : 'min-h-dvh')}>
      <div
        className={cn(
          ADMIN_CONTAINER,
          'flex flex-col pt-3 pb-3 sm:pt-5 sm:pb-5',
          fill ? 'h-full' : 'min-h-dvh',
        )}
      >
        <AdminHeader admin={admin} />
        <main
          className={cn(
            'mt-3 flex flex-col animate-fade-up sm:mt-5',
            fill && 'min-h-0 flex-1',
            mainClassName,
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
