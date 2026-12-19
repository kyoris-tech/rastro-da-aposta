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
import type { CategoryIconName, CategoryTone } from './category-visuals';

const CATEGORY_ICONS: Record<CategoryIconName, ComponentType<IconProps>> = {
  person: PersonIcon,
  globe: GlobeIcon,
  chat: ChatIcon,
  wallet: WalletIcon,
  alert: AlertIcon,
  shield: ShieldIcon,
};

export interface CategoryIconProps {
  icon: CategoryIconName;
  tone: CategoryTone;
}

function CategoryIconComponent({ icon, tone }: CategoryIconProps) {
  const Icon = CATEGORY_ICONS[icon];
  return (
    <IconTile tone={tone}>
      <Icon />
    </IconTile>
  );
}

export const CategoryIcon = memo(CategoryIconComponent);
