'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReportTargetsInput } from '@rastro/contracts';
import { saveReportDraft } from '../api';
import type { RegistrationStatus } from '../types';

export interface ReportRegistrationOptions {
  siteKey: string | null;
  verified: boolean;
  onVerified: () => void;
}

export function useReportRegistration(
  clientRef: string,
  categorySlug: string,
  targets: ReportTargetsInput,
  { siteKey, verified, onVerified }: ReportRegistrationOptions,
) {
  const [needsCheck, setNeedsCheck] = useState(() => Boolean(siteKey) && !verified);
  const [token, setToken] = useState<string | null>(null);
  const [checkKey, setCheckKey] = useState(0);
  const [status, setStatus] = useState<RegistrationStatus>(needsCheck ? 'verifying' : 'saving');
  const onVerifiedRef = useRef(onVerified);
  onVerifiedRef.current = onVerified;
  const needsCheckRef = useRef(needsCheck);
  needsCheckRef.current = needsCheck;

  const restartCheck = useCallback(() => {
    setToken(null);
    setCheckKey((key) => key + 1);
  }, []);

  const register = useCallback(async () => {
    const checking = needsCheckRef.current;
    if (checking && !token) {
      setStatus('verifying');
      return;
    }
    setStatus('saving');
    const outcome = await saveReportDraft({
      clientRef,
      categorySlug,
      targets,
      ...(checking && token ? { turnstileToken: token } : {}),
    });
    if (outcome === 'saved') {
      setStatus('saved');
      if (checking) {
        setNeedsCheck(false);
        onVerifiedRef.current();
      }
      return;
    }
    if (checking) {
      restartCheck();
    }
    setStatus(outcome === 'human-check-failed' ? 'verifying' : outcome);
  }, [token, clientRef, categorySlug, targets, restartCheck]);

  useEffect(() => {
    void register();
  }, [register]);

  const onCheckUnavailable = useCallback(() => setStatus('error'), []);

  return {
    status,
    retry: register,
    humanCheck:
      needsCheck && siteKey
        ? { siteKey, key: checkKey, onToken: setToken, onUnavailable: onCheckUnavailable }
        : null,
  };
}
