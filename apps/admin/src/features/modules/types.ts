import type { AdminRole } from '@rastro/contracts';

export type AdminModuleIcon =
  'chart' | 'inbox' | 'review' | 'tag' | 'requests' | 'book' | 'history' | 'users';
export type AdminModuleTone = 'primary' | 'signal' | 'violet' | 'rose' | 'sky' | 'amber';

export interface AdminModule {
  title: string;
  text: string;
  icon: AdminModuleIcon;
  tone: AdminModuleTone;
  href?: string;
  roles?: readonly AdminRole[];
}
