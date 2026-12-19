import type {
  CategoryResponse,
  LegalRuleResponse,
  Platform,
  PlatformChannelResponse,
  ReportTargetsInput,
} from '@rastro/contracts';

export type ReportStep = 'category' | 'not-gambling' | 'targets' | 'review';

export interface ReportCatalog {
  categories: CategoryResponse[];
  rule: LegalRuleResponse | null;
  channels: PlatformChannelResponse[];
}

export type ReportAudience = 'platform' | 'government';

export type CopyStatus = 'idle' | 'copied' | 'error';

export type RegistrationStatus = 'verifying' | 'saving' | 'saved' | 'rate-limited' | 'error';

export type SaveOutcome = 'saved' | 'human-check-failed' | 'rate-limited' | 'error';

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
}
