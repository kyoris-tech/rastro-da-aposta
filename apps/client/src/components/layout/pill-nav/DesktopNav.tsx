'use client';

import Link from 'next/link';
import { memo, type MouseEvent } from 'react';
import { cn } from '@rastro/ui';
import { LAYOUT_LABELS } from '../labels';
import { sectionIdFromHref, type NavItem } from '../navigation';
import { useSlidingIndicator } from './hooks/use-sliding-indicator';

export interface DesktopNavProps {
  items: NavItem[];
  activeId: string | null;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}

function DesktopNavComponent({ items, activeId, onNavigate }: DesktopNavProps) {
  const { listRef, indicator, registerItem } = useSlidingIndicator(activeId);

  return (
    <nav aria-label={LAYOUT_LABELS.mainNav} className="hidden lg:block">
      <ul ref={listRef} className="relative m-0 flex list-none items-center gap-0.5 p-1">
        {indicator ? (
          <span
            aria-hidden="true"
            className="absolute inset-y-1 rounded-full bg-primary transition-all duration-300 ease-out motion-reduce:transition-none"
            style={{ left: indicator.left, width: indicator.width }}
          />
        ) : null}
        {items.map((item) => {
          const id = sectionIdFromHref(item.href);
          const active = activeId === id;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                ref={(element) => registerItem(id, element)}
                onClick={(event) => onNavigate(event, item.href)}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'relative z-10 block rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap no-underline transition-colors duration-300',
                  active ? 'text-on-primary hover:text-on-primary' : 'text-muted hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export const DesktopNav = memo(DesktopNavComponent);
