'use client';

import { memo } from 'react';
import { ChevronDownIcon } from '@rastro/ui';
import { SEND_LABELS } from '../labels';

const CHEVRON_SIZE = 14;
const PREVIEW_ROWS = 9;

export interface TextPreviewProps {
  text: string;
  label: string;
}

function TextPreviewComponent({ text, label }: TextPreviewProps) {
  return (
    <details className="group mt-3">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-primary-strong [&::-webkit-details-marker]:hidden">
        {SEND_LABELS.showText}
        <ChevronDownIcon
          size={CHEVRON_SIZE}
          className="transition-transform duration-300 ease-out-soft group-open:rotate-180"
        />
      </summary>
      <textarea
        readOnly
        aria-label={label}
        value={text}
        rows={PREVIEW_ROWS}
        className="mt-2 w-full animate-fade-in resize-none rounded-lg border border-border bg-surface-2 p-3 font-mono text-[13px] leading-relaxed text-ink"
      />
    </details>
  );
}

export const TextPreview = memo(TextPreviewComponent);
