import { memo } from 'react';
import { Section, SectionHeader } from '@rastro/ui';
import { HOME_SECTION_IDS } from '../constants';
import { CATEGORIES_LABELS } from '../labels';
import { CategoryCard } from './CategoryCard';

const TITLE_ID = `${HOME_SECTION_IDS.categories}-titulo`;

function CategoriesComponent() {
  return (
    <Section id={HOME_SECTION_IDS.categories} aria-labelledby={TITLE_ID}>
      <SectionHeader
        className="reveal"
        id={TITLE_ID}
        title={CATEGORIES_LABELS.title}
        lead={CATEGORIES_LABELS.lead}
      />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
        {CATEGORIES_LABELS.items.map((category) => (
          <li key={category.slug} className="reveal">
            <CategoryCard category={category} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export const Categories = memo(CategoriesComponent);
