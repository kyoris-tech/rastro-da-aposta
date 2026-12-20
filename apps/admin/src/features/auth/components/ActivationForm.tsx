'use client';

import { useActionState } from 'react';
import { TextField } from '@rastro/ui';
import { activateAction } from '../actions';
import { ACTIVATION_LABELS } from '../labels';
import { INITIAL_FORM_STATE } from '../types';
import { FormMessage } from './FormMessage';
import { SubmitButton } from './SubmitButton';

export interface ActivationFormProps {
  token: string;
  username: string;
}

export function ActivationForm({ token, username }: ActivationFormProps) {
  const [state, formAction] = useActionState(activateAction, INITIAL_FORM_STATE);

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="username" value={username} autoComplete="username" />
      {state.status === 'error' && state.message ? (
        <FormMessage tone="error">{state.message}</FormMessage>
      ) : null}
      <TextField
        fieldSize="sm"
        label={ACTIVATION_LABELS.password}
        hint={ACTIVATION_LABELS.passwordHint}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={12}
        required
      />
      <TextField
        fieldSize="sm"
        label={ACTIVATION_LABELS.confirm}
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
      />
      <TextField
        fieldSize="sm"
        label={ACTIVATION_LABELS.code}
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={7}
        mono
        required
      />
      <SubmitButton
        label={ACTIVATION_LABELS.submit}
        pendingLabel={ACTIVATION_LABELS.submitting}
        className="mt-1 w-full"
      />
    </form>
  );
}
