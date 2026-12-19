'use client';

import { memo } from 'react';
import { Button, CheckIcon } from '@rastro/ui';
import { useCopyToClipboard } from '../hooks/use-copy-to-clipboard';
import { SEND_LABELS } from '../labels';

const ICON_SIZE = 16;

export interface CopyTextButtonProps {
  text: string;
  variant?: 'primary' | 'secondary';
}

function CopyTextButtonComponent({ text, variant = 'primary' }: CopyTextButtonProps) {
  const { status, copy } = useCopyToClipboard();

  return (
    <>
      <Button variant={variant} size="sm" shape="pill" onClick={() => copy(text)}>
        {status === 'copied' ? (
          <span key="copied" className="flex animate-pop-in items-center gap-1.5">
            <CheckIcon size={ICON_SIZE} strokeWidth={2.5} />
            {SEND_LABELS.copied}
          </span>
        ) : (
          SEND_LABELS.copy
        )}
      </Button>
      <span role="status" className="sr-only">
        {status === 'copied' ? SEND_LABELS.copied : status === 'error' ? SEND_LABELS.copyError : ''}
      </span>
    </>
  );
}

export const CopyTextButton = memo(CopyTextButtonComponent);
