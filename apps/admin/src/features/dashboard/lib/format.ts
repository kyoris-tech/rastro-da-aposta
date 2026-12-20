const DAY_MONTH = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'UTC',
});
const TIME = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Sao_Paulo',
});
const NUMBER = new Intl.NumberFormat('pt-BR');

export const formatDay = (isoDate: string) => DAY_MONTH.format(new Date(`${isoDate}T12:00:00Z`));
export const formatTime = (iso: string) => TIME.format(new Date(iso));
export const formatNumber = (value: number) => NUMBER.format(value);

export function percent(part: number, whole: number): number {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

export type Delta = { kind: 'up' | 'down'; pct: number } | { kind: 'flat' } | { kind: 'new' };

export function delta(current: number, previous: number): Delta {
  if (previous === 0) {
    return current === 0 ? { kind: 'flat' } : { kind: 'new' };
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct === 0) {
    return { kind: 'flat' };
  }
  return { kind: pct > 0 ? 'up' : 'down', pct: Math.abs(pct) };
}

/** Teto "redondo" para o eixo y. */
export function niceMax(value: number): number {
  if (value <= 4) {
    return Math.max(1, value);
  }
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((factor) => factor * magnitude >= value) ?? 10;
  return step * magnitude;
}
