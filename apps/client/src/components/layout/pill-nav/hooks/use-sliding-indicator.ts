'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface IndicatorBox {
  left: number;
  width: number;
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function useSlidingIndicator(activeId: string | null) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef(new Map<string, HTMLAnchorElement>());
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null);

  const measure = useCallback(() => {
    const list = listRef.current;
    const item = activeId ? itemRefs.current.get(activeId) : undefined;
    if (!list || !item) {
      setIndicator(null);
      return;
    }
    const listBox = list.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    setIndicator({ left: itemBox.left - listBox.left, width: itemBox.width });
  }, [activeId]);

  useIsomorphicLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const registerItem = useCallback((id: string, element: HTMLAnchorElement | null) => {
    if (element) {
      itemRefs.current.set(id, element);
    } else {
      itemRefs.current.delete(id);
    }
  }, []);

  return { listRef, indicator, registerItem };
}
