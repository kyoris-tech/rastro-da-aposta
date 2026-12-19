import { clsx, type ClassValue } from 'clsx';

/** Junta classes condicionais. */
export function cx(...values: ClassValue[]): string {
  return clsx(values);
}
