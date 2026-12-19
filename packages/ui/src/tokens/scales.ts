export const fonts = {
  display: "'Schibsted Grotesk', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
} as const;

export const fontSizes = {
  xs: '13px',
  sm: '14px',
  base: '17px',
  md: '18px',
  lg: '20px',
  xl: '24px',
  '2xl': '30px',
  '3xl': '34px',
  '4xl': '40px',
  '5xl': '60px',
} as const;

export const lineHeights = {
  tight: '1.04',
  snug: '1.2',
  normal: '1.6',
} as const;

export const letterSpacings = {
  tighter: '-0.025em',
  tight: '-0.02em',
  wide: '0.04em',
} as const;

export const radii = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  pill: '999px',
} as const;

export const layout = {
  'container-max': '1200px',
  'container-pad': '24px',
  'section-y': '80px',
  'target-min': '44px',
  'target-lg': '52px',
} as const;

export const motion = {
  'duration-fast': '120ms',
  'duration-base': '200ms',
  'ease-out': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const;

export const shadows = {
  pill: '0 12px 32px -12px rgb(15 22 38 / 0.18)',
  card: '0 30px 70px -30px rgb(15 22 38 / 0.28)',
  float: '0 12px 28px -14px rgb(15 22 38 / 0.35)',
  panel: '0 18px 40px -16px rgb(15 22 38 / 0.3)',
} as const;
