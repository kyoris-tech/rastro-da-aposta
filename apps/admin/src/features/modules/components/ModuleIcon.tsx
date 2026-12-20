import { memo, type ComponentType } from 'react';
import {
  BookIcon,
  ChartIcon,
  FileUserIcon,
  HistoryIcon,
  IconTile,
  type IconProps,
  InboxIcon,
  ListCheckIcon,
  TagIcon,
  UsersIcon,
} from '@rastro/ui';
import type { AdminModuleIcon, AdminModuleTone } from '../types';

const ICONS: Record<AdminModuleIcon, ComponentType<IconProps>> = {
  chart: ChartIcon,
  inbox: InboxIcon,
  review: ListCheckIcon,
  tag: TagIcon,
  requests: FileUserIcon,
  book: BookIcon,
  history: HistoryIcon,
  users: UsersIcon,
};

const ICON_SIZE = 18;

export interface ModuleIconProps {
  icon: AdminModuleIcon;
  tone: AdminModuleTone;
}

function ModuleIconComponent({ icon, tone }: ModuleIconProps) {
  const Icon = ICONS[icon];
  return (
    <IconTile tone={tone} size="sm">
      <Icon size={ICON_SIZE} />
    </IconTile>
  );
}

export const ModuleIcon = memo(ModuleIconComponent);
