'use client';

import { useActionState } from 'react';
import type { AdminProfile } from '@rastro/contracts';
import { TextField } from '@rastro/ui';
import { FormMessage } from '@/features/auth/components/FormMessage';
import { SubmitButton } from '@/features/auth/components/SubmitButton';
import { ROLE_LABELS } from '@/features/auth/labels';
import { INITIAL_FORM_STATE } from '@/features/auth/types';
import { updateProfileAction } from '../actions';
import { ACCOUNT_LABELS } from '../labels';

export interface ProfileFormProps {
  admin: AdminProfile;
}

export function ProfileForm({ admin }: ProfileFormProps) {
  const [state, formAction] = useActionState(updateProfileAction, INITIAL_FORM_STATE);

  return (
    <section
      aria-labelledby="perfil"
      className="flex flex-col gap-3 rounded-2xl border border-t-4 border-border border-t-violet bg-surface p-4 sm:p-5"
    >
      <h2 id="perfil" className="m-0 text-lg font-semibold">
        {ACCOUNT_LABELS.profileTitle}
      </h2>
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">{ACCOUNT_LABELS.username}</dt>
        <dd className="m-0 font-mono">{admin.username}</dd>
        <dt className="text-muted">{ACCOUNT_LABELS.role}</dt>
        <dd className="m-0">{ROLE_LABELS[admin.role]}</dd>
      </dl>
      <form action={formAction} className="flex flex-col gap-3" noValidate>
        <TextField
          fieldSize="sm"
          label={ACCOUNT_LABELS.displayName}
          name="displayName"
          defaultValue={admin.displayName}
          required
        />
        <SubmitButton
          label={ACCOUNT_LABELS.saveProfile}
          pendingLabel={ACCOUNT_LABELS.savingProfile}
          size="xs"
          variant="secondary"
          className="w-fit"
        />
      </form>
      {state.message ? (
        <FormMessage tone={state.status === 'saved' ? 'success' : 'error'}>
          {state.message}
        </FormMessage>
      ) : null}
    </section>
  );
}
