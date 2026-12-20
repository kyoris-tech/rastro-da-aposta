import type { LegalRuleResponse, OccurrenceFormat, ReportTargetsInput } from '@rastro/contracts';

export type ReportAudience = 'platform' | 'government';

export interface ReportTextExtras {
  format?: OccurrenceFormat | null;
  observedAt?: string;
  observedTime?: string;
  narrative?: string;
  protocol?: string;
}

export type ReportRule = Pick<LegalRuleResponse, 'title' | 'summary'>;

import { FORMAT_LABELS, PLATFORM_NAMES, REPORT_TEXT } from './labels.js';

export interface ReportTextInput {
  audience: ReportAudience;
  categoryName: string;
  targets: ReportTargetsInput;
  rule: ReportRule | null;
  platformName?: string;
  extras?: ReportTextExtras;
}

function targetLines(targets: ReportTargetsInput): string[] {
  const lines: string[] = [];
  if (targets.profile) {
    const url = targets.profile.url ? ` — ${targets.profile.url}` : '';
    lines.push(
      `${REPORT_TEXT.profile}: @${targets.profile.handle} (${PLATFORM_NAMES[targets.profile.platform]})${url}`,
    );
  }
  if (targets.links.length > 0) {
    lines.push(`${REPORT_TEXT.links}: ${targets.links.join(' ; ')}`);
  }
  if (targets.promoCodes.length > 0) {
    lines.push(`${REPORT_TEXT.promoCodes}: ${targets.promoCodes.join(', ')}`);
  }
  return lines;
}

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return year && month && day ? `${day}/${month}/${year}` : isoDate;
}

function occurrenceLines({ format, observedAt, observedTime }: ReportTextExtras): string[] {
  const when = observedAt
    ? `${formatDate(observedAt)}${observedTime ? REPORT_TEXT.atTime(observedTime) : ''}`
    : null;
  return [
    ...(format ? [`${REPORT_TEXT.format}: ${FORMAT_LABELS[format]}`] : []),
    ...(when ? [`${REPORT_TEXT.observedAt}: ${when}`] : []),
  ];
}

function narrativeLines(narrative: string | undefined): string[] {
  const text = narrative?.trim();
  return text ? [`${REPORT_TEXT.narrative}: ${text}`] : [];
}

function protocolLines(protocol: string | undefined): string[] {
  return protocol ? [`${REPORT_TEXT.protocol}: ${protocol}`] : [];
}

function ruleLine(rule: ReportRule | null): string[] {
  return rule ? [`${REPORT_TEXT.legalBasis}: ${rule.title}. ${rule.summary}`] : [];
}

export function buildReportText({
  audience,
  categoryName,
  targets,
  rule,
  platformName,
  extras = {},
}: ReportTextInput): string {
  const facts = [...targetLines(targets), ...occurrenceLines(extras)];
  const blocks =
    audience === 'platform'
      ? [
          [REPORT_TEXT.platformGreeting(platformName ?? ''), REPORT_TEXT.platformIntro],
          facts,
          narrativeLines(extras.narrative),
          ruleLine(rule),
          [REPORT_TEXT.platformRequest],
        ]
      : [
          [REPORT_TEXT.governmentSubject(categoryName), REPORT_TEXT.governmentIntro],
          facts,
          narrativeLines(extras.narrative),
          ruleLine(rule),
          [REPORT_TEXT.governmentRequest],
        ];

  return [...blocks, [...protocolLines(extras.protocol), REPORT_TEXT.signature]]
    .filter((block) => block.length > 0)
    .map((block) => block.join('\n'))
    .join('\n\n');
}

export function mailtoWithReport(url: string, text: string): string {
  if (!url.startsWith('mailto:')) {
    return url;
  }
  const params = new URLSearchParams({ subject: REPORT_TEXT.emailSubject, body: text });
  return `${url}?${params.toString().replace(/\+/g, '%20')}`;
}
