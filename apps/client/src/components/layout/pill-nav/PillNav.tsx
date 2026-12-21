'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { ThemeToggle, TrailMark } from '@rastro/ui';
import { ROUTES } from '@/config/site';
import { LAYOUT_LABELS } from '../labels';
import { MAIN_NAV, sectionIdFromHref } from '../navigation';
import { DesktopNav } from './DesktopNav';
import { MenuButton } from './MenuButton';
import { MOBILE_MENU_ID, MobileMenu } from './MobileMenu';
import { ReportCta } from './ReportCta';
import { useActiveSection } from './hooks/use-active-section';
import { useEscapeKey } from './hooks/use-escape-key';

const NAV_MARK_SIZE = 28;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function PillNav() {
  const onHome = usePathname() === ROUTES.home;
  const [activeId, setActiveId] = useActiveSection(MAIN_NAV, onHome);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setOpen(false), []);
  const toggleMenu = useCallback(() => setOpen((current) => !current), []);
  const closeAndRefocus = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEscapeKey(open, closeAndRefocus);

  const onNavigate = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      setOpen(false);
      if (!onHome) {
        return;
      }
      const target = document.getElementById(sectionIdFromHref(href));
      if (!target) {
        return;
      }
      event.preventDefault();
      setActiveId(target.id);
      target.scrollIntoView({
        behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth',
      });
      history.replaceState(null, '', href);
    },
    [onHome, setActiveId],
  );

  const activeLabel =
    MAIN_NAV.find((item) => sectionIdFromHref(item.href) === activeId)?.label ??
    LAYOUT_LABELS.fallbackSection;

  return (
    <header className="fixed inset-x-0 top-2 z-50 flex animate-fade-in justify-center px-4 md:top-3">
      <div className="relative flex w-full max-w-max flex-col items-center">
        <div className="flex w-full items-center gap-2 rounded-full border border-border/70 bg-surface/90 py-1.5 pr-1.5 pl-3 shadow-pill backdrop-blur-xl supports-[backdrop-filter]:bg-surface/85 sm:gap-3 md:pl-4">
          <Link
            href={ROUTES.home}
            aria-label={LAYOUT_LABELS.homeLink}
            className="flex flex-none items-center gap-2 rounded-full no-underline"
          >
            <TrailMark size={NAV_MARK_SIZE} />
            <span className="hidden font-display text-[17px] font-bold whitespace-nowrap text-ink xl:inline">
              {LAYOUT_LABELS.wordmark}
            </span>
          </Link>

          <DesktopNav items={MAIN_NAV} activeId={activeId} onNavigate={onNavigate} />

          <span
            className="min-w-0 flex-1 truncate px-1 text-[13px] font-semibold text-ink lg:hidden"
            aria-hidden="true"
          >
            {activeLabel}
          </span>

          <ThemeToggle variant="ghost" className="max-sm:hidden" />
          <ReportCta className="max-sm:hidden" />
          <MenuButton
            ref={menuButtonRef}
            open={open}
            controls={MOBILE_MENU_ID}
            onToggle={toggleMenu}
          />
        </div>

        <MobileMenu
          open={open}
          items={MAIN_NAV}
          activeId={activeId}
          onNavigate={onNavigate}
          onClose={closeMenu}
        />
      </div>
    </header>
  );
}
