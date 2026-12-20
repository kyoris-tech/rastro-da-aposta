import type { OccurrenceFormat, Platform } from '@rastro/contracts';

export const PLATFORM_NAMES: Record<Platform, string> = {
  INSTAGRAM: 'Instagram',
  TIKTOK: 'TikTok',
  YOUTUBE: 'YouTube',
  KWAI: 'Kwai',
  X: 'X (Twitter)',
  FACEBOOK: 'Facebook',
  TELEGRAM: 'Telegram',
  WHATSAPP: 'WhatsApp',
  DISCORD: 'Discord',
  WEB: 'Site',
  APP_STORE: 'Loja de apps',
  OTHER: 'Outra',
};

export const FORMAT_LABELS: Record<OccurrenceFormat, string> = {
  STORY: 'Story',
  POST: 'Post (foto ou carrossel)',
  VIDEO_POST: 'Vídeo ou reels',
  LIVE: 'Live',
  AD: 'Anúncio patrocinado',
  GROUP_OR_CHANNEL: 'Grupo ou canal',
  WEBSITE: 'Site',
  APP: 'Aplicativo',
  OTHER: 'Outro',
};

export const REPORT_TEXT = {
  signature: 'Denúncia organizada com o Rastro da Aposta (rastrodaaposta.com.br).',
  platformGreeting: (name: string) => `Olá, equipe do ${name}.`,
  platformIntro: 'Quero denunciar publicidade de apostas encontrada na plataforma.',
  platformRequest:
    'Peço que o conteúdo seja analisado e removido, conforme as regras da plataforma e a lei brasileira.',
  governmentSubject: (category: string) => `Assunto: publicidade de apostas — ${category}`,
  governmentIntro: 'Venho registrar denúncia de publicidade de apostas.',
  governmentRequest: 'Solicito a apuração dos fatos e as providências cabíveis.',
  profile: 'Perfil',
  links: 'Links divulgados',
  promoCodes: 'Códigos promocionais',
  legalBasis: 'Regra vigente',
  narrative: 'Relato',
  format: 'Formato',
  observedAt: 'Visto em',
  atTime: (time: string) => ` às ${time}`,
  protocol: 'Protocolo no Rastro da Aposta',
  emailSubject: 'Denúncia de publicidade de apostas',
} as const;
