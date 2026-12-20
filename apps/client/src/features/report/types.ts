import type {
  CategoryResponse,
  LegalRuleResponse,
  OccurrenceFormat,
  Platform,
  PlatformChannelResponse,
  ReportRegistrationResult,
  ReportTargetsInput,
} from '@rastro/contracts';

export type ReportStep = 'category' | 'not-gambling' | 'targets' | 'review' | 'send';

export interface ReportCatalog {
  categories: CategoryResponse[];
  rule: LegalRuleResponse | null;
  channels: PlatformChannelResponse[];
}

export type { ReportAudience, ReportTextExtras } from '@rastro/report-text';

export type CopyStatus = 'idle' | 'copied' | 'error';

export type RegistrationStatus =
  'idle' | 'verifying' | 'saving' | 'rate-limited' | 'check-unavailable' | 'error';

export type SaveOutcome =
  | { kind: 'saved'; registration: ReportRegistrationResult }
  | { kind: 'human-check-failed' | 'rate-limited' | 'error' };

export interface OccurrenceDetails {
  format: OccurrenceFormat | null;
  observedAt: string;
}

export interface TargetsFormValues {
  platform: Platform | null;
  handle: string;
  profileUrl: string;
  links: string[];
  promoCodes: string[];
}

export type TargetsFieldErrors = Record<string, string>;

export type TargetsValidation =
  { ok: true; data: ReportTargetsInput } | { ok: false; errors: TargetsFieldErrors };

export interface ReportWizardState {
  step: ReportStep;
  categorySlug: string | null;
  targets: ReportTargetsInput | null;
  narrative: string;
  details: OccurrenceDetails;
  registration: ReportRegistrationResult | null;
}
