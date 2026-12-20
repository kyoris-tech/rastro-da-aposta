import { z } from 'zod';

export const Platform = z.enum([
  'INSTAGRAM',
  'TIKTOK',
  'YOUTUBE',
  'KWAI',
  'X',
  'FACEBOOK',
  'TELEGRAM',
  'WHATSAPP',
  'DISCORD',
  'WEB',
  'APP_STORE',
  'OTHER',
]);
export type Platform = z.infer<typeof Platform>;

export const OccurrenceFormat = z.enum([
  'STORY',
  'POST',
  'VIDEO_POST',
  'LIVE',
  'AD',
  'GROUP_OR_CHANNEL',
  'WEBSITE',
  'APP',
  'OTHER',
]);
export type OccurrenceFormat = z.infer<typeof OccurrenceFormat>;

export const SubmissionStatus = z.enum(['NOT_FILED', 'FILED', 'ANSWERED', 'FORWARDED', 'ARCHIVED']);
export type SubmissionStatus = z.infer<typeof SubmissionStatus>;

export const PublicUrl = z
  .string()
  .trim()
  .max(2048)
  .url()
  .refine((value) => {
    const url = new URL(value);
    return (
      (url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password
    );
  }, 'Informe um link que comece com http:// ou https://')
  .transform((value) => {
    const url = new URL(value);
    url.hash = '';
    return url.toString();
  });

export const Handle = z
  .string()
  .trim()
  .min(2)
  .max(100)
  .transform((value) => value.replace(/^@/, ''));

export const PromoCode = z.string().trim().min(2).max(64);

export const CreateReportInput = z.object({
  categorySlug: z.string().trim().min(2).max(64),
  turnstileToken: z.string().min(1),
});
export type CreateReportInput = z.infer<typeof CreateReportInput>;

const TARGET_REQUIRED_MESSAGE = 'Informe pelo menos o perfil, um link ou um código promocional.';

const TargetFields = {
  profile: z
    .object({
      platform: Platform,
      handle: Handle,
      url: PublicUrl.optional(),
    })
    .optional(),
  links: z.array(PublicUrl).max(10).default([]),
  promoCodes: z.array(PromoCode).max(10).default([]),
};

function hasTarget(targets: { profile?: unknown; links: string[]; promoCodes: string[] }): boolean {
  return Boolean(targets.profile) || targets.links.length > 0 || targets.promoCodes.length > 0;
}

export const ReportTargetsInput = z
  .object(TargetFields)
  .refine(hasTarget, { message: TARGET_REQUIRED_MESSAGE, path: ['profile'] });
export type ReportTargetsInput = z.infer<typeof ReportTargetsInput>;

export const TargetsInput = z
  .object({
    ...TargetFields,
    format: OccurrenceFormat,
    observedAt: z.coerce.date().optional(),
  })
  .refine(hasTarget, { message: TARGET_REQUIRED_MESSAGE, path: ['profile'] });
export type TargetsInput = z.infer<typeof TargetsInput>;

export const TrackingSessionInput = z.object({
  protocol: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^RP-[0-9A-Z]{4}-[0-9A-Z]{4}$/, 'Protocolo inválido'),
  accessCode: z.string().trim().min(8).max(64),
});
export type TrackingSessionInput = z.infer<typeof TrackingSessionInput>;

export const UpdateSubmissionInput = z.object({
  protocol: z.string().trim().max(64).optional(),
  status: SubmissionStatus,
  note: z.string().trim().max(1000).optional(),
});
export type UpdateSubmissionInput = z.infer<typeof UpdateSubmissionInput>;

export const HealthResponse = z.object({
  status: z.literal('ok'),
  service: z.string(),
  time: z.string(),
});
export type HealthResponse = z.infer<typeof HealthResponse>;

export const CategoryDestinationResponse = z.object({
  slug: z.string(),
  name: z.string(),
  url: z.string(),
  isPrimary: z.boolean(),
});
export type CategoryDestinationResponse = z.infer<typeof CategoryDestinationResponse>;

export const CategoryResponse = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  destinations: z.array(CategoryDestinationResponse),
});
export type CategoryResponse = z.infer<typeof CategoryResponse>;

export const CategoryListResponse = z.object({
  data: z.array(CategoryResponse),
});
export type CategoryListResponse = z.infer<typeof CategoryListResponse>;

export const LegalRuleResponse = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  sourceUrl: z.string(),
  validFrom: z.string(),
});
export type LegalRuleResponse = z.infer<typeof LegalRuleResponse>;

export const PlatformChannelLink = z.object({
  label: z.string().min(1),
  url: z.string().regex(/^(https:\/\/|mailto:)/),
});
export type PlatformChannelLink = z.infer<typeof PlatformChannelLink>;

