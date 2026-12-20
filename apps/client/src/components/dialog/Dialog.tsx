'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';
import { cn } from '@rastro/ui';

export interface DialogProps {
  open: boolean;
  title: string;
  lead?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function Dialog({ open, title, lead, onClose, children, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const leadId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    const isOpen = dialog.hasAttribute('open');
    if (open && !isOpen) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    if (!open && isOpen) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={lead ? leadId : undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={cn(
        'm-auto max-h-[calc(100dvh-2rem)] w-[min(560px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-border bg-surface p-5 text-ink shadow-float backdrop:bg-ink/50 sm:p-6',
        className,
      )}
    >
      {open ? (
        <>
          <h2 id={titleId} className="m-0 font-display text-xl font-semibold">
            {title}
          </h2>
          {lead ? (
            <p id={leadId} className="m-0 mt-1.5 text-sm text-muted">
              {lead}
            </p>
          ) : null}
          <div className="mt-4">{children}</div>
        </>
      ) : null}
    </dialog>
  );
}
