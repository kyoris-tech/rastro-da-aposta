export type CategoryIconName = 'person' | 'globe' | 'chat' | 'wallet' | 'alert' | 'shield';

export type CategoryTone = 'primary' | 'signal';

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
