import { describe, expect, it } from 'vitest';
import { parseInline } from './parse-inline';

describe('parseInline', () => {
  it('separa os trechos marcados com ** como negrito', () => {
    expect(parseInline('Os dados são **privados** e **criptografados**.')).toEqual([
      { text: 'Os dados são ', strong: false },
      { text: 'privados', strong: true },
      { text: ' e ', strong: false },
      { text: 'criptografados', strong: true },
      { text: '.', strong: false },
    ]);
  });

  it('mantém texto sem marcação como um único trecho', () => {
    expect(parseInline('Texto simples')).toEqual([{ text: 'Texto simples', strong: false }]);
  });

  it('não trata asteriscos soltos como negrito', () => {
    expect(parseInline('a ** b')).toEqual([{ text: 'a ** b', strong: false }]);
  });
});
