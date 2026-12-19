import type { AdminModule } from './types';

export const ADMIN_HEADER_LABELS = {
  wordmark: 'rastro · painel interno',
} as const;

export const ADMIN_MODULES: AdminModule[] = [
  { title: 'Painel', text: 'Denúncias por dia, categoria e plataforma; conversão para protocolo no Fala.BR; gasto de IA.' },
  { title: 'Fila de revisão', text: 'Denúncias para marcar como spam, inválidas ou finalizadas, com motivo registrado.' },
  { title: 'Entidades', text: 'Perfis, domínios e códigos citados, só para uso interno e sem dados pessoais.' },
  { title: 'Pedidos de titulares', text: 'Acesso, correção, exportação e exclusão com prazo e confirmação em duas etapas.' },
  { title: 'Catálogo', text: 'Categorias, destinos, guias e norma vigente, com versão e data de verificação.' },
  { title: 'Auditoria', text: 'Quem fez o quê e quando, sem dados pessoais nos registros.' },
];
