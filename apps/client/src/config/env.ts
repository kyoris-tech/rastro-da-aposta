import 'server-only';

export interface ServerEnv {
  apiUrl: string;
  bffKeyId: string;
  bffHmacSecret: string;
  isProduction: boolean;
}

const MIN_SECRET_LENGTH = 32;

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Variável de ambiente ausente: ${name}`);
  }
  return value;
}

export function getServerEnv(): ServerEnv {
  const bffHmacSecret = required('BFF_HMAC_SECRET');
  if (bffHmacSecret.length < MIN_SECRET_LENGTH) {
    throw new Error(`BFF_HMAC_SECRET precisa ter pelo menos ${MIN_SECRET_LENGTH} caracteres`);
  }
  return {
    apiUrl: required('API_URL'),
    bffKeyId: required('BFF_KEY_ID'),
    bffHmacSecret,
    isProduction: process.env.NODE_ENV === 'production',
  };
}

export function getTurnstileSiteKey(): string | null {
  if (process.env.TURNSTILE_DISABLED === 'true') {
    return null;
  }
  const siteKey = process.env.TURNSTILE_SITE_KEY?.trim();
  if (!siteKey && process.env.NODE_ENV === 'production') {
    throw new Error('Variável de ambiente ausente: TURNSTILE_SITE_KEY');
  }
  return siteKey || null;
}
