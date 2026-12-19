import { describe, expect, it } from 'vitest';
import { formatLongDate, formatStepNumber } from './format';

describe('formatStepNumber', () => {
  it('numera a partir de 01 com dois dígitos', () => {
    expect(formatStepNumber(0)).toBe('01');
    expect(formatStepNumber(9)).toBe('10');
  });
});

describe('formatLongDate', () => {
  it('escreve a data por extenso em português sem mudar o dia pelo fuso', () => {
    expect(formatLongDate('2026-12-19')).toBe('19 de dezembro de 2026');
  });
});
