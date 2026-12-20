import type { ReportDraftState } from '@rastro/contracts';
import type { ReportWizardState } from '../types';

/** Estado do assistente → rascunho guardado. O código de acesso nunca vai junto. */
export function toDraft(state: ReportWizardState): ReportDraftState {
  return {
    clientRef: state.clientRef,
    step: state.step,
    categorySlug: state.categorySlug,
    targetsForm: state.targetsForm,
    targets: state.targets,
    narrative: state.narrative,
    details: state.details,
    protocol: state.registration?.protocol ?? null,
  };
}

/** Rascunho → estado do assistente, sempre numa etapa que tenha os dados de que precisa. */
export function fromDraft(draft: ReportDraftState): ReportWizardState {
  const registration = draft.protocol ? { protocol: draft.protocol } : null;
  let step = draft.step;
  if (step === 'send' && (!registration || !draft.targets)) {
    step = draft.targets ? 'review' : 'targets';
  }
  if (step === 'review' && !draft.targets) {
    step = 'targets';
  }
  if (step === 'targets' && !draft.categorySlug) {
    step = 'category';
  }
  return {
    clientRef: draft.clientRef,
    step,
    categorySlug: draft.categorySlug,
    targets: draft.targets,
    targetsForm: draft.targetsForm,
    narrative: draft.narrative,
    details: draft.details,
    registration,
  };
}

/** Só vale guardar quando a pessoa já começou de verdade. */
export function hasProgress(state: ReportWizardState): boolean {
  return Boolean(state.categorySlug) && state.step !== 'category';
}
