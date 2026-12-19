'use client';

import { memo, useEffect, useRef } from 'react';
import { loadTurnstile } from '@/lib/turnstile';
import { REPORT_HUMAN_ACTION } from '../constants';
import { SEND_LABELS } from '../labels';

export interface HumanCheckProps {
  siteKey: string;
  onToken: (token: string | null) => void;
  onUnavailable: () => void;
}

function HumanCheckComponent({ siteKey, onToken, onUnavailable }: HumanCheckProps) {
  const container = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onToken, onUnavailable });
  callbacks.current = { onToken, onUnavailable };

  useEffect(() => {
    let widgetId: string | null = null;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !container.current) {
          return;
        }
        widgetId = turnstile.render(container.current, {
          sitekey: siteKey,
          action: REPORT_HUMAN_ACTION,
          appearance: 'interaction-only',
          language: 'pt-br',
          theme: 'auto',
          size: 'flexible',
          callback: (token) => callbacks.current.onToken(token),
          'expired-callback': () => callbacks.current.onToken(null),
          'error-callback': () => callbacks.current.onUnavailable(),
        });
      })
      .catch(() => {
        if (!cancelled) {
          callbacks.current.onUnavailable();
        }
      });

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [siteKey]);

  return <div ref={container} aria-label={SEND_LABELS.humanCheck} className="empty:hidden" />;
}

export const HumanCheck = memo(HumanCheckComponent);
