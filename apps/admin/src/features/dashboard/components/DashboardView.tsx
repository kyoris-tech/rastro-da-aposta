import { ADMIN_STATS_PERIODS, type AdminProfile, type AdminReportStats } from '@rastro/contracts';
import { FORMAT_LABELS, PLATFORM_NAMES } from '@rastro/report-text';
import { cn } from '@rastro/ui';
import { AdminPageHeader } from '@/components/layout/AdminPageHeader';
import { AdminShell } from '@/components/layout/AdminShell';
import { ClientLink } from '@/components/navigation/ClientLink';
import { STATUS_LABELS } from '@/features/reports/labels';
import { DASHBOARD_LABELS as L } from '../labels';
import { delta, formatNumber, formatTime, percent } from '../lib/format';
import { BarList } from './BarList';
import { DailyChart } from './DailyChart';
import { Panel } from './Panel';
import { StatCard } from './StatCard';

export interface DashboardViewProps {
  admin: AdminProfile;
  stats: AdminReportStats;
  /** Período pedido; enquanto a troca carrega, os números mostrados ainda são do anterior. */
  days?: number;
  fetching?: boolean;
}

function deltaText(current: number, previous: number, days: number): string {
  const change = delta(current, previous);
  switch (change.kind) {
    case 'up':
      return L.kpis.deltaUp(change.pct, days);
    case 'down':
      return L.kpis.deltaDown(change.pct, days);
    case 'new':
      return L.kpis.deltaNew(days);
    default:
      return L.kpis.deltaFlat(days);
  }
}

function PeriodFilter({ current }: { current: number }) {
  return (
    <nav aria-label={L.period} className="flex items-center gap-2">
      <ul className="m-0 flex list-none gap-1 p-0">
        {ADMIN_STATS_PERIODS.map((days) => (
          <li key={days}>
            <ClientLink
              href={days === 30 ? '/painel' : `/painel?dias=${days}`}
              aria-current={days === current ? 'page' : undefined}
              className={cn(
                'inline-flex rounded-full border px-3 py-1 text-sm font-medium no-underline transition-colors',
                days === current
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border bg-surface text-ink hover:border-primary',
              )}
            >
              {L.periodOption(days)}
            </ClientLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function DashboardView({
  admin,
  stats,
  days: requested,
  fetching = false,
}: DashboardViewProps) {
  const { totals, days } = stats;
  return (
    <AdminShell admin={admin} layout="flow">
      <AdminPageHeader
        back={{ href: '/', label: L.back }}
        title={L.title}
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-muted">
              {L.generatedAt(formatTime(stats.generatedAt))}
            </span>
            <PeriodFilter current={requested ?? days} />
          </div>
        }
      />
      <div
        aria-busy={fetching}
        className={cn('grid gap-3 transition-opacity', fetching && 'opacity-60')}
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            label={L.kpis.period(days)}
            value={formatNumber(totals.period)}
            hint={deltaText(totals.period, totals.previousPeriod, days)}
          />
          <StatCard
            label={L.kpis.today}
            value={formatNumber(totals.today)}
            hint={L.kpis.all(totals.all)}
            accent="sky"
          />
          <StatCard
            label={L.kpis.awaiting}
            value={formatNumber(totals.awaitingReview)}
            href={{ url: '/denuncias?status=READY_FOR_REVIEW', label: L.kpis.openQueue }}
            accent="signal"
          />
          <StatCard
            label={L.kpis.withSubmission}
            value={formatNumber(totals.withSubmission)}
            hint={L.kpis.share(percent(totals.withSubmission, totals.period))}
            accent="violet"
          />
        </div>

        <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Panel title={L.daily} className="h-64">
            <DailyChart points={stats.daily} />
          </Panel>
          <Panel title={L.submissions}>
            {stats.submissions.length > 0 ? (
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="text-left text-xs text-muted">
                    <th scope="col" className="pb-1 font-medium">
                      {L.destination}
                    </th>
                    <th scope="col" className="pb-1 text-right font-medium">
                      {L.filed}
                    </th>
                    <th scope="col" className="pb-1 text-right font-medium">
                      {L.withProtocol}
                    </th>
                    <th scope="col" className="pb-1 text-right font-medium">
                      {L.answered}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.submissions.map((row) => (
                    <tr key={row.destination} className="border-t border-border">
                      <th
                        scope="row"
                        title={row.destination}
                        className="max-w-0 truncate py-1 pr-2 text-left font-medium"
                      >
                        {row.destination.split(' — ')[0]}
                      </th>
                      <td className="py-1 text-right tabular-nums">{row.filed}</td>
                      <td className="py-1 text-right tabular-nums">{row.withProtocol}</td>
                      <td className="py-1 text-right tabular-nums">{row.answered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="m-0 text-sm text-muted">{L.emptySubmissions}</p>
            )}
            <h3 className="mt-4 mb-2 text-sm font-semibold tracking-wide text-muted uppercase">
              {L.byStatus}
            </h3>
            <BarList
              items={stats.byStatus.map((item) => ({
                ...item,
                label: STATUS_LABELS[item.key as keyof typeof STATUS_LABELS] ?? item.key,
              }))}
            />
          </Panel>
        </div>

        <div className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Panel title={L.byCategory}>
            <BarList items={stats.byCategory} limit={4} />
          </Panel>
          <Panel title={L.byPlatform}>
            <BarList
              items={stats.byPlatform.map((item) => ({
                ...item,
                label: PLATFORM_NAMES[item.key as keyof typeof PLATFORM_NAMES] ?? item.key,
              }))}
              limit={4}
            />
          </Panel>
          <Panel title={L.byFormat}>
            <BarList
              items={stats.byFormat.map((item) => ({
                ...item,
                label: FORMAT_LABELS[item.key as keyof typeof FORMAT_LABELS] ?? item.key,
              }))}
              limit={4}
            />
          </Panel>
          <Panel title={L.topProfiles}>
            <BarList
              items={stats.topProfiles.map((item) => ({
                key: `${item.platform}:${item.handle}`,
                label: `@${item.handle} · ${PLATFORM_NAMES[item.platform]}`,
                count: item.count,
              }))}
              limit={3}
              groupRest={false}
            />
            <h3 className="mt-3 mb-2 text-sm font-semibold tracking-wide text-muted uppercase">
              {L.topPromoCodes}
            </h3>
            <BarList
              items={stats.topPromoCodes.map((item) => ({
                key: item.code,
                label: item.code,
                count: item.count,
              }))}
              limit={3}
              groupRest={false}
            />
          </Panel>
        </div>
      </div>
    </AdminShell>
  );
}
