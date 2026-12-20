'use client';

import { useCallback, useReducer } from 'react';
import type { ReportRegistrationResult, ReportTargetsInput } from '@rastro/contracts';
import { NOT_GAMBLING_OPTION } from '../constants';
import type { OccurrenceDetails, ReportWizardState, TargetsFormValues } from '../types';

type WizardAction =
  | { type: 'choose-category'; slug: string }
  | { type: 'edit-targets'; values: TargetsFormValues }
  | { type: 'submit-targets'; targets: ReportTargetsInput }
  | { type: 'set-narrative'; narrative: string }
  | { type: 'set-details'; details: Partial<OccurrenceDetails> }
  | { type: 'registered'; registration: ReportRegistrationResult }
  | { type: 'go-to'; step: ReportWizardState['step'] }
  | { type: 'restore'; state: ReportWizardState }
  | { type: 'reset'; initialCategory: string | null };

export function emptyWizardState(initialCategory: string | null): ReportWizardState {
  return {
    clientRef: crypto.randomUUID(),
    step: 'category',
    categorySlug: initialCategory,
    targets: null,
    targetsForm: null,
    narrative: '',
    details: { format: null, observedAt: '', observedTime: '' },
    registration: null,
  };
}

function reducer(state: ReportWizardState, action: WizardAction): ReportWizardState {
  switch (action.type) {
    case 'choose-category':
      return {
        ...state,
        categorySlug: action.slug,
        step: action.slug === NOT_GAMBLING_OPTION ? 'not-gambling' : 'targets',
      };
    case 'edit-targets':
      return { ...state, targetsForm: action.values };
    case 'submit-targets':
      return { ...state, targets: action.targets, targetsForm: null, step: 'review' };
    case 'set-narrative':
      return { ...state, narrative: action.narrative };
    case 'set-details':
      return { ...state, details: { ...state.details, ...action.details } };
    case 'registered':
      return {
        ...state,
        step: 'send',
        registration: {
          protocol: action.registration.protocol,
          accessCode: action.registration.accessCode ?? state.registration?.accessCode,
        },
      };
    case 'go-to':
      return { ...state, step: action.step };
    case 'restore':
      return action.state;
    case 'reset':
      return emptyWizardState(action.initialCategory);
  }
}

export function useReportWizard(initialCategory: string | null) {
  const [state, dispatch] = useReducer(reducer, initialCategory, emptyWizardState);

  const chooseCategory = useCallback(
    (slug: string) => dispatch({ type: 'choose-category', slug }),
    [],
  );
  const editTargets = useCallback(
    (values: TargetsFormValues) => dispatch({ type: 'edit-targets', values }),
    [],
  );
  const submitTargets = useCallback(
    (targets: ReportTargetsInput) => dispatch({ type: 'submit-targets', targets }),
    [],
  );
  const setNarrative = useCallback(
    (narrative: string) => dispatch({ type: 'set-narrative', narrative }),
    [],
  );
  const setDetails = useCallback(
    (details: Partial<OccurrenceDetails>) => dispatch({ type: 'set-details', details }),
    [],
  );
  const markRegistered = useCallback(
    (registration: ReportRegistrationResult) => dispatch({ type: 'registered', registration }),
    [],
  );
  const goTo = useCallback(
    (step: ReportWizardState['step']) => dispatch({ type: 'go-to', step }),
    [],
  );
  const restore = useCallback(
    (restored: ReportWizardState) => dispatch({ type: 'restore', state: restored }),
    [],
  );
  const reset = useCallback(() => dispatch({ type: 'reset', initialCategory: null }), []);

  return {
    state,
    clientRef: state.clientRef,
    chooseCategory,
    editTargets,
    submitTargets,
    setNarrative,
    setDetails,
    markRegistered,
    goTo,
    restore,
    reset,
  };
}
