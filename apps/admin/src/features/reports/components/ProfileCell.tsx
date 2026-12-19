import { memo } from 'react';
import type { AdminReportSummary } from '@rastro/contracts';
import { PLATFORM_LABELS, REPORTS_LABELS } from '../labels';

export interface ProfileCellProps {
  profile: AdminReportSummary['profile'];
}

function ProfileCellComponent({ profile }: ProfileCellProps) {
  if (!profile) {
    return <span className="text-muted">{REPORTS_LABELS.noProfile}</span>;
  }
  return (
    <span className="[overflow-wrap:anywhere]">
      <span className="font-medium">@{profile.handle}</span>
      <span className="text-muted"> · {PLATFORM_LABELS[profile.platform] ?? profile.platform}</span>
    </span>
  );
}

export const ProfileCell = memo(ProfileCellComponent);
