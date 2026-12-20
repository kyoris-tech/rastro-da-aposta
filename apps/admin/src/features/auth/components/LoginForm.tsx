'use client';

import { useActionState } from 'react';
import { TextField } from '@rastro/ui';
import { loginAction } from '../actions';
import { LOGIN_LABELS } from '../labels';
import { INITIAL_LOGIN_STATE } from '../types';
import { FormMessage } from './FormMessage';
import { RequiredPasswordForm } from './RequiredPasswordForm';
import { SubmitButton } from './SubmitButton';

export interface LoginFormProps {
  notice: string | null;
}

export function LoginForm({ notice }: LoginFormProps) {
  const [state, formAction] = useActionState(loginAction, INITIAL_LOGIN_STATE);

  if (state.ticket) {
    return <RequiredPasswordForm ticket={state.ticket} />;
  }

  return (
    <form action={formAction} className="flex flex-col gap-3" noValidate>
      {state.status === 'error' && state.message ? (
        <FormMessage tone="error">{state.message}</FormMessage>
      ) : notice ? (
        <FormMessage tone="info">{notice}</FormMessage>
      ) : null}
      <TextField
        fieldSize="sm"
        label={LOGIN_LABELS.username}
        name="username"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        required
        autoFocus
      />
      <TextField
        fieldSize="sm"
        label={LOGIN_LABELS.password}
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <TextField
        fieldSize="sm"
        label={LOGIN_LABELS.code}
        hint={LOGIN_LABELS.codeHint}
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9 ]{6,7}"
        maxLength={7}
        mono
        required
      />
      <SubmitButton
        label={LOGIN_LABELS.submit}
        pendingLabel={LOGIN_LABELS.submitting}
        className="mt-1 w-full"
      />
      <p className="m-0 text-center text-xs text-muted">{LOGIN_LABELS.help}</p>
    </form>
  );
}
