'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { discardDraft, loadDraft, saveDraft } from '../api';
import { fromDraft, hasProgress, toDraft } from '../lib/draft-state';
import type { ReportWizardState } from '../types';

export const DRAFT_SAVE_DELAY_MS = 400;

interface DraftOptions {
  state: ReportWizardState;
  restore: (state: ReportWizardState) => void;
  reset: () => void;
}

/**
 * Guarda o assistente no servidor (cookie rp_draft, 24 h) e o devolve ao recarregar a página.
 * Se a pessoa já mexeu em algo antes do rascunho chegar, o que ela fez vale mais.
 */
export function useReportDraft({ state, restore, reset }: DraftOptions) {
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const initial = useRef(JSON.stringify(toDraft(state)));
  const current = useRef(state);
  current.current = state;
  const lastSaved = useRef<string | null>(null);
  const pending = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    void loadDraft().then((draft) => {
      if (!active) {
        return;
      }
      const untouched = JSON.stringify(toDraft(current.current)) === initial.current;
      if (draft && untouched) {
        const next = fromDraft(draft);
        if (hasProgress(next)) {
          lastSaved.current = JSON.stringify(toDraft(next));
          restore(next);
          setRestored(true);
        }
      }
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [restore]);

  useEffect(() => {
    if (!ready || !hasProgress(state)) {
      return undefined;
    }
    const serialized = JSON.stringify(toDraft(state));
    if (serialized === lastSaved.current) {
      return undefined;
    }
    pending.current = serialized;
    const timer = window.setTimeout(() => {
      pending.current = null;
      lastSaved.current = serialized;
      void saveDraft(JSON.parse(serialized));
    }, DRAFT_SAVE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [ready, state]);

  useEffect(() => {
    function flush() {
      if (pending.current) {
        lastSaved.current = pending.current;
        void saveDraft(JSON.parse(pending.current), { keepalive: true });
        pending.current = null;
      }
    }
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, []);

  const startOver = useCallback(() => {
    pending.current = null;
    lastSaved.current = null;
    setRestored(false);
    void discardDraft();
    reset();
  }, [reset]);

  const dismiss = useCallback(() => setRestored(false), []);

  return { restored, startOver, dismiss };
}
