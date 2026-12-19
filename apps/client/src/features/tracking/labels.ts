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
