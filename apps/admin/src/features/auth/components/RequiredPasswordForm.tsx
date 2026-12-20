'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { TextField } from '@rastro/ui';
import { requiredPasswordAction } from '../actions';
import { LOGIN_LABELS } from '../labels';
import { FormMessage } from './FormMessage';
import { SubmitButton } from './SubmitButton';
import { LOGIN_PATH } from '../constants';

export interface RequiredPasswordFormProps {
  ticket: string;
}

export function RequiredPasswordForm({ ticket }: RequiredPasswordFormProps) {
  const [state, formAction] = useActionState(requiredPasswordAction, { status: 'idle', ticket });

  if (!state.ticket) {
    return (
      <div className="flex flex-col gap-3">
        <FormMessage tone="error">{state.message ?? LOGIN_LABELS.ticketExpired}</FormMessage>
        <Link href={LOGIN_PATH} className="text-sm font-semibold">
          {LOGIN_LABELS.submit}
        </Link>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="flex flex-col gap-3"
      noValidate
      aria-labelledby="troca-senha"
    >
      <div>
        <h2 id="troca-senha" className="m-0 text-lg font-semibold">
          {LOGIN_LABELS.changeTitle}
        </h2>
        <p className="m-0 mt-0.5 text-sm text-muted">{LOGIN_LABELS.changeLead}</p>
      </div>
      {state.status === 'error' && state.message ? (
        <FormMessage tone="error">{state.message}</FormMessage>
      ) : null}
      <TextField
        fieldSize="sm"
        label={LOGIN_LABELS.newPassword}
        hint={LOGIN_LABELS.newPasswordHint}
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={12}
        required
        autoFocus
      />
      <TextField
        fieldSize="sm"
        label={LOGIN_LABELS.confirm}
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
      />
      <SubmitButton
        label={LOGIN_LABELS.saveAndEnter}
        pendingLabel={LOGIN_LABELS.saving}
        className="mt-1 w-full"
      />
    </form>
  );
}
