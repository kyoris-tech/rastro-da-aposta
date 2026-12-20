'use client';

import { useCallback, useReducer, useState } from 'react';
import type { ReportRegistrationResult, ReportTargetsInput } from '@rastro/contracts';
import { NOT_GAMBLING_OPTION } from '../constants';
import type { OccurrenceDetails, ReportWizardState } from '../types';

type WizardAction =
  | { type: 'choose-category'; slug: string }
  | { type: 'submit-targets'; targets: ReportTargetsInput }
  | { type: 'set-narrative'; narrative: string }
  | { type: 'set-details'; details: Partial<OccurrenceDetails> }
  | { type: 'registered'; registration: ReportRegistrationResult }
  | { type: 'go-to'; step: ReportWizardState['step'] };

function reducer(state: ReportWizardState, action: WizardAction): ReportWizardState {
  switch (action.type) {
    case 'choose-category':
      return {
        ...state,
        categorySlug: action.slug,
        step: action.slug === NOT_GAMBLING_OPTION ? 'not-gambling' : 'targets',
      };
    case 'submit-targets':
      return { ...state, targets: action.targets, step: 'review' };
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
  }
}

export function useReportWizard(initialCategory: string | null) {
  const [state, dispatch] = useReducer(reducer, {
    step: 'category',
    categorySlug: initialCategory,
    targets: null,
    narrative: '',
    details: { format: null, observedAt: '' },
    registration: null,
  });

  const [clientRef] = useState(() => crypto.randomUUID());
  const chooseCategory = useCallback(
    (slug: string) => dispatch({ type: 'choose-category', slug }),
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

  return {
    state,
    clientRef,
    chooseCategory,
    submitTargets,
    setNarrative,
    setDetails,
    markRegistered,
    goTo,
  };
}
