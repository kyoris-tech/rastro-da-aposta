import { dark, light } from '@rastro/ui/tokens';

export const SITE_NAME = 'Rastro da Aposta';
export const SITE_URL = 'https://rastrodaaposta.com.br';
export const SITE_LOCALE = 'pt_BR';
export const SITE_DESCRIPTION =
  'Monte em minutos uma denúncia completa sobre publicidade de apostas, com perfil, link e código promocional, pronta para o Fala.BR e os canais certos. Gratuito e sem cadastro.';

export const THEME_COLORS = {
  light: light.bg,
  dark: dark.bg,
} as const;

export const ROUTES = {
  home: '/',
  report: '/denunciar',
  tracking: '/acompanhar',
  support: '/apoio',
  privacy: '/privacidade',
  terms: '/termos',
} as const;

export const MAIN_CONTENT_ID = 'conteudo';
