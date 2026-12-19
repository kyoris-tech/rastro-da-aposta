import type { ReportStatus } from '@rastro/contracts';

export const STATUS_LABELS: Record<ReportStatus, string> = {
  DRAFT: 'Rascunho',
  ANALYZING: 'Em análise',
  READY_FOR_REVIEW: 'Aguardando revisão',
  FINALIZED: 'Finalizada',
  SPAM: 'Spam',
  INVALID: 'Inválida',
};

export const PLATFORM_LABELS: Record<string, string> = {
  INSTAGRAM: 'Instagram',
  TIKTOK: 'TikTok',
  YOUTUBE: 'YouTube',
  KWAI: 'Kwai',
  X: 'X',
  FACEBOOK: 'Facebook',
  TELEGRAM: 'Telegram',
  WHATSAPP: 'WhatsApp',
  DISCORD: 'Discord',
  APP_STORE: 'Lojas de apps',
  WEB: 'Site',
  OTHER: 'Outra',
};

export const REPORTS_LABELS = {
  title: 'Denúncias recebidas',
  lead: 'Cada denúncia é registrada quando a pessoa chega na etapa de revisão. Edições atualizam o mesmo registro.',
  back: 'Voltar ao painel',
  total: (count: number) => (count === 1 ? '1 denúncia' : `${count} denúncias`),
  filterLabel: 'Filtrar por situação',
  allStatuses: 'Todas',
  empty: 'Nenhuma denúncia por aqui ainda.',
  columns: {
    date: 'Recebida em',
    category: 'Categoria',
    profile: 'Perfil',
    links: 'Links',
    codes: 'Códigos',
    status: 'Situação',
  },
  noProfile: 'Sem perfil',
  open: 'Abrir',
  previous: 'Anterior',
  next: 'Próxima',
  pageOf: (page: number, pages: number) => `Página ${page} de ${pages}`,
} as const;

export const REPORT_DETAIL_LABELS = {
  back: 'Voltar à lista',
  title: 'Denúncia',
  receivedAt: 'Recebida em',
  updatedAt: 'Atualizada em',
  category: 'Categoria',
  profile: 'Perfil',
  links: 'Links divulgados',
  codes: 'Códigos promocionais',
  none: 'Nenhum informado',
  externalLinkNote: 'Abra links suspeitos só em ambiente isolado.',
  notFound: 'Denúncia não encontrada.',
} as const;
