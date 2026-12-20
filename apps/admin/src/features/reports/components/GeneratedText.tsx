'use client';

import { useId, useState } from 'react';
import { Button, cn } from '@rastro/ui';
import { REPORT_DETAIL_LABELS } from '../labels';

export interface GeneratedTextOption {
  key: string;
  label: string;
  text: string;
}

type CopyState = 'idle' | 'copied' | 'error';

export function GeneratedText({ options }: { options: GeneratedTextOption[] }) {
  const [selected, setSelected] = useState(options[0]?.key);
  const [copy, setCopy] = useState<CopyState>('idle');
  const baseId = useId();
  const current = options.find((option) => option.key === selected) ?? options[0];
  if (!current) {
    return null;
  }

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopy('copied');
    } catch {
      setCopy('error');
    }
  }

  return (
    <section aria-labelledby={`${baseId}-title`} className="flex min-h-0 flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id={`${baseId}-title`}
          className="m-0 text-sm font-semibold tracking-wide text-muted uppercase"
        >
          {REPORT_DETAIL_LABELS.generatedText}
        </h2>
        <Button
          size="xs"
          shape="pill"
          variant="secondary"
          onClick={() => void copyText(current.text)}
        >
          {copy === 'copied' ? REPORT_DETAIL_LABELS.copied : REPORT_DETAIL_LABELS.copy}
        </Button>
      </div>
      {options.length > 1 ? (
        <div role="group" aria-label={REPORT_DETAIL_LABELS.audience} className="flex gap-1">
          {options.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={option.key === current.key}
              onClick={() => {
                setSelected(option.key);
                setCopy('idle');
              }}
              className={cn(
                'rounded-full border px-3 py-0.5 text-xs font-semibold transition-colors',
                option.key === current.key
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border bg-surface text-ink hover:border-primary',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
      <textarea
        readOnly
        aria-label={`${REPORT_DETAIL_LABELS.generatedText}: ${current.label}`}
        value={current.text}
        rows={10}
        className="scroll-area min-h-32 w-full flex-1 resize-none rounded-xl border border-border bg-surface-2 p-3 font-mono text-xs leading-relaxed text-ink"
      />
      <p role="status" className="m-0 text-xs text-signal-strong empty:hidden">
        {copy === 'error' ? REPORT_DETAIL_LABELS.copyError : ''}
      </p>
    </section>
  );
}
