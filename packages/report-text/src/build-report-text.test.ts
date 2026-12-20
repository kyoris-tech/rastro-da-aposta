import { describe, expect, it } from 'vitest';
const makeRule = () => ({
  title: 'Medida Provisória nº 1.394/2026',
  summary: 'Proíbe a publicidade de apostas de quota fixa no Brasil.',
});
import { buildReportText, mailtoWithReport } from './build-report-text.js';

const TARGETS = {
  profile: {
    platform: 'INSTAGRAM' as const,
    handle: 'perfil.exemplo',
    url: 'https://instagram.com/perfil.exemplo',
  },
  links: ['https://casa-exemplo.bet/?ref=abc123'],
  promoCodes: ['EXEMPLO50'],
};

describe('buildReportText', () => {
  it('monta o texto para a plataforma com perfil, link, código e regra vigente', () => {
    const text = buildReportText({
      audience: 'platform',
      categoryName: 'Divulgação por perfil',
      targets: TARGETS,
      rule: makeRule(),
      platformName: 'Instagram',
    });
    expect(text).toContain('Olá, equipe do Instagram.');
    expect(text).toContain(
      'Perfil: @perfil.exemplo (Instagram) — https://instagram.com/perfil.exemplo',
    );
    expect(text).toContain('Links divulgados: https://casa-exemplo.bet/?ref=abc123');
    expect(text).toContain('Códigos promocionais: EXEMPLO50');
    expect(text).toContain('Regra vigente: Medida Provisória nº 1.394/2026.');
    expect(text).toContain('analisado e removido');
  });

  it('monta o texto para o órgão público com assunto e pedido de apuração', () => {
    const text = buildReportText({
      audience: 'government',
      categoryName: 'Site ou aplicativo',
      targets: { links: ['https://x.bet/'], promoCodes: [] },
      rule: null,
    });
    expect(text.startsWith('Assunto: publicidade de apostas — Site ou aplicativo')).toBe(true);
    expect(text).toContain('Solicito a apuração dos fatos');
    expect(text).not.toContain('Regra vigente');
    expect(text).not.toContain('Perfil:');
  });
});

describe('mailtoWithReport', () => {
  it('preenche assunto e corpo em links de e-mail', () => {
    const url = mailtoWithReport('mailto:abuse@telegram.org', 'Linha 1\nLinha 2');
    expect(url).toBe(
      'mailto:abuse@telegram.org?subject=Den%C3%BAncia%20de%20publicidade%20de%20apostas&body=Linha%201%0ALinha%202',
    );
  });

  it('não mexe em links da web', () => {
    expect(mailtoWithReport('https://help.instagram.com/', 'texto')).toBe(
      'https://help.instagram.com/',
    );
  });

  it('inclui a hora quando a pessoa informou', () => {
    const text = buildReportText({
      audience: 'government',
      categoryName: 'Divulgação por perfil',
      targets: { links: [], promoCodes: ['TESTE10'] },
      rule: null,
      extras: { format: 'LIVE', observedAt: '2026-12-18', observedTime: '21:30' },
    });
    expect(text).toContain('Visto em: 18/12/2026 às 21:30');
    expect(
      buildReportText({
        audience: 'government',
        categoryName: 'X',
        targets: { links: [], promoCodes: ['TESTE10'] },
        rule: null,
        extras: { observedAt: '2026-12-18' },
      }),
    ).toContain('Visto em: 18/12/2026\n');
  });
});
