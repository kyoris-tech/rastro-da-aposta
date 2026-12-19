import type { ReactNode } from 'react';
import { cx } from '../lib/cx.js';

export type TrailStep = {
  label: string;
  value: ReactNode;
  /** Mostra o valor em fonte mono (links, domínios, códigos). */
  mono?: boolean;
  /** Cor do ponto: início (tinta), meio (verde-água) ou fim (laranja). */
  dot?: 'start' | 'middle' | 'end';
};

const dotColor = { start: 'bg-ink', middle: 'bg-trail', end: 'bg-trail-end' };

/** Linha do tempo do rastro: cada passo do caminho de um link até a casa de apostas. */
export function TrailSteps({ steps, className }: { steps: TrailStep[]; className?: string }) {
  return (
    <ol className={cx('m-0 list-none p-0', className)}>
      {steps.map((step, index) => {
        const last = index === steps.length - 1;
        return (
          <li key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center pt-1.5" aria-hidden="true">
              <span className={cx('size-3.5 flex-none rounded-full', dotColor[step.dot ?? 'middle'])} />
              {last ? null : <span className="my-1 flex-1 border-l-2 border-dashed border-trail" />}
            </div>
            <div className={cx('min-w-0', !last && 'pb-5.5')}>
              <p className="m-0 text-sm text-muted">{step.label}</p>
              <p className={cx('m-0 mt-0.5 [overflow-wrap:anywhere]', step.mono ? 'font-mono text-[15px]' : 'font-semibold')}>
                {step.value}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Trecho de URL destacado dentro de um passo (por exemplo, o parâmetro de afiliado). */
export function TrailHighlight({ children }: { children: ReactNode }) {
  return <mark className="rounded-[4px] bg-signal-tint px-1 py-px text-signal-strong">{children}</mark>;
}
