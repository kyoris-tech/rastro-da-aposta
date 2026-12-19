import type { Platform } from '@rastro/contracts';

export const NOT_GAMBLING_OPTION = 'nao-e-aposta';
export const CATEGORY_QUERY_PARAM = 'categoria';
export const MAX_LINKS = 10;
export const MAX_PROMO_CODES = 10;

export const TARGET_ERROR_KEYS = {
  general: 'general',
  platform: 'platform',
  handle: 'handle',
  profileUrl: 'profileUrl',
  link: (index: number) => `links.${index}`,
  promoCode: (index: number) => `promoCodes.${index}`,
} as const;

export const PLATFORM_OPTIONS: { value: Platform; label: string }[] = [
  { value: 'INSTAGRAM', label: 'Instagram' },
  { value: 'TIKTOK', label: 'TikTok' },
  { value: 'YOUTUBE', label: 'YouTube' },
  { value: 'KWAI', label: 'Kwai' },
  { value: 'X', label: 'X (Twitter)' },
  { value: 'FACEBOOK', label: 'Facebook' },
  { value: 'TELEGRAM', label: 'Telegram' },
  { value: 'WHATSAPP', label: 'WhatsApp' },
  { value: 'DISCORD', label: 'Discord' },
  { value: 'WEB', label: 'Site' },
  { value: 'APP_STORE', label: 'Loja de apps' },
  { value: 'OTHER', label: 'Outra' },
];

export function platformLabel(value: Platform): string {
  return PLATFORM_OPTIONS.find((option) => option.value === value)?.label ?? value;
}

export const REPORT_HUMAN_ACTION = 'report';
