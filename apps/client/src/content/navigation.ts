export type NavItem = { href: string; label: string };

export const mainNav: NavItem[] = [
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#categorias', label: 'O que denunciar' },
  { href: '/#acompanhar', label: 'Acompanhar' },
  { href: '/#jornal', label: 'Jornal' },
];

export const footerColumns: NavItem[][] = [
  mainNav,
  [
    { href: '/privacidade', label: 'Privacidade' },
    { href: '/termos', label: 'Termos de uso' },
    { href: '/apoio', label: 'Página de apoio' },
  ],
];