export const PlatformChannelResponse = z.object({
  platform: Platform,
  name: z.string(),
  steps: z.array(z.string()),
  links: z.array(PlatformChannelLink),
});
export type PlatformChannelResponse = z.infer<typeof PlatformChannelResponse>;

export const PlatformChannelListResponse = z.object({
  data: z.array(PlatformChannelResponse),
});
export type PlatformChannelListResponse = z.infer<typeof PlatformChannelListResponse>;

export const ReportStatus = z.enum([
  'DRAFT',
  'ANALYZING',
  'READY_FOR_REVIEW',
  'FINALIZED',
  'SPAM',
  'INVALID',
]);
export type ReportStatus = z.infer<typeof ReportStatus>;

export const REPORT_NARRATIVE_MAX = 2000;

export const ObservedDate = z.iso.date().refine((value) => {
  const date = new Date(`${value}T12:00:00Z`);
  const now = Date.now();
  return (
    date.getTime() <= now + 24 * 60 * 60 * 1000 &&
    date.getTime() >= now - 5 * 365 * 24 * 60 * 60 * 1000
  );
}, 'Data fora do intervalo');

/** Hora aproximada (HH:MM, horário de Brasília), sempre junto de uma data. */
export const ObservedTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Hora inválida');

export const REPORT_PROTOCOL_PATTERN = /^RP-[0-9A-Z]{4}-[0-9A-Z]{4}$/;

export const SaveReportDraftInput = z
  .object({
    clientRef: z.uuid(),
    categorySlug: z.string().trim().min(2).max(64),
    targets: ReportTargetsInput,
    narrative: z.string().trim().max(REPORT_NARRATIVE_MAX).optional(),
    format: OccurrenceFormat.optional(),
    observedAt: ObservedDate.optional(),
    observedTime: ObservedTime.optional(),
    confirmed: z.literal(true),
    turnstileToken: z.string().min(1).max(2048).optional(),
  })
  .refine((input) => !input.observedTime || Boolean(input.observedAt), {
    message: 'Informe a data junto com a hora.',
    path: ['observedTime'],
  });
export type SaveReportDraftInput = z.infer<typeof SaveReportDraftInput>;

export const SaveReportDraftResponse = z.object({
  id: z.uuid(),
  status: ReportStatus,
  protocol: z.string().regex(REPORT_PROTOCOL_PATTERN),
  accessCode: z.string().optional(),
  trackingToken: z.string().min(32),
  trackingExpiresAt: z.string(),
});

export const ReportRegistrationResult = z.object({
  protocol: z.string().regex(REPORT_PROTOCOL_PATTERN),
  accessCode: z.string().optional(),
});
export type ReportRegistrationResult = z.infer<typeof ReportRegistrationResult>;
export type SaveReportDraftResponse = z.infer<typeof SaveReportDraftResponse>;

export const ADMIN_PAGE_SIZES = [10, 20, 50] as const;
export const ADMIN_DEFAULT_PAGE_SIZE = 20;

export const AdminReportListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce
    .number()
    .int()
    .refine((value) => (ADMIN_PAGE_SIZES as readonly number[]).includes(value))
    .default(ADMIN_DEFAULT_PAGE_SIZE),
  status: ReportStatus.optional(),
  q: z.string().trim().min(2).max(64).optional(),
});
export type AdminReportListQuery = z.infer<typeof AdminReportListQuery>;

const AdminReportProfile = z.object({
  platform: Platform,
  handle: z.string(),
  url: z.string().nullable(),
});

