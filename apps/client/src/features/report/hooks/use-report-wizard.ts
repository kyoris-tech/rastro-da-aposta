'use client';

import { useCallback, useReducer, useState } from 'react';
import type { ReportTargetsInput } from '@rastro/contracts';
import { NOT_GAMBLING_OPTION } from '../constants';
import type { ReportWizardState } from '../types';

type WizardAction =
  | { type: 'choose-category'; slug: string }
  | { type: 'submit-targets'; targets: ReportTargetsInput }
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
    case 'go-to':
      return { ...state, step: action.step };
  }
}

export function useReportWizard(initialCategory: string | null) {
  const [state, dispatch] = useReducer(reducer, {
    step: 'category',
    categorySlug: initialCategory,
    targets: null,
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
  const goTo = useCallback(
    (step: ReportWizardState['step']) => dispatch({ type: 'go-to', step }),
    [],
  );

  return { state, clientRef, chooseCategory, submitTargets, goTo };
}
