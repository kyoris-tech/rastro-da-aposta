import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx.js';

/** Largura máxima e margens laterais da página. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('mx-auto w-full max-w-page px-6', className)} {...props} />;
}

export type SectionTone = 'plain' | 'surface';

export type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: SectionTone;
  /** Classes do Container interno. */
  innerClassName?: string;
};

/** Faixa de conteúdo. O tom surface ganha fundo branco e bordas, como no canvas. */
export function Section({ tone = 'plain', className, innerClassName, children, ...props }: SectionProps) {
  return (
    <section
      className={cx(tone === 'surface' && 'border-y border-border bg-surface', className)}
      {...props}
    >
      <Container className={cx('py-20 md:py-28', innerClassName)}>{children}</Container>
    </section>
  );
}

export type SectionHeaderProps = {
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
};

/** Título de seção (h2) com texto de apoio. */
export function SectionHeader({ title, lead, id, className }: SectionHeaderProps) {
  return (
    <header className={cx('mb-12 md:mb-14', className)}>
      <h2 id={id} className="m-0 font-display text-[28px] leading-snug font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {lead ? <p className="mt-3 mb-0 max-w-[600px] text-base text-muted md:text-md">{lead}</p> : null}
    </header>
  );
}
