import { fetchReportStats } from '@/features/reports/api.server';
import { parseStatsPeriod } from '@/features/reports/lib/params';
import { routeJson } from '@/lib/http/route-json';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const days = parseStatsPeriod(Object.fromEntries(new URL(request.url).searchParams));
  return routeJson(() => fetchReportStats(days));
}
