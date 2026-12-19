'use client';

import { useEffect, useState } from 'react';
import { sectionIdFromHref, type NavItem } from '../../navigation';

const OBSERVER_ROOT_MARGIN = '-45% 0px -50% 0px';

export function useActiveSection(items: NavItem[], enabled: boolean) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActiveId(null);
      return;
    }
    const firstId = sectionIdFromHref(items[0]?.href ?? '');
    const sections = items
      .map((item) => document.getElementById(sectionIdFromHref(item.href)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          } else if (entry.target.id === firstId && entry.boundingClientRect.top > 0) {
            setActiveId(null);
          }
        }
      },
      { rootMargin: OBSERVER_ROOT_MARGIN, threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items, enabled]);

  return [activeId, setActiveId] as const;
}
