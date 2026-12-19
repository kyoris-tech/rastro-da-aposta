'use client';

import { Button, cn, TextField } from '@rastro/ui';
import { useTrackForm } from '../hooks/use-track-form';
import { TRACK_FORM_LABELS } from '../labels';

const FIELD_WRAPPER = 'flex-[1_1_180px]';

export interface TrackFormProps {
  className?: string;
  onSuccess?: () => void;
}

export function TrackForm({ className, onSuccess }: TrackFormProps) {
  const { state, onSubmit, fieldError } = useTrackForm(onSuccess);
  const sending = state.kind === 'sending';

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn('flex flex-wrap items-start gap-3.5', className)}
    >
      <TextField
        name="protocol"
        label={TRACK_FORM_LABELS.protocol}
        placeholder={TRACK_FORM_LABELS.protocolPlaceholder}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        mono
        required
        error={fieldError('protocol')}
        wrapperClassName={FIELD_WRAPPER}
      />
      <TextField
        name="accessCode"
        type="password"
        label={TRACK_FORM_LABELS.accessCode}
        autoComplete="off"
        required
        error={fieldError('accessCode')}
        wrapperClassName={FIELD_WRAPPER}
      />
      <Button
        type="submit"
        size="lg"
        shape="pill"
        disabled={sending}
        className="mt-[29px] max-sm:mt-0 max-sm:w-full"
      >
        {sending ? TRACK_FORM_LABELS.sending : TRACK_FORM_LABELS.submit}
      </Button>
      <p
        role="status"
        aria-live="polite"
        className="m-0 w-full text-sm font-medium text-signal-strong empty:hidden"
      >
        {state.kind === 'error' ? state.message : ''}
      </p>
    </form>
  );
}
