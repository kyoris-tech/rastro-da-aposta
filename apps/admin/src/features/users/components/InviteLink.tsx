'use client';

import { memo, useState } from 'react';
import { Button, CheckIcon, CopyIcon } from '@rastro/ui';
import { USERS_LABELS } from '../labels';

export interface InviteLinkProps {
  username: string;
  url: string;
}

const ICON_SIZE = 16;

function InviteLinkComponent({ username, url }: InviteLinkProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      role="status"
      className="flex animate-fade-up flex-col gap-2 rounded-xl border border-primary/30 bg-primary-tint p-3.5"
    >
      <p className="m-0 text-sm font-semibold text-primary-strong">
        {USERS_LABELS.inviteTitle(username)}
      </p>
      <code className="block rounded-md bg-surface px-3 py-2 font-mono text-xs break-all select-all">
        {url}
      </code>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={copy}>
          {copied ? <CheckIcon size={ICON_SIZE} /> : <CopyIcon size={ICON_SIZE} />}
          {copied ? USERS_LABELS.copied : USERS_LABELS.copy}
        </Button>
        <p className="m-0 flex-1 text-xs text-muted">{USERS_LABELS.inviteHelp}</p>
      </div>
    </div>
  );
}

export const InviteLink = memo(InviteLinkComponent);
