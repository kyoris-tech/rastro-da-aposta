'use client';

import { useActionState } from 'react';
import { TextField } from '@rastro/ui';
import { FormMessage } from '@/features/auth/components/FormMessage';
import { SubmitButton } from '@/features/auth/components/SubmitButton';
import { INITIAL_FORM_STATE } from '@/features/auth/types';
import { changePasswordAction } from '../actions';
import { ACCOUNT_LABELS } from '../labels';

export function PasswordForm() {
  const [state, formAction] = useActionState(changePasswordAction, INITIAL_FORM_STATE);

  return (
    <section
      aria-labelledby="senha"
      className="flex flex-col gap-3 rounded-2xl border border-t-4 border-border border-t-primary bg-surface p-4 sm:p-5"
    >
      <div>
        <h2 id="senha" className="m-0 text-lg font-semibold">
          {ACCOUNT_LABELS.passwordTitle}
        </h2>
        <p className="m-0 mt-0.5 text-xs text-muted">{ACCOUNT_LABELS.passwordLead}</p>
      </div>
      {state.message ? (
        <FormMessage tone={state.status === 'saved' ? 'success' : 'error'}>
          {state.message}
        </FormMessage>
      ) : null}
      <form action={formAction} className="grid gap-3 sm:grid-cols-2" noValidate>
        <TextField
          fieldSize="sm"
          label={ACCOUNT_LABELS.currentPassword}
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          wrapperClassName="sm:col-span-2"
        />
        <TextField
          fieldSize="sm"
          label={ACCOUNT_LABELS.newPassword}
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={12}
          required
        />
        <TextField
          fieldSize="sm"
          label={ACCOUNT_LABELS.confirm}
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
        />
        <TextField
          fieldSize="sm"
          label={ACCOUNT_LABELS.code}
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          mono
          required
        />
        <div className="flex items-end">
          <SubmitButton
            label={ACCOUNT_LABELS.savePassword}
            pendingLabel={ACCOUNT_LABELS.savingPassword}
            className="w-full"
          />
        </div>
        <p className="m-0 text-xs text-muted sm:col-span-2">{ACCOUNT_LABELS.newPasswordHint}</p>
      </form>
    </section>
  );
}
