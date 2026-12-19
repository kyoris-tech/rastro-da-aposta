import { ROUTES } from '@/config/site';

export interface NavItem {
  href: string;
  label: string;
}

export const MAIN_NAV: NavItem[] = [
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#categorias', label: 'O que denunciar' },
  { href: '/#acompanhar', label: 'Acompanhar' },
  { href: '/#jornal', label: 'Jornal' },
];

export const FOOTER_COLUMNS: NavItem[][] = [
  MAIN_NAV,
  [
    { href: ROUTES.privacy, label: 'Privacidade' },
    { href: ROUTES.terms, label: 'Termos de uso' },
    { href: ROUTES.support, label: 'Página de apoio' },
  ],
];

export function sectionIdFromHref(href: string): string {
  return href.split('#')[1] ?? '';
}
