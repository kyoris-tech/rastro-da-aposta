import { memo } from 'react';
import type { LegalBlock } from '../types';
import { InlineText } from './InlineText';
import { LegalTable } from './LegalTable';

export interface LegalBlockViewProps {
  block: LegalBlock;
}

function LegalBlockViewComponent({ block }: LegalBlockViewProps) {
  if ('p' in block) {
    return (
      <p className="m-0 mt-4">
        <InlineText text={block.p} />
      </p>
    );
  }
  if ('h3' in block) {
    return <h3 className="m-0 mt-8 font-body text-md font-semibold text-ink">{block.h3}</h3>;
  }
  if ('ul' in block) {
    return (
      <ul className="m-0 mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-trail">
        {block.ul.map((item) => (
          <li key={item}>
            <InlineText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return <LegalTable table={block.table} />;
}

export const LegalBlockView = memo(LegalBlockViewComponent);
