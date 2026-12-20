'use client';

import { useActionState } from 'react';
import { TextField } from '@rastro/ui';
import { FormMessage } from '@/features/auth/components/FormMessage';
import { SubmitButton } from '@/features/auth/components/SubmitButton';
import { createUserAction } from '../actions';
import { USERS_LABELS } from '../labels';
import { INITIAL_USER_ACTION_STATE } from '../types';
import { InviteLink } from './InviteLink';
import { RoleSelect } from './RoleSelect';

export function CreateUserForm() {
  const [state, formAction] = useActionState(createUserAction, INITIAL_USER_ACTION_STATE);

  return (
    <section
      aria-labelledby="novo-usuario"
      className="flex flex-col gap-3 rounded-2xl border border-t-4 border-border border-t-violet bg-surface p-4"
    >
      <h2 id="novo-usuario" className="m-0 text-base font-semibold">
        {USERS_LABELS.createTitle}
      </h2>
      <form action={formAction} className="flex flex-col gap-3" noValidate>
        <TextField
          fieldSize="sm"
          label={USERS_LABELS.username}
          hint={USERS_LABELS.usernameHint}
          name="username"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          mono
          required
        />
        <TextField
          fieldSize="sm"
          label={USERS_LABELS.displayName}
          name="displayName"
          autoComplete="off"
          required
        />
        <RoleSelect label={USERS_LABELS.role} defaultValue="ANALYST" />
        <p className="m-0 text-xs text-muted">{USERS_LABELS.roleHelp}</p>
        <SubmitButton label={USERS_LABELS.create} pendingLabel={USERS_LABELS.creating} />
      </form>
      {state.status === 'error' && state.message ? (
        <FormMessage tone="error">{state.message}</FormMessage>
      ) : null}
      {state.status === 'invited' && state.activationUrl && state.username ? (
        <InviteLink username={state.username} url={state.activationUrl} />
      ) : null}
    </section>
  );
}
