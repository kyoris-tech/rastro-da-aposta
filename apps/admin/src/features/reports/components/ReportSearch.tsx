'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@rastro/ui';
import { ClientLink, pushUrl } from '@/components/navigation/ClientLink';
import { REPORTS_LABELS } from '../labels';
import { listHref } from '../lib/params';
import type { ReportListParams } from '../types';

const SEARCH_MIN = 2;

export function ReportSearch({ params }: { params: ReportListParams }) {
  const [value, setValue] = useState(params.q ?? '');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = value.trim();
    pushUrl(listHref({ ...params, q: q.length >= SEARCH_MIN ? q : undefined, page: 1 }));
  }

  return (
    <form
      method="get"
      action="/denuncias"
      role="search"
      onSubmit={onSubmit}
      className="flex items-center gap-1.5"
    >
      <label htmlFor="busca-denuncias" className="sr-only">
        {REPORTS_LABELS.searchLabel}
      </label>
      <input
        id="busca-denuncias"
        name="q"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={REPORTS_LABELS.searchPlaceholder}
        maxLength={64}
        autoComplete="off"
        className="h-9 w-full min-w-0 rounded-full border border-border bg-surface px-3.5 text-sm text-ink hover:border-muted/60 sm:w-72"
      />
      <Button type="submit" size="xs" shape="pill" variant="secondary">
        {REPORTS_LABELS.search}
      </Button>
      {params.q ? (
        <ClientLink
          href={listHref({ ...params, q: undefined, page: 1 })}
          onClick={() => setValue('')}
          className="text-sm font-medium"
        >
          {REPORTS_LABELS.clearSearch}
        </ClientLink>
      ) : null}
    </form>
  );
}
