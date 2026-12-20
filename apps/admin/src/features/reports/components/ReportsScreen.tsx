'use client';

import { useSearchParams } from 'next/navigation';
import type { AdminProfile } from '@rastro/contracts';
import { parseListParams } from '../lib/params';
import { useReportsQuery } from '../queries';
import { ReportsView } from './ReportsView';

export function ReportsScreen({ admin }: { admin: AdminProfile }) {
  const params = parseListParams(Object.fromEntries(useSearchParams()));
  const { data, isFetching, isError } = useReportsQuery(params);
  return (
    <ReportsView
      admin={admin}
      params={params}
      result={data}
      fetching={isFetching}
      failed={isError && !data}
    />
  );
}
