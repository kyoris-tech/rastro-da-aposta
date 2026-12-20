'use client';

import { useActionState, useState } from 'react';
import type { AdminUserSummary } from '@rastro/contracts';
import { Button, TextField } from '@rastro/ui';
import { FormMessage } from '@/features/auth/components/FormMessage';
import { requirePasswordChangeAction, resetAccessAction, updateUserAction } from '../actions';
import { USERS_LABELS } from '../labels';
import { INITIAL_USER_ACTION_STATE } from '../types';
import { InviteLink } from './InviteLink';
import { RoleSelect } from './RoleSelect';

export interface UserActionsProps {
  user: AdminUserSummary;
}

type Mode = 'idle' | 'edit' | 'password' | 'reset' | 'deactivate';

export function UserActions({ user }: UserActionsProps) {
  const [mode, setMode] = useState<Mode>('idle');
  const [updateState, updateAction] = useActionState(updateUserAction, INITIAL_USER_ACTION_STATE);
  const [resetState, resetAction] = useActionState(resetAccessAction, INITIAL_USER_ACTION_STATE);
  const [passwordState, passwordAction] = useActionState(
    requirePasswordChangeAction,
    INITIAL_USER_ACTION_STATE,
  );
  const disabled = user.status === 'disabled';
  const activated = user.status === 'active';
  const close = () => setMode('idle');

  return (
    <div className="flex flex-col gap-2">
      {mode === 'edit' ? (
        <form
          action={updateAction}
          onSubmit={close}
          className="flex flex-wrap items-end gap-2"
          aria-label={USERS_LABELS.editFor(user.username)}
        >
          <input type="hidden" name="id" value={user.id} />
          <TextField
            fieldSize="sm"
            label={USERS_LABELS.displayName}
            name="displayName"
            defaultValue={user.displayName}
            wrapperClassName="min-w-40 flex-1"
            required
          />
          <RoleSelect label={USERS_LABELS.role} defaultValue={user.role} className="w-36" />
          <Button type="submit" size="xs">
            {USERS_LABELS.save}
          </Button>
          <Button variant="ghost" size="xs" onClick={close}>
            {USERS_LABELS.cancel}
          </Button>
        </form>
      ) : mode === 'password' ? (
        <form
          action={passwordAction}
          onSubmit={close}
          className="flex flex-wrap items-center gap-2"
        >
          <input type="hidden" name="id" value={user.id} />
          <p className="m-0 basis-full text-xs text-muted">{USERS_LABELS.requestPasswordHelp}</p>
          <Button type="submit" size="xs">
            {USERS_LABELS.requestPasswordConfirm}
          </Button>
          <Button variant="ghost" size="xs" onClick={close}>
            {USERS_LABELS.cancel}
          </Button>
        </form>
      ) : mode === 'reset' ? (
        <form action={resetAction} onSubmit={close} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={user.id} />
          <p className="m-0 basis-full text-xs text-muted">{USERS_LABELS.resetHelp}</p>
          <Button type="submit" size="xs">
            {USERS_LABELS.resetConfirm}
          </Button>
          <Button variant="ghost" size="xs" onClick={close}>
            {USERS_LABELS.cancel}
          </Button>
        </form>
      ) : mode === 'deactivate' ? (
        <form action={updateAction} onSubmit={close} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={user.id} />
          <input type="hidden" name="active" value="false" />
          <Button type="submit" size="xs" className="bg-signal-strong hover:bg-signal">
            {USERS_LABELS.deactivateConfirm}
          </Button>
          <Button variant="ghost" size="xs" onClick={close}>
            {USERS_LABELS.cancel}
          </Button>
        </form>
      ) : (
        <div className="flex flex-wrap gap-1">
          {disabled ? (
            <form action={updateAction}>
              <input type="hidden" name="id" value={user.id} />
              <input type="hidden" name="active" value="true" />
              <Button type="submit" variant="secondary" size="xs">
                {USERS_LABELS.reactivate}
              </Button>
            </form>
          ) : (
            <>
              <Button variant="secondary" size="xs" onClick={() => setMode('edit')}>
                {USERS_LABELS.edit}
              </Button>
              {activated && !user.mustChangePassword ? (
                <Button variant="ghost" size="xs" onClick={() => setMode('password')}>
                  {USERS_LABELS.requestPassword}
                </Button>
              ) : null}
              <Button variant="ghost" size="xs" onClick={() => setMode('reset')}>
                {USERS_LABELS.reset}
              </Button>
              <Button
                variant="ghost"
                size="xs"
                className="text-signal-strong"
                onClick={() => setMode('deactivate')}
              >
                {USERS_LABELS.deactivate}
              </Button>
            </>
          )}
        </div>
      )}
      {[updateState, passwordState, resetState].map((state, index) =>
        state.status === 'error' && state.message ? (
          <FormMessage key={index} tone="error">
            {state.message}
          </FormMessage>
        ) : state.status === 'saved' && state.message ? (
          <FormMessage key={index} tone="success">
            {state.message}
          </FormMessage>
        ) : null,
      )}
      {resetState.status === 'invited' && resetState.activationUrl && resetState.username ? (
        <InviteLink username={resetState.username} url={resetState.activationUrl} />
      ) : null}
    </div>
  );
}
