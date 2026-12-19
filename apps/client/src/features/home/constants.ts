import type { TrailStep } from '@rastro/ui';

export const HOME_SECTION_IDS = {
  howItWorks: 'como-funciona',
  categories: 'categorias',
  privacy: 'privacidade',
  tracking: 'acompanhar',
  journal: 'jornal',
} as const;

export const HERO_ARROW_SIZE = 18;

export const TRAIL_EXAMPLE_STEPS: TrailStep[] = [
  { label: 'Publicação', value: 'Story de @perfil.exemplo no Instagram', dot: 'start' },
  { label: 'Link encurtado', value: 'encurta.exemplo/b0nus', mono: true },
  { label: 'Site de afiliado', value: 'promo-exemplo.net/?', mono: true },
  { label: 'Destino final', value: 'casa-exemplo.bet', mono: true, dot: 'end' },
];

export const TRAIL_EXAMPLE_REF_PARAM = 'ref=abc123';
export const TRAIL_EXAMPLE_AFFILIATE_INDEX = 2;

export function categoryReportHref(slug: string): string {
  return `/denunciar?categoria=${slug}`;
}
