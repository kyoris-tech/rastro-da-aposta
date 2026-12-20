'use client';

import { type FormEvent, type ReactNode, useId, useMemo, useState } from 'react';
import {
  type CategoryResponse,
  type LegalRuleResponse,
  OccurrenceFormat,
  REPORT_NARRATIVE_MAX,
  type ReportRegistrationResult,
  type ReportTargetsInput,
} from '@rastro/contracts';
import { Button, cn } from '@rastro/ui';
import { platformLabel } from '../constants';
import { useReportSubmission } from '../hooks/use-report-submission';
import { FORMAT_LABELS, REPORT_LABELS, REVIEW_LABELS } from '../labels';
import type { OccurrenceDetails } from '../types';
import { buildReportText } from '../lib/build-report-text';
import { FieldError } from './FieldError';
import { HumanCheck } from './HumanCheck';
import { STEP_ACTIONS_CLASSES } from './StepActions';
import { StepHeading } from './StepHeading';

export interface ReviewStepProps {
  clientRef: string;
  category: CategoryResponse;
  targets: ReportTargetsInput;
  narrative: string;
  details: OccurrenceDetails;
  rule: LegalRuleResponse | null;
  turnstileSiteKey: string | null;
  verified: boolean;
  onVerified: () => void;
  onNarrativeChange: (narrative: string) => void;
  onDetailsChange: (details: Partial<OccurrenceDetails>) => void;
  onRegistered: (registration: ReportRegistrationResult) => void;
  onEditCategory: () => void;
  onEditTargets: () => void;
  onBack: () => void;
}

const NARRATIVE_ROWS = 2;
const FIELD_CLASSES =
  'h-10 w-full min-w-0 rounded-md border border-border bg-surface px-3 text-sm text-ink hover:border-muted/60';
const TEXT_ROWS = 6;

function SummaryRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 border-b border-border py-1 last:border-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="m-0 text-sm font-medium [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

