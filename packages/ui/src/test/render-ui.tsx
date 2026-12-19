import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import { userEvent, type UserEvent } from '@testing-library/user-event';
import type { ReactElement } from 'react';

export interface RenderUiResult extends RenderResult {
  user: UserEvent;
}

export function renderUi(ui: ReactElement, options?: RenderOptions): RenderUiResult {
  return { user: userEvent.setup(), ...render(ui, options) };
}

export function mockColorScheme(prefersDark: boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({
      matches: prefersDark && query.includes('dark'),
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }),
  });
}
