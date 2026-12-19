import { memo } from 'react';
import { Button } from '@rastro/ui';
import { REPORT_LABELS } from '../labels';

export const STEP_ACTIONS_CLASSES =
  'sticky bottom-0 z-10 -mx-6 mt-6 flex gap-3 border-t border-border bg-bg/95 px-6 py-3 backdrop-blur sm:static sm:mx-0 sm:justify-between sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none';

export interface StepActionsProps {
  onBack?: () => void;
  continueLabel?: string;
}

function StepActionsComponent({
  onBack,
  continueLabel = REPORT_LABELS.continue,
}: StepActionsProps) {
  return (
    <div data-step-actions className={STEP_ACTIONS_CLASSES}>
      {onBack ? (
        <Button variant="secondary" size="lg" shape="pill" onClick={onBack}>
          {REPORT_LABELS.back}
        </Button>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      <Button type="submit" size="lg" shape="pill" className="flex-1 px-8 sm:flex-none">
        {continueLabel}
      </Button>
    </div>
  );
}

export const StepActions = memo(StepActionsComponent);