export function ReviewStep({
  clientRef,
  category,
  targets,
  narrative,
  details,
  rule,
  turnstileSiteKey,
  verified,
  onVerified,
  onNarrativeChange,
  onDetailsChange,
  onRegistered,
  onEditCategory,
  onEditTargets,
  onBack,
}: ReviewStepProps) {
  const ids = {
    narrative: useId(),
    format: useId(),
    observedAt: useId(),
    observedTime: useId(),
    confirm: useId(),
    confirmError: useId(),
    status: useId(),
  };
  const [today] = useState(() => new Date().toLocaleDateString('sv-SE'));
  const [confirmed, setConfirmed] = useState(false);
  const [confirmMissing, setConfirmMissing] = useState(false);
  const submission = useReportSubmission(
    { clientRef, categorySlug: category.slug, targets, narrative, details },
    { siteKey: turnstileSiteKey, verified, onVerified, onRegistered },
  );
  const text = useMemo(
    () =>
      buildReportText({
        audience: 'government',
        categoryName: category.name,
        targets,
        rule,
        extras: { narrative, ...details },
      }),
    [category.name, targets, rule, narrative, details],
  );
  const busy = submission.status === 'saving' || submission.status === 'verifying';
  const statusMessage = REVIEW_LABELS.status[submission.status];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!confirmed) {
      setConfirmMissing(true);
      return;
    }
    submission.submit();
  }

  return (
    <section aria-labelledby="etapa-revisao" data-report-step>
      <StepHeading
        id="etapa-revisao"
        title={REVIEW_LABELS.title}
        lead={REVIEW_LABELS.lead}
        hideLeadOnMobile
        hideLeadOnShortScreens
      />
      <form onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="rounded-2xl border border-border bg-surface px-4 py-2">
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <p className="m-0 text-xs font-semibold tracking-wide text-muted uppercase">
                  {REVIEW_LABELS.summaryTitle}
                </p>
                <div className="-mr-2 flex flex-wrap">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={onEditCategory}
                    className="px-2 text-primary-strong"
                  >
                    {REVIEW_LABELS.editCategory}
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={onEditTargets}
                    className="px-2 text-primary-strong"
                  >
                    {REVIEW_LABELS.editTargets}
                  </Button>
                </div>
              </div>
              <dl aria-label={REVIEW_LABELS.summaryTitle} className="m-0">
                <SummaryRow label={REVIEW_LABELS.category}>{category.name}</SummaryRow>
                <SummaryRow label={REVIEW_LABELS.profile}>
                  {targets.profile
                    ? `@${targets.profile.handle} · ${platformLabel(targets.profile.platform)}`
                    : REVIEW_LABELS.none}
                </SummaryRow>
                <SummaryRow label={REVIEW_LABELS.links}>
                  {targets.links.length > 0 ? (
                    <ul className="m-0 list-none p-0 font-mono text-xs">
                      {targets.links.map((link) => (
                        <li key={link}>{link}</li>
                      ))}
                    </ul>
                  ) : (
                    REVIEW_LABELS.none
                  )}
                </SummaryRow>
                <SummaryRow label={REVIEW_LABELS.promoCodes}>
                  {targets.promoCodes.length > 0
                    ? targets.promoCodes.join(', ')
                    : REVIEW_LABELS.none}
                </SummaryRow>
              </dl>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.75fr)]">
              <div className="col-span-2 flex min-w-0 flex-col gap-1 sm:col-span-1">
                <label htmlFor={ids.format} className="text-sm font-medium">
                  {REVIEW_LABELS.format}
                </label>
                <select
                  id={ids.format}
                  value={details.format ?? ''}
                  onChange={(event) => {
                    const format = OccurrenceFormat.safeParse(event.target.value);
                    onDetailsChange({ format: format.success ? format.data : null });
                  }}
                  className={FIELD_CLASSES}
                >
                  <option value="">{REVIEW_LABELS.formatPlaceholder}</option>
                  {OccurrenceFormat.options.map((option) => (
                    <option key={option} value={option}>
                      {FORMAT_LABELS[option]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <label htmlFor={ids.observedAt} className="text-sm font-medium">
                  {REVIEW_LABELS.observedAt}
                </label>
                <input
                  id={ids.observedAt}
                  type="date"
                  value={details.observedAt}
                  max={today}
                  onChange={(event) =>
                    onDetailsChange(
                      event.target.value
                        ? { observedAt: event.target.value }
                        : { observedAt: '', observedTime: '' },
                    )
                  }
                  className={FIELD_CLASSES}
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <label htmlFor={ids.observedTime} className="text-sm font-medium">
                  {REVIEW_LABELS.observedTime}
                </label>
                <input
                  id={ids.observedTime}
                  type="time"
                  value={details.observedTime}
                  disabled={!details.observedAt}
                  title={details.observedAt ? undefined : REVIEW_LABELS.observedTimeNeedsDate}
                  onChange={(event) => onDetailsChange({ observedTime: event.target.value })}
                  className={`${FIELD_CLASSES} disabled:cursor-not-allowed disabled:opacity-60`}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={ids.narrative} className="text-sm font-medium">
                {REVIEW_LABELS.narrative}
              </label>
              <textarea
                id={ids.narrative}
                value={narrative}
                maxLength={REPORT_NARRATIVE_MAX}
                rows={NARRATIVE_ROWS}
                aria-describedby={`${ids.narrative}-hint`}
                onChange={(event) => onNarrativeChange(event.target.value)}
                className="w-full resize-none rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink hover:border-muted/60"
              />
              <p
                id={`${ids.narrative}-hint`}
                className="m-0 flex justify-between gap-3 text-xs text-muted"
              >
                <span>{REVIEW_LABELS.narrativeHint}</span>
                <span className="whitespace-nowrap">
                  {REVIEW_LABELS.narrativeCount(narrative.length, REPORT_NARRATIVE_MAX)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="m-0 text-sm font-medium">{REVIEW_LABELS.textTitle}</p>
              <textarea
                readOnly
                aria-label={REVIEW_LABELS.textLabel}
                value={text}
                rows={TEXT_ROWS}
                className="w-full resize-none rounded-lg border border-border bg-surface-2 p-3 font-mono text-[12.5px] leading-relaxed text-ink"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="flex items-start gap-2.5 text-sm">
                <input
                  id={ids.confirm}
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => {
                    setConfirmed(event.target.checked);
                    setConfirmMissing(false);
                  }}
                  aria-invalid={confirmMissing || undefined}
                  aria-describedby={confirmMissing ? ids.confirmError : undefined}
                  className="mt-0.5 size-4 flex-none accent-primary"
                />
                <span>{REVIEW_LABELS.confirm}</span>
              </label>
              <FieldError
                id={ids.confirmError}
                message={confirmMissing ? REVIEW_LABELS.confirmRequired : undefined}
              />
            </div>
            <p className="m-0 rounded-xl border border-dashed border-border px-3 py-2 text-xs text-muted">
              <strong className="font-semibold text-ink">{REVIEW_LABELS.prints}:</strong>{' '}
              {REVIEW_LABELS.printsSoon}
            </p>
            {submission.humanCheck ? (
              <HumanCheck
                key={submission.humanCheck.key}
                siteKey={submission.humanCheck.siteKey}
                onToken={submission.humanCheck.onToken}
                onUnavailable={submission.humanCheck.onUnavailable}
              />
            ) : null}
            <p
              id={ids.status}
              role="status"
              className={cn(
                'm-0 text-sm font-medium',
                submission.status === 'error' ||
                  submission.status === 'rate-limited' ||
                  submission.status === 'check-unavailable'
                  ? 'text-signal-strong'
                  : 'text-muted',
              )}
            >
              {statusMessage}
            </p>
          </div>
        </div>
        <div data-step-actions className={cn(STEP_ACTIONS_CLASSES, 'sm:mt-4')}>
          <Button variant="secondary" size="lg" shape="pill" onClick={onBack}>
            {REPORT_LABELS.back}
          </Button>
          <Button
            type="submit"
            size="lg"
            shape="pill"
            disabled={busy}
            aria-disabled={busy}
            className="flex-1 px-8 sm:flex-none"
          >
            {busy ? REVIEW_LABELS.status.saving : REVIEW_LABELS.submit}
          </Button>
        </div>
      </form>
    </section>
  );
}
