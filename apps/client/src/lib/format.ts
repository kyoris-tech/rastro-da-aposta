const STEP_NUMBER_DIGITS = 2;

const LONG_DATE_FORMAT = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatStepNumber(index: number): string {
  return String(index + 1).padStart(STEP_NUMBER_DIGITS, '0');
}

export function formatLongDate(isoDate: string): string {
  return LONG_DATE_FORMAT.format(new Date(isoDate));
}
