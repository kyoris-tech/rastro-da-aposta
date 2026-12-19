import { describe, expect, it } from 'vitest';
import { TARGETS_ERRORS } from '../labels';
import type { TargetsFormValues } from '../types';
import { validateTargets } from './validate-targets';

function makeValues(overrides: Partial<TargetsFormValues> = {}): TargetsFormValues {
  return {
    platform: null,
    handle: '',
    profileUrl: '',
    links: [''],
    promoCodes: [''],
    ...overrides,
  };
}

describe('validateTargets', () => {
  it('exige pelo menos perfil, link ou código', () => {
    expect(validateTargets(makeValues())).toEqual({
      ok: false,
      errors: { general: TARGETS_ERRORS.required },
    });
  });

  it('aceita só o código promocional', () => {
    const result = validateTargets(makeValues({ promoCodes: [' EXEMPLO50 '] }));
    expect(result).toEqual({ ok: true, data: { links: [], promoCodes: ['EXEMPLO50'] } });
  });

  it('pede a plataforma quando o perfil é informado', () => {
    const result = validateTargets(makeValues({ handle: '@perfil.exemplo' }));
    expect(result).toEqual({ ok: false, errors: { platform: TARGETS_ERRORS.platform } });
  });

  it('remove o @ e normaliza os links do perfil', () => {
    const result = validateTargets(
      makeValues({
        platform: 'INSTAGRAM',
        handle: '@perfil.exemplo',
        profileUrl: 'https://Instagram.com/perfil.exemplo#x',
      }),
    );
    expect(result.ok && result.data.profile).toEqual({
      platform: 'INSTAGRAM',
      handle: 'perfil.exemplo',
      url: 'https://instagram.com/perfil.exemplo',
    });
  });

  it('aponta o erro no link certo, mantendo a posição do campo', () => {
    const result = validateTargets(
      makeValues({ links: ['https://casa-exemplo.bet', '', 'javascript:alert(1)'] }),
    );
    expect(result).toEqual({ ok: false, errors: { 'links.2': TARGETS_ERRORS.url } });
  });

  it('ignora campos de lista vazios', () => {
    const result = validateTargets(
      makeValues({ links: ['', 'https://casa-exemplo.bet/?ref=abc'] }),
    );
    expect(result.ok && result.data.links).toEqual(['https://casa-exemplo.bet/?ref=abc']);
  });
});
