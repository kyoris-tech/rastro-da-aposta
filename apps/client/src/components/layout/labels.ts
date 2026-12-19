export const LAYOUT_LABELS = {
  skipToContent: 'Pular para o conteúdo',
  homeLink: 'Rastro da Aposta, página inicial',
  wordmark: 'rastro da aposta',
  mainNav: 'Principal',
  mobileNav: 'Menu',
  footerNav: 'Rodapé',
  fallbackSection: 'Início',
  reportCta: 'Fazer denúncia',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  footer: {
    copyright: (year: number) => `© ${year} Rastro da Aposta`,
    disclaimer:
      'Iniciativa independente da Kyoris Tech. Não é canal oficial do governo e não substitui o Fala.BR.',
    supportBefore: 'Precisa de apoio emocional? Ligue ',
    supportLink: '188 (CVV)',
    supportAfter: ', gratuito e 24 horas.',
    builtBy: 'Desenvolvido pela ',
    company: 'Kyoris Tech',
  },
} as const;

export const SUPPORT_PHONE_HREF = 'tel:188';
export const COMPANY_URL = 'https://kyoristech.com';
