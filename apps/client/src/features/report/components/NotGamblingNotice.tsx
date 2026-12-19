'use client';

import { memo } from 'react';
import { Button } from '@rastro/ui';
import { staggerStyle } from '@/lib/motion';
import { NOT_GAMBLING_LABELS, RULE_LABELS } from '../labels';
import { STEP_ACTIONS_CLASSES } from './StepActions';
import { StepHeading } from './StepHeading';

export interface NotGamblingNoticeProps {
  onChooseAgain: () => void;
}

function NotGamblingNoticeComponent({ onChooseAgain }: NotGamblingNoticeProps) {
  return (
    <section aria-labelledby="etapa-outros-canais" data-report-step>
      <StepHeading
        id="etapa-outros-canais"
        title={NOT_GAMBLING_LABELS.title}
        lead={NOT_GAMBLING_LABELS.lead}
      />
      <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-3 sm:gap-3">
        {NOT_GAMBLING_LABELS.items.map((item, index) => (
          <li
            key={item.title}
            className="stagger animate-fade-up rounded-2xl border border-border bg-surface px-4 py-3 sm:p-4"
            style={staggerStyle(index)}
          >
            <p className="m-0 font-semibold text-ink">{item.title}</p>
            <p className="m-0 mt-1 text-sm text-muted">{item.text}</p>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold"
              >
                {item.linkLabel} <span className="sr-only">{RULE_LABELS.newTab}</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      <div data-step-actions className={STEP_ACTIONS_CLASSES}>
        <Button
          variant="secondary"
          size="lg"
          shape="pill"
          onClick={onChooseAgain}
          className="flex-1 sm:flex-none"
        >
          {NOT_GAMBLING_LABELS.chooseAgain}
        </Button>
      </div>
    </section>
  );
}

export const NotGamblingNotice = memo(NotGamblingNoticeComponent);
