import type { Metadata } from 'next';
import { getReportCatalog } from '@/features/report/api.server';
import { ReportView } from '@/features/report/components/ReportView';
import { CATEGORY_QUERY_PARAM } from '@/features/report/constants';
import { REPORT_LABELS } from '@/features/report/labels';
import { getTurnstileSiteKey } from '@/config/env';

export const metadata: Metadata = { title: REPORT_LABELS.title };

export interface ReportPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ReportPage({ searchParams }: ReportPageProps) {
  const [catalog, params] = await Promise.all([getReportCatalog(), searchParams]);
  const requested = params[CATEGORY_QUERY_PARAM];
  const slug = typeof requested === 'string' ? requested : null;
  const initialCategory = catalog?.categories.some((category) => category.slug === slug)
    ? slug
    : null;

  return (
    <ReportView
      catalog={catalog}
      initialCategory={initialCategory}
      turnstileSiteKey={getTurnstileSiteKey()}
    />
  );
}
