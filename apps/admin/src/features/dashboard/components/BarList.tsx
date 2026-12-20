import { DASHBOARD_LABELS } from '../labels';
import { formatNumber } from '../lib/format';

export interface BarListItem {
  key: string;
  label: string;
  count: number;
}

/** Barras horizontais de uma série só: rótulo, barra proporcional ao maior valor e número. */
export function BarList({
  items,
  limit = 5,
  groupRest = true,
}: {
  items: BarListItem[];
  limit?: number;
  groupRest?: boolean;
}) {
  if (items.length === 0) {
    return <p className="m-0 text-sm text-muted">{DASHBOARD_LABELS.empty}</p>;
  }
  const shown = items.slice(0, limit);
  const rest = !groupRest ? 0 : items.slice(limit).reduce((sum, item) => sum + item.count, 0);
  const rows = rest > 0 ? [...shown, { key: 'outros', label: 'Outros', count: rest }] : shown;
  const max = Math.max(...rows.map((item) => item.count), 1);
  return (
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {rows.map((item) => (
        <li
          key={item.key}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-0.5"
        >
          <span className="truncate text-sm" title={item.label}>
            {item.label}
          </span>
          <span className="text-sm font-semibold tabular-nums">{formatNumber(item.count)}</span>
          <span aria-hidden="true" className="col-span-2 h-1.5 rounded-full bg-surface-2">
            <span
              className="block h-full rounded-full bg-primary"
              style={{ width: `${Math.max(2, (item.count / max) * 100)}%` }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}
