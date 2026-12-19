import { cx } from '../lib/cx.js';

/** Marca do Rastro: três pontos ligados por linha tracejada. */
export function TrailMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={className}>
      <path d="M7 30L20 18L33 10" stroke="var(--rastro-color-trail)" strokeWidth="2.5" fill="none" strokeDasharray="3 3" />
      <circle cx="7" cy="30" r="4.5" fill="var(--rastro-color-ink)" />
      <circle cx="20" cy="18" r="4.5" fill="var(--rastro-color-trail)" />
      <circle cx="33" cy="10" r="4.5" fill="var(--rastro-color-trail-end)" />
    </svg>
  );
}

/** Marca com o nome, em caixa baixa como no manual. */
export function Logo({
  size = 34,
  label = 'rastro da aposta',
  className,
  wordmarkClassName,
}: {
  size?: number;
  label?: string;
  className?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cx('inline-flex items-center gap-2.5 text-ink', className)}>
      <TrailMark size={size} />
      <span className={cx('font-display text-[21px] font-bold tracking-[-0.01em] whitespace-nowrap', wordmarkClassName)}>{label}</span>
    </span>
  );
}
