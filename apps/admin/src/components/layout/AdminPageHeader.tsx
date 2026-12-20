import Link from 'next/link';
import type { ReactNode } from 'react';

export interface AdminPageHeaderProps {
  back?: { href: string; label: string };
  title: ReactNode;
  aside?: ReactNode;
}

export function AdminPageHeader({ back, title, aside }: AdminPageHeaderProps) {
  return (
    <div className="mb-3 flex flex-col gap-1 sm:mb-4">
      {back ? (
        <Link href={back.href} className="w-fit text-sm font-medium">
          ← {back.label}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h1 className="m-0 flex min-w-0 flex-wrap items-center gap-2 font-display text-2xl font-bold sm:text-3xl">
          {title}
        </h1>
        {aside}
      </div>
    </div>
  );
}
