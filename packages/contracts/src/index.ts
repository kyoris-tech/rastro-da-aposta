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
  accessCode: z.string().min(8).max(64),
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

export const SaveReportDraftInput = z.object({
  clientRef: z.uuid(),
  categorySlug: z.string().trim().min(2).max(64),
  targets: ReportTargetsInput,
  turnstileToken: z.string().min(1).max(2048).optional(),
});
export type SaveReportDraftInput = z.infer<typeof SaveReportDraftInput>;

export const SaveReportDraftResponse = z.object({
  id: z.uuid(),
  status: ReportStatus,
});
export type SaveReportDraftResponse = z.infer<typeof SaveReportDraftResponse>;

export const AdminReportListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  status: ReportStatus.optional(),
});
export type AdminReportListQuery = z.infer<typeof AdminReportListQuery>;

const AdminReportProfile = z.object({
  platform: Platform,
  handle: z.string(),
  url: z.string().nullable(),
});

export const AdminReportSummary = z.object({
  id: z.uuid(),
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
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type AdminReportDetail = z.infer<typeof AdminReportDetail>;
