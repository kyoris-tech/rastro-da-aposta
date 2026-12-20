'use client';

import { memo, useMemo, useState, type CSSProperties } from 'react';
import type {
  LegalRuleResponse,
  Platform,
  PlatformChannelResponse,
  ReportTargetsInput,
} from '@rastro/contracts';
import { Button } from '@rastro/ui';
import { SEND_LABELS } from '../labels';
import type { ReportTextExtras } from '../types';
import { buildReportText } from '../lib/build-report-text';
import { initialChannel } from '../lib/select-channels';
import { DestinationCard } from './DestinationCard';

const APP_STORE_PLATFORM = 'APP_STORE';
import { PlatformPicker } from './PlatformPicker';

export interface PlatformDestinationProps {
  channels: PlatformChannelResponse[];
  targets: ReportTargetsInput;
  extras?: ReportTextExtras;
  categoryName: string;
  rule: LegalRuleResponse | null;
  style?: CSSProperties;
}

function PlatformDestinationComponent({
  channels,
  targets,
  extras,
  categoryName,
  rule,
  style,
}: PlatformDestinationProps) {
  const [selected, setSelected] = useState<Platform | null>(
    () => initialChannel(channels, targets)?.platform ?? null,
  );
  const [pickerOpen, setPickerOpen] = useState(selected === null);
  const channel = channels.find((item) => item.platform === selected) ?? null;
  const options = useMemo(
    () => channels.map((item) => ({ value: item.platform, label: item.name })),
    [channels],
  );
  const text = useMemo(
    () =>
      buildReportText({
        audience: 'platform',
        categoryName,
        targets,
        rule,
        platformName: channel?.name,
        extras,
      }),
    [categoryName, targets, rule, channel, extras],
  );
  const canSwitch = channels.length > 1;
  const picker =
    canSwitch && pickerOpen ? (
      <div className="mt-3">
        <p className="m-0 mb-2 text-sm text-muted">{SEND_LABELS.platformPickHint}</p>
        <PlatformPicker
          name="canal"
          legend={SEND_LABELS.platformPickLegend}
          options={options}
          value={selected}
          onChange={setSelected}
        />
      </div>
    ) : null;

  if (!channel) {
    return (
      <section
        aria-label={SEND_LABELS.platformPickTitle}
        style={style}
        className="stagger flex min-w-0 animate-fade-up flex-col rounded-2xl border border-dashed border-border bg-surface p-5"
      >
        <p className="m-0 mb-1.5 font-mono text-xs tracking-wide text-primary-strong uppercase">
          {SEND_LABELS.platformEyebrow}
        </p>
        <h3 className="m-0 font-body text-lg font-semibold text-ink">
          {SEND_LABELS.platformPickTitle}
        </h3>
        {picker}
      </section>
    );
  }

  return (
    <DestinationCard
      eyebrow={SEND_LABELS.platformEyebrow}
      title={
        channel.platform === APP_STORE_PLATFORM
          ? SEND_LABELS.appStoresTitle
          : SEND_LABELS.platformTitle(channel.name)
      }
      steps={channel.steps}
      links={channel.links}
      text={text}
      style={style}
    >
      {picker}
      {canSwitch && !pickerOpen ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setPickerOpen(true)}
          className="mt-1 -ml-3 self-start px-3 text-primary-strong"
        >
          {SEND_LABELS.otherPlatform}
        </Button>
      ) : null}
    </DestinationCard>
  );
}

export const PlatformDestination = memo(PlatformDestinationComponent);
