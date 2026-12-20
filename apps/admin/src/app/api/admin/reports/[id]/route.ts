import { fetchReport } from '@/features/reports/api.server';
import { isReportId } from '@/features/reports/lib/params';
import { routeJson } from '@/lib/http/route-json';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return routeJson(() => (isReportId(id) ? fetchReport(id) : Promise.resolve(null)));
}
