import type { AdminProfile, AdminUserSummary } from '@rastro/contracts';

export const ADMIN: AdminProfile = {
  id: '0b6f2a52-6f0e-4a3e-9a51-4b2a9f6f1c11',
  username: 'paulo',
  displayName: 'Paulo Henrique',
  role: 'ADMIN',
};

export const ANALYST: AdminProfile = {
  ...ADMIN,
  id: '7c1d1a0e-3b2f-4d8e-9f7a-2a1b3c4d5e6f',
  username: 'ana',
  displayName: 'Ana Lima',
  role: 'ANALYST',
};

export function summary(
  profile: AdminProfile,
  overrides: Partial<AdminUserSummary> = {},
): AdminUserSummary {
  const base: AdminUserSummary = {
    ...profile,
    status: 'active',
    mustChangePassword: false,
    lastLoginAt: null,
    createdAt: '2026-12-19T12:00:00.000Z',
  };
  return Object.assign(base, overrides);
}
