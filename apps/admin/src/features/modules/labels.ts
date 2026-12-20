import type { AdminModule } from './types';

export const ADMIN_HEADER_LABELS = {
  wordmark: 'rastro · painel interno',
  brand: 'rastro',
  brandSuffix: ' · painel interno',
  logout: 'Sair',
  account: 'Minha conta',
} as const;

export const HUB_LABELS = {
  title: 'Início',
  availableTitle: 'Acessos',
  soonTitle: 'Em breve',
  waiting: (count: number) =>
    count === 1 ? '1 aguardando revisão' : `${count} aguardando revisão`,
} as const;

export const MODULE_CARD_LABELS = {
  available: 'Disponível',
  soon: 'Em breve',
} as const;

export const ADMIN_MODULES: AdminModule[] = [
  {
    title: 'Denúncias',
    text: 'Cada denúncia registrada, com perfil, links e códigos.',
    icon: 'inbox',
    tone: 'primary',
    href: '/denuncias',
  },
  {
    title: 'Painel',
    text: 'Denúncias por dia, tema, plataforma e envios aos órgãos.',
    icon: 'chart',
    tone: 'sky',
    href: '/painel',
  },
  {
    title: 'Fila de revisão',
    text: 'Marcar como spam, inválida ou finalizada, com motivo.',
    icon: 'review',
    tone: 'signal',
  },
  {
    title: 'Entidades',
    text: 'Perfis, domínios e códigos citados, sem dados pessoais.',
    icon: 'tag',
    tone: 'violet',
  },
  {
    title: 'Pedidos de titulares',
    text: 'Acesso, correção, exportação e exclusão com prazo.',
    icon: 'requests',
    tone: 'rose',
  },
  {
    title: 'Catálogo',
    text: 'Categorias, destinos, guias e norma vigente.',
    icon: 'book',
    tone: 'amber',
  },
  {
    title: 'Auditoria',
    text: 'Quem fez o quê e quando, sem dados pessoais.',
    icon: 'history',
    tone: 'sky',
  },
  {
    title: 'Usuários',
    text: 'Cadastrar pessoas, perfis de acesso e desativar contas.',
    icon: 'users',
    tone: 'violet',
    href: '/usuarios',
    roles: ['ADMIN'],
  },
];
