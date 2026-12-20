'use client';

import { useState } from 'react';
import { DASHBOARD_LABELS } from '../labels';
import { formatDay, niceMax } from '../lib/format';

export interface DailyPoint {
  date: string;
  count: number;
}

const HEIGHT = 160;
const GAP_RATIO = 0.25;

export function DailyChart({ points }: { points: DailyPoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(0, ...points.map((point) => point.count)));
  const width = Math.max(points.length * 12, 300);
  const slot = width / Math.max(points.length, 1);
  const barWidth = Math.max(2, slot * (1 - GAP_RATIO));
  const labelEvery = Math.ceil(points.length / 6);
  const activePoint = active === null ? null : points[active];

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] gap-x-2">
        <div
          aria-hidden="true"
          className="flex flex-col justify-between text-right text-[11px] leading-none text-muted tabular-nums"
        >
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div className="relative min-h-24">
          <svg
            viewBox={`0 0 ${width} ${HEIGHT}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
            onMouseLeave={() => setActive(null)}
          >
            {[0, 0.5, 1].map((ratio) => (
              <line
                key={ratio}
                x1={0}
                x2={width}
                y1={HEIGHT * ratio}
                y2={HEIGHT * ratio}
                className="stroke-border"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {points.map((point, index) => {
              const height = point.count === 0 ? 0 : Math.max(2, (point.count / max) * HEIGHT);
              const x = index * slot + (slot - barWidth) / 2;
              return (
                <g key={point.date}>
                  <rect
                    x={x}
                    y={HEIGHT - height}
                    width={barWidth}
                    height={height}
                    rx={Math.min(3, barWidth / 2)}
                    className={active === index ? 'fill-primary-strong' : 'fill-primary'}
                  />
                  <rect
                    x={index * slot}
                    y={0}
                    width={slot}
                    height={HEIGHT}
                    fill="transparent"
                    onMouseEnter={() => setActive(index)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <span />
        <div aria-hidden="true" className="relative mt-1 h-4 text-[11px] text-muted">
          {points.map((point, index) =>
            index % labelEvery === 0 || index === points.length - 1 ? (
              <span
                key={point.date}
                className="absolute -translate-x-1/2 whitespace-nowrap tabular-nums"
                style={{ left: `${((index + 0.5) / points.length) * 100}%` }}
              >
                {formatDay(point.date)}
              </span>
            ) : null,
          )}
        </div>
      </div>
      {activePoint ? (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 m-0 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold shadow-float"
        >
          {DASHBOARD_LABELS.dailyTooltip(formatDay(activePoint.date), activePoint.count)}
        </p>
      ) : null}
      <div className="sr-only">
        <table>
          <caption>{DASHBOARD_LABELS.dailyTable}</caption>
          <thead>
            <tr>
              <th scope="col">{DASHBOARD_LABELS.date}</th>
              <th scope="col">{DASHBOARD_LABELS.count}</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date}>
                <td>{formatDay(point.date)}</td>
                <td>{point.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
