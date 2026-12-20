import type { AdminProfile, AdminReportDetail } from '@rastro/contracts';
import { buildReportText, PLATFORM_NAMES } from '@rastro/report-text';
import { Card } from '@rastro/ui';
import { AdminPageHeader } from '@/components/layout/AdminPageHeader';
import { AdminShell } from '@/components/layout/AdminShell';
import {
  FORMAT_LABELS,
  PLATFORM_LABELS,
  REPORT_DETAIL_LABELS,
  SUBMISSION_STATUS_LABELS,
} from '../labels';
import { formatDateTime } from '../lib/format';
import { DetailList } from './DetailList';
import { GeneratedText, type GeneratedTextOption } from './GeneratedText';
import { StatusBadge } from './StatusBadge';

export interface ReportDetailViewProps {
  admin: AdminProfile;
  report: AdminReportDetail;
}

function generatedTexts(report: AdminReportDetail): GeneratedTextOption[] {
  const targets = {
    profile: report.profile
      ? {
          platform: report.profile.platform,
          handle: report.profile.handle,
          ...(report.profile.url ? { url: report.profile.url } : {}),
        }
      : undefined,
    links: report.links,
    promoCodes: report.promoCodes,
  };
  const extras = {
    narrative: report.narrative ?? undefined,
    format: report.format,
    observedAt: report.observedAt ?? undefined,
    observedTime: report.observedTime ?? undefined,
    protocol: report.protocol ?? undefined,
  };
  const common = { categoryName: report.category.name, targets, rule: report.legalRule, extras };
  const options: GeneratedTextOption[] = [
    {
      key: 'government',
      label: REPORT_DETAIL_LABELS.governmentAudience,
      text: buildReportText({ ...common, audience: 'government' }),
    },
  ];
  if (report.profile) {
    const platformName = PLATFORM_NAMES[report.profile.platform];
    options.push({
      key: 'platform',
      label: REPORT_DETAIL_LABELS.platformAudience(platformName),
      text: buildReportText({ ...common, audience: 'platform', platformName }),
    });
  }
  return options;
}

export function ReportDetailView({ admin, report }: ReportDetailViewProps) {
  const profile = report.profile
    ? [
        `@${report.profile.handle} · ${PLATFORM_LABELS[report.profile.platform] ?? report.profile.platform}`,
      ]
    : [];
  const observedDay = report.observedAt?.split('-').reverse().join('/');
  const observedAt = observedDay
    ? `${observedDay}${report.observedTime ? ` às ${report.observedTime}` : ''}`
    : undefined;
  const textOptions = generatedTexts(report);
  return (
    <AdminShell admin={admin}>
      <AdminPageHeader
        back={{ href: '/denuncias', label: REPORT_DETAIL_LABELS.back }}
        title={
          <>
            {report.category.name}
            <StatusBadge status={report.status} />
          </>
        }
      />
      <div className="scroll-area grid min-h-0 flex-1 content-start gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-5">
        <Card className="flex flex-col gap-4 border-t-4 border-t-primary p-4 sm:p-5">
          <DetailList title={REPORT_DETAIL_LABELS.profile} items={profile} />
          <DetailList title={REPORT_DETAIL_LABELS.links} items={report.links} mono />
          <DetailList title={REPORT_DETAIL_LABELS.codes} items={report.promoCodes} mono />
          <section aria-label={REPORT_DETAIL_LABELS.narrative}>
            <h2 className="m-0 text-sm font-semibold tracking-wide text-muted uppercase">
              {REPORT_DETAIL_LABELS.narrative}
            </h2>
            <p className="mt-2 mb-0 text-sm whitespace-pre-line [overflow-wrap:anywhere]">
              {report.narrative ?? REPORT_DETAIL_LABELS.noNarrative}
            </p>
          </section>
          <section aria-label={REPORT_DETAIL_LABELS.submissions}>
            <h2 className="m-0 text-sm font-semibold tracking-wide text-muted uppercase">
              {REPORT_DETAIL_LABELS.submissions}
            </h2>
            {report.submissions.length > 0 ? (
              <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0 text-sm">
                {report.submissions.map((submission) => (
                  <li key={submission.destinationName} className="flex flex-wrap gap-x-2">
                    <span className="font-medium">{submission.destinationName}</span>
                    <span>· {SUBMISSION_STATUS_LABELS[submission.status]}</span>
                    <span className="font-mono text-xs leading-5">
                      {REPORT_DETAIL_LABELS.submissionProtocol(submission.protocol)}
                    </span>
                    {submission.filedAt ? (
                      <span className="text-muted">
                        {REPORT_DETAIL_LABELS.filedAt(formatDateTime(submission.filedAt))}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 mb-0 text-sm text-muted">{REPORT_DETAIL_LABELS.noSubmissions}</p>
            )}
          </section>
          <GeneratedText options={textOptions} />
        </Card>
        <div className="flex flex-col gap-3">
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-2xl border border-border bg-surface p-4 text-sm">
            <dt className="text-muted">{REPORT_DETAIL_LABELS.protocol}</dt>
            <dd className="m-0 font-mono font-semibold">
              {report.protocol ?? REPORT_DETAIL_LABELS.noProtocol}
            </dd>
            <dt className="text-muted">{REPORT_DETAIL_LABELS.format}</dt>
            <dd className="m-0">
              {report.format ? FORMAT_LABELS[report.format] : REPORT_DETAIL_LABELS.notInformed}
            </dd>
            <dt className="text-muted">{REPORT_DETAIL_LABELS.observedAt}</dt>
            <dd className="m-0">{observedAt ?? REPORT_DETAIL_LABELS.notInformed}</dd>
            <dt className="text-muted">{REPORT_DETAIL_LABELS.receivedAt}</dt>
            <dd className="m-0">{formatDateTime(report.createdAt)}</dd>
            <dt className="text-muted">{REPORT_DETAIL_LABELS.updatedAt}</dt>
            <dd className="m-0">{formatDateTime(report.updatedAt)}</dd>
            <dt className="text-muted">{REPORT_DETAIL_LABELS.legalRule}</dt>
            <dd className="m-0">{report.legalRule?.title ?? REPORT_DETAIL_LABELS.noLegalRule}</dd>
            <dt className="text-muted">ID</dt>
            <dd className="m-0 font-mono text-xs [overflow-wrap:anywhere]">{report.id}</dd>
          </dl>
          <p className="m-0 text-xs text-muted">{REPORT_DETAIL_LABELS.externalLinkNote}</p>
        </div>
      </div>
    </AdminShell>
  );
}
