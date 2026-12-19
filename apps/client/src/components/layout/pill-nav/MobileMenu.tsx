'use client';

import Link from 'next/link';
import { memo, type MouseEvent } from 'react';
import { cn, ThemeToggle } from '@rastro/ui';
import { LAYOUT_LABELS } from '../labels';
import { sectionIdFromHref, type NavItem } from '../navigation';
import { ReportCta } from './ReportCta';

export const MOBILE_MENU_ID = 'menu-celular';

export interface MobileMenuProps {
  open: boolean;
  items: NavItem[];
  activeId: string | null;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
  onClose: () => void;
}

function MobileMenuComponent({ open, items, activeId, onNavigate, onClose }: MobileMenuProps) {
  return (
    <div
      id={MOBILE_MENU_ID}
      hidden={!open}
      className="mt-3 w-[min(100%,20rem)] rounded-3xl border border-border bg-surface p-3 shadow-panel lg:hidden"
    >
      <nav aria-label={LAYOUT_LABELS.mobileNav}>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {items.map((item) => {
            const active = activeId === sectionIdFromHref(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(event) => onNavigate(event, item.href)}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'block rounded-2xl px-4 py-3 text-base font-medium no-underline',
                    active ? 'bg-primary text-on-primary hover:text-on-primary' : 'text-ink hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
        <ThemeToggle variant="ghost" />
        <ReportCta onClick={onClose} className="flex-1" />
      </div>
    </div>
  );
}

export const MobileMenu = memo(MobileMenuComponent);
