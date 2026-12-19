import type { LegalRuleResponse, ReportTargetsInput } from '@rastro/contracts';
import { platformLabel } from '../constants';
import { REPORT_TEXT } from '../labels';
import type { ReportAudience } from '../types';

export interface ReportTextInput {
  audience: ReportAudience;
  categoryName: string;
  targets: ReportTargetsInput;
  rule: LegalRuleResponse | null;
  platformName?: string;
}

function targetLines(targets: ReportTargetsInput): string[] {
  const lines: string[] = [];
  if (targets.profile) {
    const url = targets.profile.url ? ` — ${targets.profile.url}` : '';
    lines.push(
      `${REPORT_TEXT.profile}: @${targets.profile.handle} (${platformLabel(targets.profile.platform)})${url}`,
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

function ruleLine(rule: LegalRuleResponse | null): string[] {
  return rule ? [`${REPORT_TEXT.legalBasis}: ${rule.title}. ${rule.summary}`] : [];
}

export function buildReportText({
  audience,
  categoryName,
  targets,
  rule,
  platformName,
}: ReportTextInput): string {
  const blocks =
    audience === 'platform'
      ? [
          [REPORT_TEXT.platformGreeting(platformName ?? ''), REPORT_TEXT.platformIntro],
          targetLines(targets),
          ruleLine(rule),
          [REPORT_TEXT.platformRequest],
        ]
      : [
          [REPORT_TEXT.governmentSubject(categoryName), REPORT_TEXT.governmentIntro],
          targetLines(targets),
          ruleLine(rule),
          [REPORT_TEXT.governmentRequest],
        ];

  return [...blocks, [REPORT_TEXT.signature]]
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
