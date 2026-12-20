'use client';

import { useCallback, useState } from 'react';

import { useReportDraft } from '../hooks/use-report-draft';
import { useReportWizard } from '../hooks/use-report-wizard';
import type { ReportCatalog, ReportStep } from '../types';
import { CategoryStep } from './CategoryStep';
import { DraftNotice } from './DraftNotice';
import { NotGamblingNotice } from './NotGamblingNotice';
import { ReviewStep } from './ReviewStep';
import { SendStep } from './SendStep';
import { StepIndicator } from './StepIndicator';
import { TargetsStep } from './TargetsStep';

const STEP_POSITION: Record<ReportStep, number> = {
  category: 0,
  'not-gambling': 0,
  targets: 1,
  review: 2,
  send: 3,
};

export interface ReportWizardProps {
  catalog: ReportCatalog;
  initialCategory: string | null;
  turnstileSiteKey?: string | null;
}

export function ReportWizard({
  catalog,
  initialCategory,
  turnstileSiteKey = null,
}: ReportWizardProps) {
  const { categories, channels, rule } = catalog;
  const {
    state,
    clientRef,
    chooseCategory,
    editTargets,
    submitTargets,
    setNarrative,
    setDetails,
    markRegistered,
    goTo,
    restore,
    reset,
  } = useReportWizard(initialCategory);
  const draft = useReportDraft({ state, restore, reset });
  const [navigated, setNavigated] = useState(false);
  const [verified, setVerified] = useState(false);
  const markVerified = useCallback(() => setVerified(true), []);

  const navigate = useCallback(
    (step: ReportStep) => {
      setNavigated(true);
      goTo(step);
    },
    [goTo],
  );

  const onChooseCategory = useCallback(
    (slug: string) => {
      setNavigated(true);
      chooseCategory(slug);
    },
    [chooseCategory],
  );

  const category = categories.find((item) => item.slug === state.categorySlug) ?? null;

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {draft.restored ? (
        <DraftNotice onStartOver={draft.startOver} onDismiss={draft.dismiss} />
      ) : null}
      <StepIndicator current={STEP_POSITION[state.step]} />
      <div key={state.step} className="animate-step-in">
        {state.step === 'category' ? (
          <CategoryStep
            categories={categories}
            selected={state.categorySlug}
            autoFocus={navigated}
            onChoose={onChooseCategory}
          />
        ) : null}
        {state.step === 'not-gambling' ? (
          <NotGamblingNotice onChooseAgain={() => navigate('category')} />
        ) : null}
        {state.step === 'targets' ? (
          <TargetsStep
            key={state.clientRef}
            initial={state.targets}
            draft={state.targetsForm}
            onChange={editTargets}
            onBack={() => navigate('category')}
            onValid={submitTargets}
          />
        ) : null}
        {state.step === 'review' && state.targets && category ? (
          <ReviewStep
            clientRef={clientRef}
            category={category}
            targets={state.targets}
            narrative={state.narrative}
            details={state.details}
            rule={rule}
            turnstileSiteKey={turnstileSiteKey}
            verified={verified}
            onVerified={markVerified}
            onNarrativeChange={setNarrative}
            onDetailsChange={setDetails}
            onRegistered={markRegistered}
            onEditCategory={() => navigate('category')}
            onEditTargets={() => navigate('targets')}
            onBack={() => navigate('targets')}
          />
        ) : null}
        {state.step === 'send' && state.targets && category && state.registration ? (
          <SendStep
            category={category}
            targets={state.targets}
            narrative={state.narrative}
            details={state.details}
            registration={state.registration}
            channels={channels}
            rule={rule}
            onEditCategory={() => navigate('category')}
            onEditTargets={() => navigate('targets')}
          />
        ) : null}
      </div>
    </div>
  );
}