export const AdminReportSummary = z.object({
  id: z.uuid(),
  protocol: z.string().nullable(),
  status: ReportStatus,
  categoryName: z.string(),
  profile: AdminReportProfile.nullable(),
  linkCount: z.number().int(),
  promoCodeCount: z.number().int(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type AdminReportSummary = z.infer<typeof AdminReportSummary>;

export const AdminReportListResponse = z.object({
  data: z.array(AdminReportSummary),
  page: z.number().int(),
  pageSize: z.number().int(),
  total: z.number().int(),
});
export type AdminReportListResponse = z.infer<typeof AdminReportListResponse>;

export const AdminReportDetail = z.object({
  id: z.uuid(),
  status: ReportStatus,
  category: z.object({ slug: z.string(), name: z.string() }),
  profile: AdminReportProfile.nullable(),
  links: z.array(z.string()),
  promoCodes: z.array(z.string()),
  narrative: z.string().nullable(),
  protocol: z.string().nullable(),
  format: OccurrenceFormat.nullable(),
  observedAt: z.string().nullable(),
  observedTime: z.string().nullable(),
  submissions: z.array(z.lazy(() => AdminReportSubmission)),
  legalRule: z.lazy(() => LegalRuleResponse).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type AdminReportDetail = z.infer<typeof AdminReportDetail>;

export const AdminRole = z.enum(['ADMIN', 'ANALYST', 'AUDITOR']);
export type AdminRole = z.infer<typeof AdminRole>;

export const AdminUserStatus = z.enum(['pending', 'active', 'disabled']);
export type AdminUserStatus = z.infer<typeof AdminUserStatus>;

export const AdminUsername = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9._-]{3,32}$/);

export const AdminPassword = z.string().min(12).max(128);

export const TotpCode = z
  .string()
  .trim()
  .transform((value) => value.replace(/\s+/g, ''))
  .pipe(z.string().regex(/^\d{6}$/));

export const AdminLoginInput = z.object({
  username: AdminUsername,
  password: z.string().min(1).max(128),
  code: TotpCode,
});
export type AdminLoginInput = z.infer<typeof AdminLoginInput>;

export const AdminProfile = z.object({
  id: z.uuid(),
  username: z.string(),
  displayName: z.string(),
  role: AdminRole,
});
export type AdminProfile = z.infer<typeof AdminProfile>;

export const AdminSessionResponse = z.object({
  token: z.string().min(32),
  expiresAt: z.string(),
  user: AdminProfile,
});
export type AdminSessionResponse = z.infer<typeof AdminSessionResponse>;

export const AdminPasswordTicket = z.string().regex(/^[A-Za-z0-9_-]{43}$/);

export const AdminLoginResponse = z.discriminatedUnion('status', [
  AdminSessionResponse.extend({ status: z.literal('signed_in') }),
  z.object({ status: z.literal('password_change_required'), ticket: AdminPasswordTicket }),
]);
export type AdminLoginResponse = z.infer<typeof AdminLoginResponse>;

export const AdminForcedPasswordInput = z.object({
  ticket: AdminPasswordTicket,
  password: AdminPassword,
});
export type AdminForcedPasswordInput = z.infer<typeof AdminForcedPasswordInput>;

export const AdminChangePasswordInput = z.object({
  currentPassword: z.string().min(1).max(128),
  password: AdminPassword,
  code: TotpCode,
});
export type AdminChangePasswordInput = z.infer<typeof AdminChangePasswordInput>;

export const AdminDisplayName = z.string().trim().min(2).max(80);

export const UpdateAdminProfileInput = z.object({ displayName: AdminDisplayName });
export type UpdateAdminProfileInput = z.infer<typeof UpdateAdminProfileInput>;

export const AdminActivationToken = z.string().regex(/^[A-Za-z0-9_-]{43}$/);

export const AdminActivationInfo = z.object({
  username: z.string(),
  displayName: z.string(),
  otpauthUri: z.string().startsWith('otpauth://totp/'),
  secret: z.string(),
});
export type AdminActivationInfo = z.infer<typeof AdminActivationInfo>;

export const AdminActivateInput = z.object({
  token: AdminActivationToken,
  password: AdminPassword,
  code: TotpCode,
});
export type AdminActivateInput = z.infer<typeof AdminActivateInput>;

export const AdminUserSummary = AdminProfile.extend({
  status: AdminUserStatus,
  mustChangePassword: z.boolean(),
  lastLoginAt: z.string().nullable(),
  createdAt: z.string(),
});
export type AdminUserSummary = z.infer<typeof AdminUserSummary>;

export const AdminUserListResponse = z.object({ data: z.array(AdminUserSummary) });
export type AdminUserListResponse = z.infer<typeof AdminUserListResponse>;

export const CreateAdminUserInput = z.object({
  username: AdminUsername,
  displayName: AdminDisplayName,
  role: AdminRole,
});
export type CreateAdminUserInput = z.infer<typeof CreateAdminUserInput>;

export const UpdateAdminUserInput = z
  .object({
    role: AdminRole.optional(),
    active: z.boolean().optional(),
    displayName: AdminDisplayName.optional(),
  })
  .refine(
    (value) =>
      value.role !== undefined || value.active !== undefined || value.displayName !== undefined,
  );
export type UpdateAdminUserInput = z.infer<typeof UpdateAdminUserInput>;

export const AdminInviteResponse = z.object({
  user: AdminUserSummary,
  activationUrl: z.url(),
  expiresAt: z.string(),
});
export type AdminInviteResponse = z.infer<typeof AdminInviteResponse>;

export const ADMIN_SESSION_HEADER = 'x-rastro-admin-session';

export const TRACKING_SESSION_HEADER = 'x-rastro-tracking-session';

export const TrackingSessionResponse = z.object({
  token: z.string().min(32),
  expiresAt: z.string(),
});
export type TrackingSessionResponse = z.infer<typeof TrackingSessionResponse>;

export const DestinationSlug = z.string().regex(/^[a-z0-9-]{2,64}$/);

export const TrackingSubmission = z.object({
  protocol: z.string().nullable(),
  status: SubmissionStatus,
  filedAt: z.string().nullable(),
  updatedAt: z.string(),
});
export type TrackingSubmission = z.infer<typeof TrackingSubmission>;

export const TrackingDestination = z.object({
  slug: z.string(),
  name: z.string(),
  kind: z.string(),
  url: z.string(),
  submission: TrackingSubmission.nullable(),
});
export type TrackingDestination = z.infer<typeof TrackingDestination>;

export const TrackingReportResponse = z.object({
  protocol: z.string(),
  categoryName: z.string(),
  createdAt: z.string(),
  format: OccurrenceFormat.nullable(),
  observedAt: z.string().nullable(),
  observedTime: z.string().nullable(),
  profile: z.object({ platform: Platform, handle: z.string() }).nullable(),
  links: z.array(z.string()),
  promoCodes: z.array(z.string()),
  narrative: z.string().nullable(),
  destinations: z.array(TrackingDestination),
});
export type TrackingReportResponse = z.infer<typeof TrackingReportResponse>;

export const AdminReportSubmission = z.object({
  destinationName: z.string(),
  protocol: z.string().nullable(),
  status: SubmissionStatus,
  filedAt: z.string().nullable(),
});
export type AdminReportSubmission = z.infer<typeof AdminReportSubmission>;

export const ADMIN_STATS_PERIODS = [7, 30, 90] as const;

export const AdminReportStatsQuery = z.object({
  days: z.coerce
    .number()
    .int()
    .refine((value) => (ADMIN_STATS_PERIODS as readonly number[]).includes(value))
    .default(30),
});
export type AdminReportStatsQuery = z.infer<typeof AdminReportStatsQuery>;

const StatsCount = z.object({ key: z.string(), label: z.string(), count: z.number().int() });
export type StatsCount = z.infer<typeof StatsCount>;

export const AdminReportStats = z.object({
  days: z.number().int(),
  generatedAt: z.string(),
  totals: z.object({
    all: z.number().int(),
    period: z.number().int(),
    previousPeriod: z.number().int(),
    today: z.number().int(),
    awaitingReview: z.number().int(),
    withSubmission: z.number().int(),
  }),
  daily: z.array(z.object({ date: z.string(), count: z.number().int() })),
  byStatus: z.array(StatsCount),
  byCategory: z.array(StatsCount),
  byPlatform: z.array(StatsCount),
  byFormat: z.array(StatsCount),
  submissions: z.array(
    z.object({
      destination: z.string(),
      filed: z.number().int(),
      answered: z.number().int(),
      withProtocol: z.number().int(),
    }),
  ),
  topProfiles: z.array(
    z.object({ platform: Platform, handle: z.string(), count: z.number().int() }),
  ),
  topPromoCodes: z.array(z.object({ code: z.string(), count: z.number().int() })),
});
export type AdminReportStats = z.infer<typeof AdminReportStats>;

/* ---------- Rascunho da denúncia (continuar depois de recarregar) ---------- */

export const DRAFT_TOKEN_HEADER = 'x-rastro-draft';
export const DRAFT_TTL_SECONDS = 24 * 60 * 60;
export const DraftToken = z.string().regex(/^[A-Za-z0-9_-]{43,128}$/);

export const ReportDraftStep = z.enum(['category', 'not-gambling', 'targets', 'review', 'send']);

const DraftText = (max: number) => z.string().max(max);

/** O que a pessoa está digitando na etapa de perfil/links/códigos, ainda sem validar. */
export const DraftTargetsForm = z.object({
  platform: Platform.nullable(),
  handle: DraftText(100),
  profileUrl: DraftText(2048),
  links: z.array(DraftText(2048)).max(10),
  promoCodes: z.array(DraftText(64)).max(10),
});
export type DraftTargetsForm = z.infer<typeof DraftTargetsForm>;

export const ReportDraftState = z.object({
  clientRef: z.uuid(),
  step: ReportDraftStep,
  categorySlug: z.string().max(64).nullable(),
  targetsForm: DraftTargetsForm.nullable(),
  targets: ReportTargetsInput.nullable(),
  narrative: DraftText(REPORT_NARRATIVE_MAX),
  details: z.object({
    format: OccurrenceFormat.nullable(),
    observedAt: z.union([z.iso.date(), z.literal('')]),
    observedTime: z.union([ObservedTime, z.literal('')]),
  }),
  /** Só o protocolo: o código de acesso nunca entra no rascunho. */
  protocol: z.string().regex(REPORT_PROTOCOL_PATTERN).nullable(),
});
export type ReportDraftState = z.infer<typeof ReportDraftState>;

export const ReportDraftResponse = z.object({
  draft: ReportDraftState,
  expiresAt: z.string(),
});
export type ReportDraftResponse = z.infer<typeof ReportDraftResponse>;
