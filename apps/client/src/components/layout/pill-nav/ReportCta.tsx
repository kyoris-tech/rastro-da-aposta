import Link from 'next/link';
import { memo } from 'react';
import { buttonClasses, cn } from '@rastro/ui';
import { ROUTES } from '@/config/site';
import { LAYOUT_LABELS } from '../labels';

export interface ReportCtaProps {
  className?: string;
  onClick?: () => void;
}

function ReportCtaComponent({ className, onClick }: ReportCtaProps) {
  return (
    <Link
      href={ROUTES.report}
      onClick={onClick}
      className={buttonClasses({
        size: 'sm',
        shape: 'pill',
        className: cn('flex-none whitespace-nowrap', className),
      })}
    >
      {LAYOUT_LABELS.reportCta}
    </Link>
  );
}

export const ReportCta = memo(ReportCtaComponent);
