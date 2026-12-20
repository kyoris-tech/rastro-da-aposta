import { describe, expect, it } from 'vitest';
import {
  ADMIN_SECURITY_HEADERS,
  buildContentSecurityPolicy,
  isCrossSiteMutation,
} from './headers.js';

const ORIGIN = 'https://rastrodaaposta.com.br';

describe('buildContentSecurityPolicy', () => {
  it('libera scripts só com o nonce e bloqueia frames', () => {
    const csp = buildContentSecurityPolicy('abc', false);
    expect(csp).toContain("'nonce-abc'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain('unsafe-eval');
  });

  it('permite unsafe-eval apenas em desenvolvimento', () => {
    expect(buildContentSecurityPolicy('abc', true)).toContain("'unsafe-eval'");
  });

  it('só força HTTPS quando a página já chega por HTTPS', () => {
    expect(buildContentSecurityPolicy('abc', false)).toContain('upgrade-insecure-requests');
    expect(buildContentSecurityPolicy('abc', true, { secureTransport: false })).not.toContain(
      'upgrade-insecure-requests',
    );
  });

  it('só libera o Cloudflare Turnstile quando pedido', () => {
    expect(buildContentSecurityPolicy('abc', false)).toContain("frame-src 'none'");
    const csp = buildContentSecurityPolicy('abc', false, { turnstile: true });
    expect(csp).toContain('frame-src https://challenges.cloudflare.com');
    expect(csp).toContain("'strict-dynamic' https://challenges.cloudflare.com");
  });
});

describe('isCrossSiteMutation', () => {
  it('deixa passar leituras de qualquer origem', () => {
    expect(isCrossSiteMutation('GET', new Headers({ origin: 'https://outro.site' }), ORIGIN)).toBe(
      false,
    );
  });

  it('barra POST vindo de outra origem', () => {
    expect(isCrossSiteMutation('POST', new Headers({ origin: 'https://outro.site' }), ORIGIN)).toBe(
      true,
    );
    expect(
      isCrossSiteMutation('POST', new Headers({ 'sec-fetch-site': 'cross-site' }), ORIGIN),
    ).toBe(true);
  });

  it('aceita POST da mesma origem', () => {
    expect(
      isCrossSiteMutation(
        'POST',
        new Headers({ origin: ORIGIN, 'sec-fetch-site': 'same-origin' }),
        ORIGIN,
      ),
    ).toBe(false);
  });
});

describe('ADMIN_SECURITY_HEADERS', () => {
  it('impede indexação e cache do painel', () => {
    expect(ADMIN_SECURITY_HEADERS['X-Robots-Tag']).toBe('noindex, nofollow');
    expect(ADMIN_SECURITY_HEADERS['Cache-Control']).toBe('no-store');
  });
});
