import { memo } from 'react';
import { Section } from '@rastro/ui';
import { HOME_SECTION_IDS } from '../constants';
import { PRIVACY_LABELS } from '../labels';

const TITLE_ID = `${HOME_SECTION_IDS.privacy}-titulo`;

function PrivacyPromiseComponent() {
  return (
    <Section tone="surface" aria-labelledby={TITLE_ID} innerClassName="flex flex-wrap gap-12 lg:gap-20">
      <div className="min-w-0 flex-[1_1_360px]">
        <h2 id={TITLE_ID} className="m-0 mb-3 text-[28px] leading-snug font-bold tracking-tight md:text-3xl">
          {PRIVACY_LABELS.title}
        </h2>
        <p className="m-0 text-base text-muted md:text-md">{PRIVACY_LABELS.lead}</p>
      </div>
      <ul className="m-0 grid min-w-0 flex-[1_1_520px] list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-8 gap-y-8 p-0">
        {PRIVACY_LABELS.items.map((item) => (
          <li key={item.title}>
            <p className="m-0 mb-1 text-md font-semibold">{item.title}</p>
            <p className="m-0 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export const PrivacyPromise = memo(PrivacyPromiseComponent);
