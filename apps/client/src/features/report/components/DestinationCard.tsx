import { memo, type CSSProperties, type ReactNode } from 'react';
import type { PlatformChannelLink } from '@rastro/contracts';
import { Eyebrow } from '@rastro/ui';
import { SEND_LABELS } from '../labels';
import { CopyAndOpenLink } from './CopyAndOpenLink';
import { CopyTextButton } from './CopyTextButton';
import { TextPreview } from './TextPreview';

export interface DestinationCardProps {
  eyebrow: string;
  title: string;
  text: string;
  steps?: string[];
  links: PlatformChannelLink[];
  primaryLink?: boolean;
  children?: ReactNode;
  extraAction?: ReactNode;
  footer?: ReactNode;
  style?: CSSProperties;
}

function DestinationCardComponent({
  eyebrow,
  title,
  text,
  steps,
  links,
  primaryLink = false,
  children,
  extraAction,
  footer,
  style,
}: DestinationCardProps) {
  return (
    <section
      aria-label={title}
      style={style}
      className="stagger flex min-w-0 animate-fade-up flex-col rounded-2xl border border-border bg-surface p-4 sm:p-5 sm:pb-4 transition-shadow duration-300 hover:shadow-float"
    >
      <Eyebrow tone="primary" className="mb-1.5">
        {eyebrow}
      </Eyebrow>
      <h3 className="m-0 font-body text-lg font-semibold text-ink">{title}</h3>
      {children}
      {steps && steps.length > 0 ? (
        <ol className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0 text-sm text-muted">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-px flex size-5 flex-none items-center justify-center rounded-full bg-primary-tint font-mono text-xs font-medium text-primary-strong"
              >
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {links.map((link, index) => (
          <CopyAndOpenLink
            key={link.url}
            link={link}
            text={text}
            emphasis={primaryLink && index === 0}
          />
        ))}
        <CopyTextButton text={text} variant={primaryLink ? 'secondary' : 'primary'} />
        {extraAction}
      </div>
      <p className="m-0 mt-1.5 text-xs text-muted">{SEND_LABELS.copyOnOpenHint}</p>
      <TextPreview text={text} label={title} />
      {footer}
    </section>
  );
}

export const DestinationCard = memo(DestinationCardComponent);
