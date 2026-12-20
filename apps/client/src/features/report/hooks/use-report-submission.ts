'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReportRegistrationResult, ReportTargetsInput } from '@rastro/contracts';
import { saveReportDraft } from '../api';
import type { OccurrenceDetails, RegistrationStatus } from '../types';

const MAX_AUTOMATIC_CHECKS = 2;
export const HUMAN_CHECK_TIMEOUT_MS = 20_000;

export interface ReportSubmissionInput {
  clientRef: string;
  categorySlug: string;
  targets: ReportTargetsInput;
  narrative: string;
  details: OccurrenceDetails;
}

export interface ReportSubmissionOptions {
  siteKey: string | null;
  verified: boolean;
  onVerified: () => void;
  onRegistered: (registration: ReportRegistrationResult) => void;
}

export function useReportSubmission(
  input: ReportSubmissionInput,
  { siteKey, verified, onVerified, onRegistered }: ReportSubmissionOptions,
) {
  const needsCheck = Boolean(siteKey) && !verified;
  const [token, setToken] = useState<string | null>(null);
  const [checkKey, setCheckKey] = useState(0);
  const [status, setStatus] = useState<RegistrationStatus>('idle');
  const [waitingForToken, setWaitingForToken] = useState(false);
  const callbacks = useRef({ onVerified, onRegistered });
  callbacks.current = { onVerified, onRegistered };
  const inputRef = useRef(input);
  inputRef.current = input;
  const failedChecks = useRef(0);

  const send = useCallback(
    async (turnstileToken: string | null) => {
      setStatus('saving');
      const { narrative, details, ...rest } = inputRef.current;
      const outcome = await saveReportDraft({
        ...rest,
        ...(narrative.trim() ? { narrative: narrative.trim() } : {}),
        ...(details.format ? { format: details.format } : {}),
        ...(details.observedAt ? { observedAt: details.observedAt } : {}),
        ...(details.observedAt && details.observedTime
          ? { observedTime: details.observedTime }
          : {}),
        confirmed: true,
        ...(turnstileToken ? { turnstileToken } : {}),
      });
      if (outcome.kind === 'saved') {
        failedChecks.current = 0;
        setStatus('idle');
        if (turnstileToken) {
          callbacks.current.onVerified();
        }
        callbacks.current.onRegistered(outcome.registration);
        return;
      }
      if (outcome.kind !== 'human-check-failed') {
        failedChecks.current = 0;
        setStatus(outcome.kind);
        return;
      }
      if (!siteKey) {
        setStatus('check-unavailable');
        return;
      }
      setToken(null);
      setCheckKey((key) => key + 1);
      failedChecks.current += 1;
      const retryCheck = failedChecks.current < MAX_AUTOMATIC_CHECKS;
      if (!retryCheck) {
        failedChecks.current = 0;
      }
      setStatus(retryCheck ? 'verifying' : 'error');
      setWaitingForToken(retryCheck);
    },
    [siteKey],
  );

  const submit = useCallback(() => {
    if (needsCheck && !token) {
      setStatus('verifying');
      setWaitingForToken(true);
      return;
    }
    void send(needsCheck ? token : null);
  }, [needsCheck, token, send]);

  useEffect(() => {
    if (!waitingForToken) {
      return undefined;
    }
    if (token) {
      setWaitingForToken(false);
      void send(token);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setWaitingForToken(false);
      setStatus('check-unavailable');
    }, HUMAN_CHECK_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [waitingForToken, token, send]);

  const onCheckUnavailable = useCallback(() => {
    setWaitingForToken(false);
    setStatus('check-unavailable');
  }, []);

  return {
    status,
    submit,
    humanCheck:
      needsCheck && siteKey
        ? { siteKey, key: checkKey, onToken: setToken, onUnavailable: onCheckUnavailable }
        : null,
  };
}
