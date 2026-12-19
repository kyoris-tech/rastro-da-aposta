'use client';

import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from '../components/icons.js';
import { cx } from '../lib/cx.js';
import { THEME_STORAGE_KEY } from './theme-script.js';

type Theme = 'light' | 'dark';

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === 'light' || chosen === 'dark') return chosen;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Alterna entre claro e escuro e guarda a escolha neste navegador.
 * Antes de montar, mostra só o espaço do botão para não divergir do HTML do servidor.
 */
export function ThemeToggle({ className, variant = 'outline' }: { className?: string; variant?: 'outline' | 'ghost' }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setTheme(currentTheme());
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? 'Ativar modo escuro' : 'Ativar modo claro';

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Navegação privada ou armazenamento bloqueado: o tema vale só nesta visita.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={theme === null}
      aria-label={theme === null ? 'Alternar tema' : label}
      title={theme === null ? undefined : label}
      className={cx(
        'inline-flex size-target flex-none cursor-pointer items-center justify-center text-ink transition-colors duration-150',
        variant === 'outline'
          ? 'rounded-md border border-border bg-surface hover:bg-surface-2'
          : 'rounded-full hover:bg-surface-2',
        className,
      )}
    >
      {theme === null ? null : theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
    </button>
  );
}
