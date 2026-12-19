import type { PlatformChannelResponse } from '@rastro/contracts';
import { describe, expect, it } from 'vitest';
import { makeCategory } from '../test/factories';
import { channelsForReport, initialChannel } from './select-channels';

function channel(platform: PlatformChannelResponse['platform']): PlatformChannelResponse {
  return {
    platform,
    name: platform,
    steps: [],
    links: [{ label: 'Ajuda', url: 'https://exemplo.test' }],
  };
}

const ALL = [channel('INSTAGRAM'), channel('TIKTOK'), channel('TELEGRAM'), channel('APP_STORE')];
const SOCIAL = makeCategory({
  destinations: [
    { slug: 'rede-social', name: 'Rede social', url: 'https://x.test', isPrimary: false },
  ],
});
const APPS = makeCategory({
  destinations: [{ slug: 'loja-apps', name: 'Loja', url: 'https://x.test', isPrimary: false }],
});

describe('channelsForReport', () => {
  it('oferece as redes sociais, sem as lojas, quando a categoria leva à rede social', () => {
    expect(
      channelsForReport(SOCIAL, { links: [], promoCodes: [] }, ALL).map((c) => c.platform),
    ).toEqual(['INSTAGRAM', 'TIKTOK', 'TELEGRAM']);
  });

  it('oferece só as lojas quando a categoria é de site ou aplicativo', () => {
    expect(
      channelsForReport(APPS, { links: [], promoCodes: [] }, ALL).map((c) => c.platform),
    ).toEqual(['APP_STORE']);
  });

  it('sempre inclui a plataforma do perfil informado', () => {
    const targets = {
      profile: { platform: 'TIKTOK' as const, handle: 'perfil' },
      links: [],
      promoCodes: [],
    };
    expect(channelsForReport(APPS, targets, ALL).map((c) => c.platform)).toEqual([
      'TIKTOK',
      'APP_STORE',
    ]);
  });
});

describe('initialChannel', () => {
  it('já escolhe a plataforma do perfil', () => {
    const targets = {
      profile: { platform: 'TELEGRAM' as const, handle: 'canal' },
      links: [],
      promoCodes: [],
    };
    expect(initialChannel(ALL, targets)?.platform).toBe('TELEGRAM');
  });

  it('deixa a pessoa escolher quando há mais de uma opção e nenhum perfil', () => {
    expect(initialChannel(ALL, { links: [], promoCodes: [] })).toBeNull();
  });
});
