'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { ThemeToggle, TrailMark, cx } from '@rastro/ui';
import { mainNav } from '@/content/navigation';

type Indicator = { left: number; width: number };

const sectionId = (href: string) => href.split('#')[1] ?? '';

// useLayoutEffect no navegador, sem aviso no servidor.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Menu pílula flutuante, no padrão dos sites da Kyoris e da Letmor:
 * fundo translúcido, indicador que desliza até a seção visível e menu recolhido no celular.
 */
export function PillNav() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [activeId, setActiveId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef(new Map<string, HTMLAnchorElement>());
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const updateIndicator = useCallback(() => {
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

  useIsoLayoutEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  // Marca a seção mais visível no meio da tela; no topo (hero), nenhuma fica ativa.
  useEffect(() => {
    if (!onHome) {
      setActiveId(null);
      return;
    }
    const sections = mainNav
      .map((item) => document.getElementById(sectionId(item.href)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
          else if (entry.target.id === sectionId(mainNav[0]!.href) && entry.boundingClientRect.top > 0) setActiveId(null);
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHome]);

  // Esc fecha o menu do celular e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function onNavigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    if (!onHome) return; // fora da home, o Link leva para /#secao normalmente
    const target = document.getElementById(sectionId(href));
    if (!target) return;
    event.preventDefault();
    setActiveId(target.id);
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', href);
  }

  const activeLabel = mainNav.find((item) => sectionId(item.href) === activeId)?.label ?? 'Início';
  const glass =
    'border border-border/70 bg-surface/75 shadow-[0_12px_32px_-12px_rgb(15_22_38/0.18)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/60';

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6">
      <div className="flex w-full max-w-max flex-col items-center">
        <div className={cx('flex w-full items-center gap-2 rounded-full py-1.5 pr-1.5 pl-3 sm:gap-3 md:pl-4', glass)}>
          <Link href="/" aria-label="Rastro da Aposta, página inicial" className="flex flex-none items-center gap-2 rounded-full no-underline">
            <TrailMark size={28} />
            <span className="hidden font-display text-[17px] font-bold whitespace-nowrap text-ink xl:inline">rastro da aposta</span>
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul ref={listRef} className="relative m-0 flex list-none items-center gap-0.5 p-1">
              {indicator ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1 rounded-full bg-primary transition-all duration-300 ease-out motion-reduce:transition-none"
                  style={{ left: indicator.left, width: indicator.width }}
                />
              ) : null}
              {mainNav.map((item) => {
                const id = sectionId(item.href);
                const active = activeId === id;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      ref={(element) => {
                        if (element) itemRefs.current.set(id, element);
                      }}
                      onClick={(event) => onNavigate(event, item.href)}
                      aria-current={active ? 'location' : undefined}
                      className={cx(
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

          <span className="min-w-0 flex-1 truncate px-1 text-sm font-semibold text-ink lg:hidden" aria-hidden="true">
            {activeLabel}
          </span>

          <ThemeToggle variant="ghost" className="max-sm:hidden" />

          <Link
            href="/denunciar"
            className="inline-flex min-h-target flex-none items-center rounded-full bg-primary px-5 text-sm font-semibold whitespace-nowrap text-on-primary no-underline transition-colors duration-150 hover:bg-primary-hover hover:text-on-primary max-sm:hidden"
          >
            Fazer denúncia
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-celular"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex size-target flex-none cursor-pointer items-center justify-center rounded-full text-ink hover:bg-surface-2 lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        <div
          id="menu-celular"
          hidden={!open}
          className="mt-3 w-[min(100%,20rem)] rounded-3xl border border-border bg-surface p-3 shadow-[0_18px_40px_-16px_rgb(15_22_38/0.3)] lg:hidden"
        >
          <nav aria-label="Menu">
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {mainNav.map((item) => {
                const active = activeId === sectionId(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={(event) => onNavigate(event, item.href)}
                      aria-current={active ? 'location' : undefined}
                      className={cx(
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
            <Link
              href="/denunciar"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-target flex-1 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-on-primary no-underline hover:bg-primary-hover hover:text-on-primary"
            >
              Fazer denúncia
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
