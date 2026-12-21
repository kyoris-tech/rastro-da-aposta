import Link from 'next/link';
import { memo, type CSSProperties } from 'react';
import { CategoryIcon } from '@/components/category/CategoryIcon';
import { categoryReportHref } from '../constants';
import type { HomeCategory } from '../types';

export interface CategoryCardProps {
  category: HomeCategory;
}

function CategoryCardComponent({ category }: CategoryCardProps) {
  return (
    <Link
      href={categoryReportHref(category.slug)}
      style={{ '--tone': `var(--rastro-color-${category.tone})` } as CSSProperties}
      className="flex h-full items-start gap-3 rounded-2xl border border-border bg-surface p-4 sm:gap-4 sm:p-6 text-ink no-underline transition-[background-color,transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:border-transparent hover:text-ink hover:shadow-float hover:ring-2 hover:ring-[color-mix(in_oklab,var(--tone)_55%,transparent)]"
    >
      <CategoryIcon icon={category.icon} tone={category.tone} />
      <span>
        <span className="block text-base font-semibold sm:text-md">{category.name}</span>
        <span className="mt-0.5 block text-sm text-muted sm:mt-1 sm:text-[15px]">
          {category.description}
        </span>
      </span>
    </Link>
  );
}

export const CategoryCard = memo(CategoryCardComponent);
