'use client';

import { useState } from 'react';
import type { ReportRegistrationResult } from '@rastro/contracts';
import { Button } from '@rastro/ui';
import { Dialog } from '@/components/dialog/Dialog';
import { PROTOCOL_DIALOG_LABELS } from '../labels';

export interface ProtocolDialogProps {
  open: boolean;
  registration: ReportRegistrationResult;
  onClose: () => void;
}

type CopyState = 'idle' | 'copied' | 'error';

function Credential({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-xl bg-surface-2 px-4 py-2.5">
      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="m-0 font-mono text-lg font-semibold tracking-wider select-all">{value}</dd>
    </div>
  );
}

export function ProtocolDialog({ open, registration, onClose }: ProtocolDialogProps) {
  const [copy, setCopy] = useState<CopyState>('idle');
  const { protocol, accessCode } = registration;

  async function copyCredentials() {
    try {
      await navigator.clipboard.writeText(PROTOCOL_DIALOG_LABELS.clipboard(protocol, accessCode));
      setCopy('copied');
    } catch {
      setCopy('error');
    }
  }

  return (
    <Dialog
      open={open}
      title={PROTOCOL_DIALOG_LABELS.title}
      lead={PROTOCOL_DIALOG_LABELS.lead}
      onClose={onClose}
    >
      <dl className="m-0 grid gap-2 sm:grid-cols-2">
        <Credential label={PROTOCOL_DIALOG_LABELS.protocol} value={protocol} />
        {accessCode ? (
          <Credential label={PROTOCOL_DIALOG_LABELS.accessCode} value={accessCode} />
        ) : null}
      </dl>
      {accessCode ? (
        <p className="m-0 mt-2 text-xs font-medium text-signal-strong">
          {PROTOCOL_DIALOG_LABELS.accessCodeOnce}
        </p>
      ) : null}
      <h3 className="m-0 mt-4 font-body text-sm font-semibold">
        {PROTOCOL_DIALOG_LABELS.nextTitle}
      </h3>
      <ul className="m-0 mt-1.5 flex list-disc flex-col gap-1 pl-5 text-sm text-muted">
        {PROTOCOL_DIALOG_LABELS.next.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button variant="secondary" shape="pill" onClick={() => void copyCredentials()}>
          {copy === 'copied' ? PROTOCOL_DIALOG_LABELS.copied : PROTOCOL_DIALOG_LABELS.copyAll}
        </Button>
        <Button shape="pill" onClick={onClose} autoFocus>
          {PROTOCOL_DIALOG_LABELS.close}
        </Button>
        <p role="status" className="m-0 w-full text-xs font-medium text-signal-strong empty:hidden">
          {copy === 'error' ? PROTOCOL_DIALOG_LABELS.copyError : ''}
        </p>
      </div>
    </Dialog>
  );
}
