import { describe, expect, it } from 'vitest';
import { HEADER_SIGNATURE, signRequest, verifyRequest } from './index.js';

const secrets = {
  client: 'c'.repeat(48),
  admin: 'a'.repeat(48),
};

const base = {
  method: 'POST',
  path: '/v1/reports',
  body: JSON.stringify({ categorySlug: 'divulgacao-perfil' }),
};

describe('assinatura HMAC', () => {
  it('aceita uma chamada assinada corretamente', () => {
    const headers = signRequest({ ...base, keyId: 'client', secret: secrets.client });
    const result = verifyRequest({ ...base, headers, secrets });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.keyId).toBe('client');
  });

  it('recusa chamada sem cabeçalhos', () => {
    expect(verifyRequest({ ...base, headers: {}, secrets })).toEqual({
      ok: false,
      reason: 'missing_headers',
    });
  });

  it('recusa chave desconhecida', () => {
    const headers = signRequest({ ...base, keyId: 'outro', secret: secrets.client });
    expect(verifyRequest({ ...base, headers, secrets })).toEqual({ ok: false, reason: 'unknown_key' });
  });

  it('recusa assinatura fora da janela de tempo', () => {
    const now = 1_800_000_000;
    const headers = signRequest({ ...base, keyId: 'client', secret: secrets.client, timestamp: now - 600 });
    expect(verifyRequest({ ...base, headers, secrets, now })).toEqual({ ok: false, reason: 'expired' });
  });

  it('recusa corpo alterado', () => {
    const headers = signRequest({ ...base, keyId: 'client', secret: secrets.client });
    const result = verifyRequest({ ...base, body: '{"categorySlug":"outra"}', headers, secrets });
    expect(result).toEqual({ ok: false, reason: 'bad_signature' });
  });

  it('recusa caminho alterado', () => {
    const headers = signRequest({ ...base, keyId: 'client', secret: secrets.client });
    const result = verifyRequest({ ...base, path: '/v1/admin/reports', headers, secrets });
    expect(result).toEqual({ ok: false, reason: 'bad_signature' });
  });

  it('recusa assinatura feita com o segredo de outra chave', () => {
    const headers = signRequest({ ...base, keyId: 'admin', secret: secrets.client });
    expect(verifyRequest({ ...base, headers, secrets })).toEqual({ ok: false, reason: 'bad_signature' });
  });

  it('recusa assinatura malformada sem lançar erro', () => {
    const headers = { ...signRequest({ ...base, keyId: 'client', secret: secrets.client }), [HEADER_SIGNATURE]: 'xyz' };
    expect(verifyRequest({ ...base, headers, secrets })).toEqual({ ok: false, reason: 'bad_signature' });
  });

  it('exige segredo com pelo menos 32 caracteres', () => {
    expect(() => signRequest({ ...base, keyId: 'client', secret: 'curto' })).toThrow();
  });
});

/**
 * Vetor fixo compartilhado entre o front (rastro-da-aposta) e a API (rastro-da-aposta-api).
 * O mesmo teste existe nos dois repositórios: se a assinatura mudar de um lado só, ele quebra.
 */
describe('vetor de teste compartilhado', () => {
  it('gera a assinatura esperada', () => {
    const headers = signRequest({
      method: 'POST',
      path: '/v1/reports?x=1',
      body: '{"a":1}',
      keyId: 'client',
      secret: 'vetor-de-teste-compartilhado-0123456789',
      timestamp: 1798000000,
      nonce: '00000000-0000-4000-8000-000000000000',
    });
    expect(headers[HEADER_SIGNATURE]).toBe('6f689957c44909204cd6b831313f18bba4e4ddf21f298015e6aec81385adc467');
  });
});
