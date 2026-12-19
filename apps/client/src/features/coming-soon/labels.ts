import type { ComingSoonContent } from './types';

export const COMING_SOON_LABELS = {
  inProgress: 'Em construção',
  backHome: 'Voltar para o início',
} as const;

export const COMING_SOON_PAGES = {
  report: {
    title: 'Fazer uma denúncia',
    sprint: 'Sprint 1',
    paragraphs: [
      'O formulário guiado está sendo construído: categoria, perfil, link, código promocional e prints, com o texto pronto para o Fala.BR.',
    ],
  },
  tracking: {
    title: 'Acompanhar denúncia',
    sprint: 'Sprint 3',
    paragraphs: ['Em breve você vai poder registrar o protocolo do Fala.BR e atualizar o andamento de cada envio por aqui.'],
  },
  support: {
    title: 'Página de apoio',
    sprint: 'Sprint 4',
    paragraphs: [
      'Se as apostas estão trazendo sofrimento para você ou alguém próximo, ligue 188 (CVV), gratuito e 24 horas. Em breve, esta página reúne serviços de apoio e orientação.',
    ],
  },
} as const satisfies Record<string, ComingSoonContent>;
