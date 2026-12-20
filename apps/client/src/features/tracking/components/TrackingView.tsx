'use client';

import { type ReactNode, useCallback, useEffect, useState } from 'react';
import type { TrackingReportResponse } from '@rastro/contracts';
import { Button, Container, Eyebrow } from '@rastro/ui';
import { FORMAT_LABELS } from '@/features/report/labels';
import { platformLabel } from '@/features/report/constants';
import { closeTrackingSession, fetchTrackingReport } from '../api';
import { TRACKING_VIEW_LABELS as LABELS, SUBMISSION_STATUS_LABELS } from '../labels';
import { SubmissionForm } from './SubmissionForm';
import { TrackForm } from './TrackForm';

type ViewState =
  | { kind: 'loading' }
  | { kind: 'login' }
  | { kind: 'error' }
  | { kind: 'report'; report: TrackingReportResponse };

const DATE_FORMAT = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });

function formatDay(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-2 border-b border-border py-1.5 last:border-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="m-0 text-sm font-medium [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

function ReportSummary({ report }: { report: TrackingReportResponse }) {
  return (
    <dl
      aria-label={LABELS.summary}
      className="m-0 rounded-2xl border border-border bg-surface px-4 py-2"
    >
      <Row label={LABELS.category}>{report.categoryName}</Row>
      <Row label={LABELS.profile}>
        {report.profile
          ? `@${report.profile.handle} · ${platformLabel(report.profile.platform)}`
          : LABELS.none}
      </Row>
      <Row label={LABELS.links}>
        {report.links.length > 0 ? (
          <ul className="m-0 list-none p-0 font-mono text-xs">
            {report.links.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        ) : (
          LABELS.none
        )}
      </Row>
      <Row label={LABELS.promoCodes}>
        {report.promoCodes.length > 0 ? report.promoCodes.join(', ') : LABELS.none}
      </Row>
      <Row label={LABELS.format}>{report.format ? FORMAT_LABELS[report.format] : LABELS.none}</Row>
      <Row label={LABELS.observedAt}>
        {report.observedAt
          ? `${formatDay(report.observedAt)}${report.observedTime ? LABELS.atTime(report.observedTime) : ''}`
          : LABELS.none}
      </Row>
      <Row label={LABELS.narrative}>{report.narrative ?? LABELS.none}</Row>
    </dl>
  );
}

export function TrackingView() {
  const [state, setState] = useState<ViewState>({ kind: 'loading' });

  const load = useCallback(async () => {
    setState({ kind: 'loading' });
    const result = await fetchTrackingReport();
    setState(
      result.kind === 'ok'
        ? { kind: 'report', report: result.report }
        : { kind: result.kind === 'no-session' ? 'login' : 'error' },
    );
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function logout() {
    await closeTrackingSession();
    setState({ kind: 'login' });
  }

  return (
    <Container className="pt-32 pb-20 md:pt-36">
      <div aria-live="polite" className="animate-fade-up">
        {state.kind === 'loading' ? <p className="m-0 text-muted">{LABELS.loading}</p> : null}
        {state.kind === 'error' ? (
          <div className="flex flex-col items-start gap-3">
            <p role="alert" className="m-0 font-medium text-signal-strong">
              {LABELS.unavailable}
            </p>
            <Button variant="secondary" onClick={() => void load()}>
              {LABELS.retry}
            </Button>
          </div>
        ) : null}
        {state.kind === 'login' ? (
          <div className="max-w-[640px]">
            <h1 className="m-0 mb-2 text-4xl font-bold tracking-tight">{LABELS.loginTitle}</h1>
            <p className="m-0 mb-6 text-muted">{LABELS.loginLead}</p>
            <TrackForm onSuccess={() => void load()} />
          </div>
        ) : null}
        {state.kind === 'report' ? (
          <TrackedReport
            report={state.report}
            onLogout={() => void logout()}
            onChange={(report) => setState({ kind: 'report', report })}
          />
        ) : null}
      </div>
    </Container>
  );
}

interface TrackedReportProps {
  report: TrackingReportResponse;
  onLogout: () => void;
  onChange: (report: TrackingReportResponse) => void;
}

function TrackedReport({ report, onLogout, onChange }: TrackedReportProps) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow tone="primary" className="mb-1.5">
            {LABELS.registeredAt(DATE_FORMAT.format(new Date(report.createdAt)))}
          </Eyebrow>
          <h1 className="m-0 font-mono text-3xl font-bold tracking-tight">
            {LABELS.title(report.protocol)}
          </h1>
        </div>
        <Button variant="secondary" size="sm" shape="pill" onClick={onLogout}>
          {LABELS.logout}
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <ReportSummary report={report} />
        <section aria-labelledby="destinos-titulo">
          <h2 id="destinos-titulo" className="m-0 font-body text-lg font-semibold">
            {LABELS.destinationsTitle}
          </h2>
          <p className="m-0 mt-1 mb-4 text-sm text-muted">{LABELS.destinationsLead}</p>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {report.destinations.map((destination) => (
              <li
                key={destination.slug}
                className="rounded-2xl border border-border bg-surface p-4"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 font-body text-base font-semibold">{destination.name}</h3>
                  <span className="rounded-full bg-surface-2 px-3 py-0.5 text-xs font-semibold text-muted">
                    {SUBMISSION_STATUS_LABELS[destination.submission?.status ?? 'NOT_FILED']}
                  </span>
                </div>
                <SubmissionForm
                  slug={destination.slug}
                  destinationName={destination.name}
                  submission={destination.submission}
                  onSaved={onChange}
                />
                <a
                  href={destination.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium"
                >
                  {LABELS.open}
                  <span className="sr-only"> {LABELS.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
