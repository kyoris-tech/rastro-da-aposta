export type CategoryIconName = 'person' | 'globe' | 'chat' | 'wallet' | 'alert' | 'shield';
export type CategoryTone = 'primary' | 'signal' | 'violet' | 'rose' | 'sky' | 'amber';

export interface CategoryVisual {
  icon: CategoryIconName;
  tone: CategoryTone;
}

const FALLBACK_VISUAL: CategoryVisual = { icon: 'alert', tone: 'primary' };

const VISUALS_BY_SLUG: Record<string, CategoryVisual> = {
  'divulgacao-perfil': { icon: 'person', tone: 'primary' },
  'site-aplicativo': { icon: 'globe', tone: 'sky' },
  'grupo-canal': { icon: 'chat', tone: 'violet' },
  'prejuizo-apostador': { icon: 'wallet', tone: 'signal' },
  'golpe-dinheiro': { icon: 'alert', tone: 'rose' },
  'conteudo-menores': { icon: 'shield', tone: 'amber' },
};

export function categoryVisual(slug: string): CategoryVisual {
  return VISUALS_BY_SLUG[slug] ?? FALLBACK_VISUAL;
}
