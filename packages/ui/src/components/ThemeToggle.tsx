'use client';

import { memo, useEffect, useState } from 'react';
import { cn } from '../lib/cn.js';
import { THEME_STORAGE_KEY } from '../theme/theme-script.js';
import { MoonIcon, SunIcon } from './icons/index.js';

type Theme = 'light' | 'dark';

const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';
const ICON_SIZE = 20;

const LABELS = {
  pending: 'Alternar tema',
  enableDark: 'Ativar modo escuro',
  enableLight: 'Ativar modo claro',
} as const;

function readCurrentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === 'light' || chosen === 'dark') {
    return chosen;
  }
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    return;
  }
}

export type ThemeToggleVariant = 'outline' | 'ghost';

export interface ThemeToggleProps {
  className?: string;
  variant?: ThemeToggleVariant;
}

function ThemeToggleComponent({ className, variant = 'outline' }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(readCurrentTheme());
    const media = window.matchMedia(DARK_SCHEME_QUERY);
    const syncWithSystem = () => setTheme(readCurrentTheme());
    media.addEventListener('change', syncWithSystem);
    return () => media.removeEventListener('change', syncWithSystem);
  }, []);

  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
  const label =
    theme === null ? LABELS.pending : nextTheme === 'dark' ? LABELS.enableDark : LABELS.enableLight;

  function toggle() {
    document.documentElement.dataset.theme = nextTheme;
    persistTheme(nextTheme);
    setTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={theme === null}
      aria-label={label}
      title={theme === null ? undefined : label}
      className={cn(
        'inline-flex size-target flex-none cursor-pointer items-center justify-center text-ink transition-[background-color,transform] duration-200 active:scale-90',
        variant === 'outline'
          ? 'rounded-md border border-border bg-surface hover:bg-surface-2'
          : 'rounded-full hover:bg-surface-2',
        className,
      )}
    >
      {theme === null ? null : (
        <span key={theme} className="animate-pop-in">
          {theme === 'dark' ? <SunIcon size={ICON_SIZE} /> : <MoonIcon size={ICON_SIZE} />}
        </span>
      )}
    </button>
  );
}

export const ThemeToggle = memo(ThemeToggleComponent);
