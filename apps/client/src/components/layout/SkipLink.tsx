import { memo } from 'react';
import { MAIN_CONTENT_ID } from '@/config/site';
import { LAYOUT_LABELS } from './labels';

function SkipLinkComponent() {
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className="sr-only rounded-md bg-primary px-4 py-3 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      {LAYOUT_LABELS.skipToContent}
    </a>
  );
}

export const SkipLink = memo(SkipLinkComponent);
