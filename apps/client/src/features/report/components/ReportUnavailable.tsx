import { memo } from 'react';
import { REPORT_LABELS } from '../labels';

function ReportUnavailableComponent() {
  return (
    <div role="alert" className="rounded-2xl border border-border bg-surface p-6">
      <p className="m-0 font-semibold text-ink">{REPORT_LABELS.unavailableTitle}</p>
      <p className="m-0 mt-2 text-muted">{REPORT_LABELS.unavailableText}</p>
    </div>
  );
}

export const ReportUnavailable = memo(ReportUnavailableComponent);
