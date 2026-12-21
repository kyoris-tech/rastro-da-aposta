import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

configure({ asyncUtilTimeout: 5000 });

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

vi.mock('@/features/auth/actions', () => ({
  loginAction: vi.fn(async () => ({ status: 'idle' })),
  logoutAction: vi.fn(async () => undefined),
  activateAction: vi.fn(async () => ({ status: 'idle' })),
  requiredPasswordAction: vi.fn(async () => ({ status: 'idle' })),
}));

vi.mock('@/features/account/actions', () => ({
  updateProfileAction: vi.fn(async () => ({ status: 'idle' })),
  changePasswordAction: vi.fn(async () => ({ status: 'idle' })),
}));

vi.mock('@/features/users/actions', () => ({
  createUserAction: vi.fn(async () => ({ status: 'idle' })),
  resetAccessAction: vi.fn(async () => ({ status: 'idle' })),
  updateUserAction: vi.fn(async () => ({ status: 'idle' })),
  requirePasswordChangeAction: vi.fn(async () => ({ status: 'idle' })),
}));
