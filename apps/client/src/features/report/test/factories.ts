import type {
  CategoryResponse,
  LegalRuleResponse,
  PlatformChannelResponse,
} from '@rastro/contracts';
import type { ReportCatalog } from '../types';

export function makeCategory(overrides: Partial<CategoryResponse> = {}): CategoryResponse {
  return {
    slug: 'divulgacao-perfil',
    name: 'Divulgação por perfil',
    description: 'Influenciador ou página com link, cupom ou bônus',
    destinations: [
      {
        slug: 'fala-br',
        name: 'Fala.BR — Ministério da Fazenda',
        url: 'https://falabr.cgu.gov.br/web/manifestacao/criar?tipo=1',
        isPrimary: true,
      },
      {
        slug: 'rede-social',
        name: 'Denúncia na rede social',
        url: 'https://exemplo.test/redes',
        isPrimary: false,
      },
    ],
    ...overrides,
  };
}

export function makeCategories(): CategoryResponse[] {
  return [
    makeCategory(),
    makeCategory({
      slug: 'site-aplicativo',
      name: 'Site ou aplicativo',
      description: 'Bet, cassino online, site espelho ou app',
      destinations: [
        {
          slug: 'fala-br',
          name: 'Fala.BR — Ministério da Fazenda',
          url: 'https://falabr.cgu.gov.br/web/manifestacao/criar?tipo=1',
          isPrimary: true,
        },
        {
          slug: 'loja-apps',
          name: 'Denúncia na loja de aplicativos',
          url: 'https://exemplo.test/lojas',
          isPrimary: false,
        },
      ],
    }),
  ];
}

export function makeRule(overrides: Partial<LegalRuleResponse> = {}): LegalRuleResponse {
  return {
    slug: 'mp-1394-2026',
    title: 'Medida Provisória nº 1.394/2026',
    summary: 'Proíbe a publicidade de apostas de quota fixa no Brasil.',
    sourceUrl: 'https://exemplo.test/norma',
    validFrom: '2026-09-25T00:00:00.000Z',
    ...overrides,
  };
}

export function makeChannels(): PlatformChannelResponse[] {
  return [
    {
      platform: 'INSTAGRAM',
      name: 'Instagram',
      steps: ['Abra o perfil ou a publicação.', 'Toque nos três pontos e em Denunciar.'],
      links: [{ label: 'Central de Ajuda do Instagram', url: 'https://help.instagram.com/' }],
    },
    {
      platform: 'TELEGRAM',
      name: 'Telegram',
      steps: ['Abra o canal.', 'Toque em Denunciar.'],
      links: [{ label: 'abuse@telegram.org', url: 'mailto:abuse@telegram.org' }],
    },
    {
      platform: 'APP_STORE',
      name: 'Lojas de aplicativos',
      steps: ['Use o formulário da loja.'],
      links: [{ label: 'Report a Problem da Apple', url: 'https://reportaproblem.apple.com/' }],
    },
  ];
}

export function makeCatalog(overrides: Partial<ReportCatalog> = {}): ReportCatalog {
  return { categories: makeCategories(), rule: makeRule(), channels: makeChannels(), ...overrides };
}
