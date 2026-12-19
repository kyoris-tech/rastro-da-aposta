import type { CategoryIconName, CategoryTone } from '@/components/category/category-visuals';

export interface HomeCategory {
  slug: string;
  name: string;
  description: string;
  icon: CategoryIconName;
  tone: CategoryTone;
}

export interface TitledText {
  title: string;
  text: string;
}
