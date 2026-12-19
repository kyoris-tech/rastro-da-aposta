import { describe, expect, it } from 'vitest';
import { listHref, parseListParams } from './params';

describe('parseListParams', () => {
  it('lê página e situação válidas', () => {
    expect(parseListParams({ page: '2', status: 'SPAM' })).toEqual({ page: 2, status: 'SPAM' });
  });

  it('ignora valores inválidos', () => {
    expect(parseListParams({ page: '-1', status: 'QUALQUER' })).toEqual({
      page: 1,
      status: undefined,
    });
  });
});

describe('listHref', () => {
  it('monta o link só com o que muda', () => {
    expect(listHref({ page: 1 })).toBe('/denuncias');
    expect(listHref({ page: 3, status: 'FINALIZED' })).toBe('/denuncias?page=3&status=FINALIZED');
  });
});
