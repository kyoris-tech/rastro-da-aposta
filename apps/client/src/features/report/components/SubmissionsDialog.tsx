'use client';

import type { CategoryResponse } from '@rastro/contracts';
import { Button } from '@rastro/ui';
import { Dialog } from '@/components/dialog/Dialog';
import { SubmissionForm } from '@/features/tracking/components/SubmissionForm';
import { SUBMISSION_DIALOG_LABELS } from '@/features/tracking/labels';

export interface SubmissionsDialogProps {
  open: boolean;
  category: CategoryResponse;
  onClose: () => void;
}

export function SubmissionsDialog({ open, category, onClose }: SubmissionsDialogProps) {
  return (
    <Dialog
      open={open}
      title={SUBMISSION_DIALOG_LABELS.title}
      lead={SUBMISSION_DIALOG_LABELS.lead}
      onClose={onClose}
      className="w-[min(680px,calc(100vw-2rem))]"
    >
      <div className="flex flex-col gap-4">
        {category.destinations.map((destination) => (
          <SubmissionForm
            key={destination.slug}
            slug={destination.slug}
            destinationName={destination.name}
            submission={null}
          />
        ))}
      </div>
      <div className="mt-5 flex justify-end">
        <Button variant="secondary" shape="pill" onClick={onClose}>
          {SUBMISSION_DIALOG_LABELS.close}
        </Button>
      </div>
    </Dialog>
  );
}
