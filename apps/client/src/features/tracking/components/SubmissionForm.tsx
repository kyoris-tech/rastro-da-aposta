'use client';

import { type FormEvent, memo, useId, useState } from 'react';
import {
  SubmissionStatus,
  type TrackingReportResponse,
  type TrackingSubmission,
} from '@rastro/contracts';
import { Button, cn, TextField } from '@rastro/ui';
import { saveSubmission } from '../api';
import { SUBMISSION_LABELS, SUBMISSION_STATUS_LABELS } from '../labels';

type SaveState = 'idle' | 'saving' | 'saved' | 'expired' | 'error';

export interface SubmissionFormProps {
  slug: string;
  destinationName: string;
  submission: TrackingSubmission | null;
  onSaved?: (report: TrackingReportResponse) => void;
}

const STATUS_MESSAGES: Record<SaveState, string> = {
  idle: '',
  saving: '',
  saved: SUBMISSION_LABELS.saved,
  expired: SUBMISSION_LABELS.expired,
  error: SUBMISSION_LABELS.error,
};

function SubmissionFormComponent({
  slug,
  destinationName,
  submission,
  onSaved,
}: SubmissionFormProps) {
  const statusId = useId();
  const [protocol, setProtocol] = useState(submission?.protocol ?? '');
  const [status, setStatus] = useState<SubmissionStatus>(
    submission?.status && submission.status !== 'NOT_FILED' ? submission.status : 'FILED',
  );
  const [state, setState] = useState<SaveState>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('saving');
    const result = await saveSubmission(slug, {
      status,
      ...(protocol.trim() ? { protocol: protocol.trim() } : {}),
    });
    if (result.kind === 'ok') {
      setState('saved');
      onSaved?.(result.report);
      return;
    }
    setState(result.kind === 'no-session' ? 'expired' : 'error');
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={destinationName}
      className="grid gap-2 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] sm:items-end"
    >
      <TextField
        fieldSize="sm"
        mono
        label={SUBMISSION_LABELS.protocol(destinationName)}
        placeholder={SUBMISSION_LABELS.protocolPlaceholder}
        value={protocol}
        maxLength={64}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => {
          setProtocol(event.target.value);
          setState('idle');
        }}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor={`${statusId}-select`} className="text-sm font-medium">
          {SUBMISSION_LABELS.status(destinationName)}
        </label>
        <select
          id={`${statusId}-select`}
          value={status}
          onChange={(event) => {
            setStatus(SubmissionStatus.parse(event.target.value));
            setState('idle');
          }}
          className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-ink hover:border-muted/60"
        >
          {SubmissionStatus.options.map((option) => (
            <option key={option} value={option}>
              {SUBMISSION_STATUS_LABELS[option]}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" size="sm" disabled={state === 'saving'} aria-describedby={statusId}>
        {state === 'saving' ? SUBMISSION_LABELS.saving : SUBMISSION_LABELS.save}
      </Button>
      <p
        id={statusId}
        role="status"
        className={cn(
          'm-0 text-xs font-medium empty:hidden sm:col-span-3',
          state === 'saved' ? 'text-primary-strong' : 'text-signal-strong',
        )}
      >
        {STATUS_MESSAGES[state]}
      </p>
    </form>
  );
}

export const SubmissionForm = memo(SubmissionFormComponent);
