/**
 * Paleta da identidade do Rastro da Aposta.
 * Os nomes são semânticos: dizem o papel da cor, não o tom.
 * Laranja (signal) só sinaliza atenção; nunca é cor de botão.
 * Texto sobre os fundos -tint usa os tons -strong, que garantem 4,5:1.
 */
export const colorRoles = [
  'bg',
  'surface',
  'surface-2',
  'border',
  'ink',
  'muted',
  'primary',
  'primary-hover',
  'on-primary',
  'primary-tint',
  'primary-strong',
  'signal',
  'signal-tint',
  'signal-strong',
  'trail',
  'trail-end',
  'inverse-bg',
  'inverse-border',
  'inverse-ink',
  'inverse-muted',
] as const;

export type ColorRole = (typeof colorRoles)[number];
export type Palette = Record<ColorRole, string>;

export const light: Palette = {
  bg: '#FBFAF7', // papel
  surface: '#FFFFFF',
  'surface-2': '#F3F1EC',
  border: '#E4E1DA',
  ink: '#17213A', // tinta
  muted: '#4B5565',
  primary: '#0E7C74', // verde-água
  'primary-hover': '#0B635D',
  'on-primary': '#FFFFFF',
  'primary-tint': '#E2F3F0',
  'primary-strong': '#0C6F68', // texto sobre primary-tint (5,3:1)
  signal: '#B5520C', // sinal
  'signal-tint': '#FCEEE3',
  'signal-strong': '#A84C0B', // texto sobre signal-tint (5,0:1)
  trail: '#2EC4B6',
  'trail-end': '#F08A3C',
  // Superfície escura fixa (rodapé), igual nos dois temas, no padrão dos sites da Kyoris.
  'inverse-bg': '#0A101D',
  'inverse-border': '#1E2840',
  'inverse-ink': '#EEF1F6',
  'inverse-muted': '#A9B3C6',
};

export const dark: Palette = {
  bg: '#0F1626', // noite
  surface: '#162036',
  'surface-2': '#1D2943',
  border: '#2B3756',
  ink: '#EEF1F6',
  muted: '#A9B3C6',
  primary: '#45D3C4',
  'primary-hover': '#74E0D4',
  'on-primary': '#06302C',
  'primary-tint': '#123A3C',
  'primary-strong': '#45D3C4',
  signal: '#FFA463',
  'signal-tint': '#3A2616',
  'signal-strong': '#FFA463',
  trail: '#45D3C4',
  'trail-end': '#FFA463',
  'inverse-bg': '#0A101D',
  'inverse-border': '#1E2840',
  'inverse-ink': '#EEF1F6',
  'inverse-muted': '#A9B3C6',
};

export const palettes = { light, dark } as const;
export type ThemeName = keyof typeof palettes;

/**
 * Pares de texto sobre fundo que a interface usa de fato.
 * Todos precisam de contraste mínimo de 4,5:1 (WCAG AA) nos dois temas.
 */
export const textPairs: ReadonlyArray<readonly [text: ColorRole, background: ColorRole]> = [
  ['ink', 'bg'],
  ['ink', 'surface'],
  ['ink', 'surface-2'],
  ['muted', 'bg'],
  ['muted', 'surface'],
  ['muted', 'surface-2'],
  ['muted', 'primary-tint'],
  ['ink', 'primary-tint'],
  ['primary', 'bg'],
  ['primary', 'surface'],
  ['primary-strong', 'primary-tint'],
  ['on-primary', 'primary'],
  ['on-primary', 'primary-hover'],
  ['signal', 'surface'],
  ['signal-strong', 'signal-tint'],
  ['signal-strong', 'surface'],
  ['inverse-ink', 'inverse-bg'],
  ['inverse-muted', 'inverse-bg'],
];
