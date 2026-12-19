import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { mockColorScheme, renderUi } from '../test/render-ui.js';
import { THEME_STORAGE_KEY } from '../theme/theme-script.js';
import { ThemeToggle } from './ThemeToggle.js';

describe('ThemeToggle', () => {
  it('oferece o modo escuro quando o sistema está no claro', async () => {
    mockColorScheme(false);
    renderUi(<ThemeToggle />);
    expect(await screen.findByRole('button', { name: 'Ativar modo escuro' })).toBeEnabled();
  });

  it('oferece o modo claro quando o sistema está no escuro', async () => {
    mockColorScheme(true);
    renderUi(<ThemeToggle />);
    expect(await screen.findByRole('button', { name: 'Ativar modo claro' })).toBeInTheDocument();
  });

  it('alterna o tema no html e guarda a escolha', async () => {
    mockColorScheme(false);
    const { user } = renderUi(<ThemeToggle />);
    await user.click(await screen.findByRole('button', { name: 'Ativar modo escuro' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(screen.getByRole('button', { name: 'Ativar modo claro' })).toBeInTheDocument();
  });

  it('respeita o tema já escolhido em vez do sistema', async () => {
    mockColorScheme(false);
    document.documentElement.dataset.theme = 'dark';
    renderUi(<ThemeToggle />);
    expect(await screen.findByRole('button', { name: 'Ativar modo claro' })).toBeInTheDocument();
  });
});
