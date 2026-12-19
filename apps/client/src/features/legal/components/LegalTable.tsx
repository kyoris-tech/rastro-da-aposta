import { memo } from 'react';
import { LEGAL_LABELS } from '../labels';
import type { LegalTableData } from '../types';

export interface LegalTableProps {
  table: LegalTableData;
}

function LegalTableComponent({ table }: LegalTableProps) {
  return (
    <div
      role="region"
      tabIndex={0}
      aria-label={LEGAL_LABELS.tableRegion(table.head)}
      className="mt-5 overflow-x-auto rounded-lg border border-border"
    >
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <thead className="bg-surface-2 text-ink">
          <tr>
            {table.head.map((cell) => (
              <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-border align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="px-4 py-3 font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const LegalTable = memo(LegalTableComponent);
