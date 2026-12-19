import { describe, expect, it } from 'vitest';
import { PublicUrl, TargetsInput, TrackingSessionInput } from './index.js';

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
  it.each(['javascript:alert(1)', 'file:///etc/passwd', 'ftp://exemplo.com', 'https://user:pass@exemplo.com'])(
    'recusa %s',
    (value) => {
      expect(PublicUrl.safeParse(value).success).toBe(false);
    },
  );

  it('aceita https', () => {
    expect(PublicUrl.safeParse('https://promo-exemplo.net/?ref=abc123').success).toBe(true);
  });
});

describe('TrackingSessionInput', () => {
  it('normaliza o protocolo para maiúsculas', () => {
    const result = TrackingSessionInput.parse({ protocol: 'rp-7k2m-9qxd', accessCode: 'codigo-seguro' });
    expect(result.protocol).toBe('RP-7K2M-9QXD');
  });
});
