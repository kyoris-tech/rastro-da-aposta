import type { SubmissionStatus } from '@rastro/contracts';
import type { TrackingField, TrackingSessionResult } from './types';

export const TRACK_FORM_LABELS = {
  protocol: 'Protocolo',
  protocolPlaceholder: 'RP-7K2M-9QXD',
  accessCode: 'Código de acesso',
  submit: 'Consultar',
  sending: 'Consultando…',
} as const;

export const TRACK_FIELD_ERRORS: Record<TrackingField, string> = {
  protocol: 'Confira o protocolo. O formato é RP-XXXX-XXXX.',
  accessCode: 'O código de acesso tem pelo menos 8 caracteres.',
};

export const TRACK_RESULT_ERRORS: Record<Exclude<TrackingSessionResult, 'ok'>, string> = {
  rejected: 'Protocolo ou código de acesso não conferem.',
  unavailable: 'Não foi possível consultar agora. Tente de novo em alguns minutos.',
  offline: 'Sem conexão. Confira a internet e tente de novo.',
};

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  NOT_FILED: 'Ainda não enviei',
  FILED: 'Enviei',
  ANSWERED: 'O órgão respondeu',
  FORWARDED: 'Foi encaminhada',
  ARCHIVED: 'Foi arquivada',
};

export const SUBMISSION_LABELS = {
  protocol: (destination: string) => `Protocolo em ${destination}`,
  protocolPlaceholder: 'Ex.: 00106.012345/2026-11',
  status: (destination: string) => `Situação em ${destination}`,
  save: 'Salvar',
  saving: 'Salvando…',
  saved: 'Salvo',
  expired: 'Sua sessão expirou. Entre de novo com o protocolo e o código.',
  error: 'Não foi possível salvar agora. Tente de novo em instantes.',
} as const;

export const TRACKING_VIEW_LABELS = {
  loading: 'Carregando sua denúncia…',
  loginTitle: 'Acompanhe sua denúncia',
  loginLead: 'Use o protocolo RP e o código de acesso que apareceram quando você registrou.',
  title: (protocol: string) => `Denúncia ${protocol}`,
  registeredAt: (date: string) => `Registrada em ${date}`,
  summary: 'Resumo',
  category: 'O que você viu',
  profile: 'Perfil',
  links: 'Links',
  promoCodes: 'Códigos',
  format: 'Formato',
  observedAt: 'Quando viu',
  atTime: (time: string) => ` às ${time}`,
  narrative: 'Relato',
  none: 'Não informado',
  destinationsTitle: 'Onde você enviou',
  destinationsLead:
    'Informe o número de protocolo que cada órgão ou plataforma te deu. É ele que permite cobrar uma resposta.',
  open: 'Abrir canal',
  newTab: '(abre em nova aba)',
  logout: 'Sair',
  unavailable: 'Não foi possível carregar agora. Tente de novo em alguns minutos.',
  retry: 'Tentar de novo',
} as const;

export const SUBMISSION_DIALOG_LABELS = {
  title: 'Informar protocolo do órgão',
  lead: 'Depois de enviar, cole aqui o número que o órgão ou a plataforma te deu. Você também pode fazer isso depois, em Acompanhar.',
  close: 'Fechar',
} as const;
