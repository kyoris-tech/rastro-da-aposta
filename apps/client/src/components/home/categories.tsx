import Link from 'next/link';
import type { ComponentType } from 'react';
import {
  AlertIcon,
  ChatIcon,
  GlobeIcon,
  IconTile,
  PersonIcon,
  Section,
  SectionHeader,
  ShieldIcon,
  WalletIcon,
  type IconProps,
} from '@rastro/ui';
import { categories, type CategoryIcon } from '@/content/home';

const icons: Record<CategoryIcon, ComponentType<IconProps>> = {
  person: PersonIcon,
  globe: GlobeIcon,
  chat: ChatIcon,
  wallet: WalletIcon,
  alert: AlertIcon,
  shield: ShieldIcon,
};

export function Categories() {
  return (
    <Section id="categorias" aria-labelledby="categorias-titulo">
      <SectionHeader id="categorias-titulo" title={categories.title} lead={categories.lead} />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
        {categories.items.map((category) => {
          const Icon = icons[category.icon];
          return (
            <li key={category.slug}>
              <Link
                href={`/denunciar?categoria=${category.slug}`}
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
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
