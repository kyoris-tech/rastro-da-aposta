import { describe, expect, it } from 'vitest';
import { listHref, pageWindow, parseListParams, parseStatsPeriod } from './params';

describe('parseListParams', () => {
  it('lê página, tamanho, situação e busca válidos', () => {
    expect(parseListParams({ page: '2', status: 'SPAM', tamanho: '50', q: ' @perfil ' })).toEqual({
      page: 2,
      pageSize: 50,
      status: 'SPAM',
      q: '@perfil',
    });
  });

  it('ignora valores inválidos', () => {
    expect(parseListParams({ page: '-1', status: 'QUALQUER', tamanho: '33', q: 'x' })).toEqual({
      page: 1,
      pageSize: 20,
      status: undefined,
      q: undefined,
    });
  });
});

describe('listHref', () => {
  it('monta o link só com o que muda', () => {
    expect(listHref({ page: 1, pageSize: 20 })).toBe('/denuncias');
    expect(listHref({ page: 3, pageSize: 10, status: 'FINALIZED', q: 'RP-AB23-CD45' })).toBe(
      '/denuncias?q=RP-AB23-CD45&status=FINALIZED&tamanho=10&page=3',
    );
  });
});

describe('pageWindow', () => {
  it('mostra primeira, última e vizinhas, com reticências', () => {
    expect(pageWindow(1, 1)).toEqual([1]);
    expect(pageWindow(5, 10)).toEqual([1, null, 4, 5, 6, null, 10]);
    expect(pageWindow(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('parseStatsPeriod', () => {
  it('aceita só 7, 30 ou 90 dias', () => {
    expect(parseStatsPeriod({ dias: '7' })).toBe(7);
    expect(parseStatsPeriod({ dias: '45' })).toBe(30);
  });
});
