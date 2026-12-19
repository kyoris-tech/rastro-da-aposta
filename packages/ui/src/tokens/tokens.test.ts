import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { palettes, textPairs } from './colors.js';
import { contrastRatio } from './contrast.js';
import { renderThemeCss, renderTokensCss } from './css.js';

const read = (file: string) => readFileSync(join(process.cwd(), 'src', 'styles', file), 'utf8');

describe('tokens', () => {
  it('CSS gerado está em dia com src/tokens (rode pnpm --filter @rastro/ui tokens)', () => {
    expect(read('tokens.css')).toBe(renderTokensCss());
    expect(read('theme.css')).toBe(renderThemeCss());
  });

  for (const [theme, palette] of Object.entries(palettes)) {
    for (const [text, background] of textPairs) {
      it(`contraste ${text} sobre ${background} no tema ${theme} é de pelo menos 4,5:1`, () => {
        expect(contrastRatio(palette[text], palette[background])).toBeGreaterThanOrEqual(4.5);
      });
    }
  }

  it('calcula contraste conhecido (preto sobre branco = 21:1)', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });
});
