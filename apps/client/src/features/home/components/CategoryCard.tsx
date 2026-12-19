import Link from 'next/link';
import { memo, type ComponentType } from 'react';
import {
  AlertIcon,
  ChatIcon,
  GlobeIcon,
  IconTile,
  PersonIcon,
  ShieldIcon,
  WalletIcon,
  type IconProps,
} from '@rastro/ui';
import { categoryReportHref } from '../constants';
import type { CategoryIconName, HomeCategory } from '../types';

const CATEGORY_ICONS: Record<CategoryIconName, ComponentType<IconProps>> = {
  person: PersonIcon,
  globe: GlobeIcon,
  chat: ChatIcon,
  wallet: WalletIcon,
  alert: AlertIcon,
  shield: ShieldIcon,
};

export interface CategoryCardProps {
  category: HomeCategory;
}

function CategoryCardComponent({ category }: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.icon];

  return (
    <Link
      href={categoryReportHref(category.slug)}
      className="flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-6 text-ink no-underline transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
    >
      <IconTile tone={category.tone}>
        <Icon />
      </IconTile>
      <span>
        <span className="block text-md font-semibold">{category.name}</span>
        <span className="mt-1 block text-[15px] text-muted">{category.description}</span>
      </span>
    </Link>
  );
}

export const CategoryCard = memo(CategoryCardComponent);
