'use client';

import { useCallback, useState, type FormEvent } from 'react';
import { TrackingSessionInput } from '@rastro/contracts';
import { ROUTES } from '@/config/site';
import { openTrackingSession } from '../api';
import { TRACK_FIELD_ERRORS, TRACK_RESULT_ERRORS } from '../labels';
import type { TrackFormState, TrackingField } from '../types';

function readField(data: FormData, name: TrackingField): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}

function goToTracking(): void {
  window.location.assign(ROUTES.tracking);
}

export function useTrackForm(onSuccess: () => void = goToTracking) {
  const [state, setState] = useState<TrackFormState>({ kind: 'idle' });

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const parsed = TrackingSessionInput.safeParse({
        protocol: readField(data, 'protocol'),
        accessCode: readField(data, 'accessCode'),
      });

      if (!parsed.success) {
        const field: TrackingField =
          parsed.error.issues[0]?.path[0] === 'accessCode' ? 'accessCode' : 'protocol';
        setState({ kind: 'invalid', field, message: TRACK_FIELD_ERRORS[field] });
        return;
      }

      setState({ kind: 'sending' });
      const result = await openTrackingSession(parsed.data);
      if (result === 'ok') {
        onSuccess();
        return;
      }
      setState({ kind: 'error', message: TRACK_RESULT_ERRORS[result] });
    },
    [onSuccess],
  );

  const fieldError = useCallback(
    (field: TrackingField) =>
      state.kind === 'invalid' && state.field === field ? state.message : undefined,
    [state],
  );

  return { state, onSubmit, fieldError };
}
