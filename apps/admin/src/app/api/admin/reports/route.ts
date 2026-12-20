import { fetchReports } from '@/features/reports/api.server';
import { parseListParams } from '@/features/reports/lib/params';
import { routeJson } from '@/lib/http/route-json';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const params = parseListParams(Object.fromEntries(new URL(request.url).searchParams));
  return routeJson(() => fetchReports(params));
}
