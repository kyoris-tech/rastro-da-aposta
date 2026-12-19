import { memo } from 'react';
import { REPORT_DETAIL_LABELS } from '../labels';

export interface DetailListProps {
  title: string;
  items: string[];
  mono?: boolean;
}

function DetailListComponent({ title, items, mono = false }: DetailListProps) {
  return (
    <section aria-label={title}>
      <h2 className="m-0 text-sm font-semibold tracking-wide text-muted uppercase">{title}</h2>
      {items.length > 0 ? (
        <ul className="mt-2 mb-0 flex list-none flex-col gap-1.5 p-0">
          {items.map((item) => (
            <li
              key={item}
              className={
                mono ? 'font-mono text-sm [overflow-wrap:anywhere]' : '[overflow-wrap:anywhere]'
              }
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 mb-0 text-muted">{REPORT_DETAIL_LABELS.none}</p>
      )}
    </section>
  );
}

export const DetailList = memo(DetailListComponent);
