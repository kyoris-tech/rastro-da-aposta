import { Button } from '@rastro/ui';
import { DRAFT_LABELS } from '../labels';

export interface DraftNoticeProps {
  onStartOver: () => void;
  onDismiss: () => void;
}

export function DraftNotice({ onStartOver, onDismiss }: DraftNoticeProps) {
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit max-w-[calc(100vw-2rem)] animate-fade-up flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-primary/30 bg-surface py-1 pr-1 pl-4 shadow-float sm:top-[4.75rem] sm:bottom-auto"
    >
      <p className="m-0 text-sm font-medium text-primary-strong">{DRAFT_LABELS.restored}</p>
      <div className="flex gap-1">
        <Button variant="ghost" size="xs" shape="pill" onClick={onStartOver}>
          {DRAFT_LABELS.startOver}
        </Button>
        <Button variant="secondary" size="xs" shape="pill" onClick={onDismiss}>
          {DRAFT_LABELS.dismiss}
        </Button>
      </div>
    </div>
  );
}
