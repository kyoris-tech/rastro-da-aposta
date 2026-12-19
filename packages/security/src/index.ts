import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

/**
 * Assinatura HMAC das chamadas BFF → API.
 *
 * O BFF (client ou admin) assina método, caminho, horário, nonce e hash do corpo.
 * A API verifica a assinatura, a janela de tempo e, fora deste pacote, se o nonce já foi usado.
 */

export const HEADER_KEY_ID = 'x-rastro-key';
export const HEADER_TIMESTAMP = 'x-rastro-timestamp';
export const HEADER_NONCE = 'x-rastro-nonce';
export const HEADER_SIGNATURE = 'x-rastro-signature';

/** Janela aceita entre o horário da assinatura e o da verificação, em segundos. */
export const DEFAULT_TOLERANCE_SECONDS = 300;

export type SignatureHeaders = {
  [HEADER_KEY_ID]: string;
  [HEADER_TIMESTAMP]: string;
  [HEADER_NONCE]: string;
  [HEADER_SIGNATURE]: string;
};

export type SignInput = {
  method: string;
  /** Caminho com query string, ex.: /v1/reports?x=1 */
  path: string;
  body?: string | Uint8Array;
  keyId: string;
  secret: string;
  /** Segundos desde a época Unix. Padrão: agora. */
  timestamp?: number;
  nonce?: string;
};

export type VerifyInput = {
  method: string;
  path: string;
  body?: string | Uint8Array;
  headers: Record<string, string | string[] | undefined>;
  /** Segredos aceitos, por keyId (ex.: { client: '...', admin: '...' }). */
  secrets: Record<string, string>;
  now?: number;
  toleranceSeconds?: number;
};

export type VerifyResult =
  | { ok: true; keyId: string; nonce: string; timestamp: number }
  | { ok: false; reason: 'missing_headers' | 'unknown_key' | 'expired' | 'bad_signature' };

const MIN_SECRET_LENGTH = 32;

export function sha256Hex(data: string | Uint8Array = ''): string {
  return createHash('sha256').update(data).digest('hex');
}

export function canonicalString(
  method: string,
  path: string,
  timestamp: number,
  nonce: string,
  body?: string | Uint8Array,
): string {
  return [method.toUpperCase(), path, String(timestamp), nonce, sha256Hex(body ?? '')].join('\n');
}

function hmac(secret: string, payload: string): string {
  return createHmac('sha256', secret).update(payload).digest('hex');
}

function assertSecret(secret: string): void {
  if (secret.length < MIN_SECRET_LENGTH) {
    throw new Error(`O segredo HMAC precisa ter pelo menos ${MIN_SECRET_LENGTH} caracteres.`);
  }
}

export function signRequest(input: SignInput): SignatureHeaders {
  assertSecret(input.secret);
  const timestamp = input.timestamp ?? Math.floor(Date.now() / 1000);
  const nonce = input.nonce ?? randomUUID();
  const payload = canonicalString(input.method, input.path, timestamp, nonce, input.body);
  return {
    [HEADER_KEY_ID]: input.keyId,
    [HEADER_TIMESTAMP]: String(timestamp),
    [HEADER_NONCE]: nonce,
    [HEADER_SIGNATURE]: hmac(input.secret, payload),
  };
}

function header(headers: VerifyInput['headers'], name: string): string | undefined {
  const value = headers[name] ?? headers[name.toLowerCase()];
  return Array.isArray(value) ? value[0] : value;
}

export function verifyRequest(input: VerifyInput): VerifyResult {
  const keyId = header(input.headers, HEADER_KEY_ID);
  const timestampRaw = header(input.headers, HEADER_TIMESTAMP);
  const nonce = header(input.headers, HEADER_NONCE);
  const signature = header(input.headers, HEADER_SIGNATURE);

  if (!keyId || !timestampRaw || !nonce || !signature) {
    return { ok: false, reason: 'missing_headers' };
  }

  const secret = input.secrets[keyId];
  if (!secret) {
    return { ok: false, reason: 'unknown_key' };
  }

  const timestamp = Number(timestampRaw);
  const now = input.now ?? Math.floor(Date.now() / 1000);
  const tolerance = input.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;
  if (!Number.isInteger(timestamp) || Math.abs(now - timestamp) > tolerance) {
    return { ok: false, reason: 'expired' };
  }

  const expected = hmac(secret, canonicalString(input.method, input.path, timestamp, nonce, input.body));
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(signature, 'hex');
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, reason: 'bad_signature' };
  }

  return { ok: true, keyId, nonce, timestamp };
}
