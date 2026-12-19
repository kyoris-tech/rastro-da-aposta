'use client';

import { memo } from 'react';
import type { PlatformChannelLink } from '@rastro/contracts';
import { cn } from '@rastro/ui';
import { useCopyToClipboard } from '../hooks/use-copy-to-clipboard';
import { SEND_LABELS } from '../labels';
import { mailtoWithReport } from '../lib/build-report-text';

export interface CopyAndOpenLinkProps {
  link: PlatformChannelLink;
  text: string;
  emphasis?: boolean;
}

function CopyAndOpenLinkComponent({ link, text, emphasis = false }: CopyAndOpenLinkProps) {
  const { status, copy } = useCopyToClipboard();
  const isMail = link.url.startsWith('mailto:');

  return (
    <>
      <a
        href={mailtoWithReport(link.url, text)}
        target={isMail ? undefined : '_blank'}
        rel="noopener noreferrer"
        onClick={isMail ? undefined : () => void copy(text)}
        className={cn(
          'inline-flex min-h-target items-center rounded-full px-3 text-sm font-semibold no-underline transition-colors duration-200',
          emphasis ? 'bg-signal text-on-primary hover:bg-signal-strong' : 'hover:bg-surface-2',
        )}
      >
        {link.label}
        {isMail ? null : <span className="sr-only"> {SEND_LABELS.copyOnOpen}</span>}
      </a>
      {isMail ? null : (
        <span role="status" className="sr-only">
          {status === 'copied' ? SEND_LABELS.copied : ''}
        </span>
      )}
    </>
  );
}

export const CopyAndOpenLink = memo(CopyAndOpenLinkComponent);
