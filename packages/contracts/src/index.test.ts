import { describe, expect, it } from 'vitest';
import { PublicUrl, ReportTargetsInput, TargetsInput, TrackingSessionInput } from './index.js';

describe('TargetsInput', () => {
  it('exige ao menos perfil, link ou código', () => {
    const result = TargetsInput.safeParse({ format: 'STORY' });
    expect(result.success).toBe(false);
  });

  it('aceita só o código promocional', () => {
    const result = TargetsInput.safeParse({ format: 'STORY', promoCodes: ['EXEMPLO50'] });
    expect(result.success).toBe(true);
  });

  it('remove o @ do handle', () => {
    const result = TargetsInput.parse({
      format: 'POST',
      profile: { platform: 'INSTAGRAM', handle: '@perfil.exemplo' },
    });
    expect(result.profile?.handle).toBe('perfil.exemplo');
  });
});

describe('PublicUrl', () => {
  it.each([
    'javascript:alert(1)',
    'file:///etc/passwd',
    'ftp://exemplo.com',
    'https://user:pass@exemplo.com',
  ])('recusa %s', (value) => {
    expect(PublicUrl.safeParse(value).success).toBe(false);
  });

  it('aceita https', () => {
    expect(PublicUrl.safeParse('https://promo-exemplo.net/?ref=abc123').success).toBe(true);
  });

  it('normaliza o domínio e remove a âncora sem perder os parâmetros', () => {
    expect(PublicUrl.parse('  HTTPS://Promo-Exemplo.NET/b0nus?ref=abc123#topo ')).toBe(
      'https://promo-exemplo.net/b0nus?ref=abc123',
    );
  });
});

describe('TrackingSessionInput', () => {
  it('normaliza o protocolo para maiúsculas', () => {
    const result = TrackingSessionInput.parse({
      protocol: 'rp-7k2m-9qxd',
      accessCode: 'codigo-seguro',
    });
    expect(result.protocol).toBe('RP-7K2M-9QXD');
  });
});

describe('ReportTargetsInput', () => {
  it('exige ao menos perfil, link ou código', () => {
    const result = ReportTargetsInput.safeParse({});
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(
      'Informe pelo menos o perfil, um link ou um código promocional.',
    );
  });

  it('aceita só um link', () => {
    expect(ReportTargetsInput.parse({ links: ['https://casa-exemplo.bet'] }).links).toEqual([
      'https://casa-exemplo.bet/',
    ]);
  });
});
