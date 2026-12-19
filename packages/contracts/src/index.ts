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
    return (url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password;
  }, 'Informe um link que comece com http:// ou https://');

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

export const TargetsInput = z
  .object({
    profile: z
      .object({
        platform: Platform,
        handle: Handle,
        url: PublicUrl.optional(),
      })
      .optional(),
    links: z.array(PublicUrl).max(10).default([]),
    promoCodes: z.array(PromoCode).max(10).default([]),
    format: OccurrenceFormat,
    observedAt: z.coerce.date().optional(),
  })
  .refine((t) => Boolean(t.profile) || t.links.length > 0 || t.promoCodes.length > 0, {
    message: 'Informe pelo menos o perfil, um link ou um código promocional.',
    path: ['profile'],
  });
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
