import { colorRoles, dark, light, type Palette } from './colors.js';
import { fontSizes, fonts, layout, letterSpacings, lineHeights, motion, radii } from './scales.js';

const PREFIX = '--rastro';
const HEADER = '/* Gerado por scripts/build-tokens.ts a partir de src/tokens. Não edite à mão. */\n';

function block(selector: string, lines: string[]): string {
  return `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}\n`;
}

function colorLines(palette: Palette, scheme: 'light' | 'dark'): string[] {
  return [...colorRoles.map((role) => `${PREFIX}-color-${role}: ${palette[role]};`), `color-scheme: ${scheme};`];
}

function group(name: string, values: Record<string, string>): string[] {
  return Object.entries(values).map(([key, value]) => `${PREFIX}-${name}-${key}: ${value};`);
}

/**
 * tokens.css: variáveis --rastro-* independentes de framework.
 * Tema escuro: segue o sistema, a menos que o usuário escolha um tema (data-theme no <html>).
 */
export function renderTokensCss(): string {
  const scales = [
    ...group('font', fonts),
    ...group('text', fontSizes),
    ...group('leading', lineHeights),
    ...group('tracking', letterSpacings),
    ...group('radius', radii),
    ...group('layout', layout),
    ...group('motion', motion),
  ];

  return [
    HEADER,
    block(':root', [...colorLines(light, 'light'), ...scales]),
    `@media (prefers-color-scheme: dark) {\n${block(":root:not([data-theme='light'])", colorLines(dark, 'dark'))
      .split('\n')
      .map((line) => (line ? `  ${line}` : line))
      .join('\n')}}\n`,
    block(":root[data-theme='dark']", colorLines(dark, 'dark')),
    `@media (prefers-reduced-motion: reduce) {\n  :root {\n    ${PREFIX}-motion-duration-fast: 0ms;\n    ${PREFIX}-motion-duration-base: 0ms;\n  }\n}\n`,
  ].join('\n');
}

/** theme.css: liga os tokens às utilidades do Tailwind v4 (bg-surface, text-muted, font-display…). */
export function renderThemeCss(): string {
  const map = (twName: string, keys: readonly string[] | string[], rastroName: string) =>
    keys.map((key) => `--${twName}-${key}: var(${PREFIX}-${rastroName}-${key});`);

  return [
    HEADER,
    '/* As classes usadas nos componentes do pacote entram no build de quem importa este arquivo. */',
    '@source "../";\n',
    block('@theme inline', [
      ...map('color', colorRoles, 'color'),
      ...map('font', Object.keys(fonts), 'font'),
      ...map('radius', Object.keys(radii), 'radius'),
      ...map('tracking', Object.keys(letterSpacings), 'tracking'),
      ...map('leading', Object.keys(lineHeights), 'leading'),
      ...Object.keys(fontSizes).map((key) => `--text-${key}: var(${PREFIX}-text-${key});`),
      `--container-page: var(${PREFIX}-layout-container-max);`,
      `--spacing-target: var(${PREFIX}-layout-target-min);`,
      `--spacing-target-lg: var(${PREFIX}-layout-target-lg);`,
      `--ease-out: var(${PREFIX}-motion-ease-out);`,
    ]),
  ].join('\n');
}
