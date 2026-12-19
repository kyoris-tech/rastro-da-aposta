import type { Metadata } from 'next';
import { ComingSoonView } from '@/features/coming-soon/components/ComingSoonView';
import { COMING_SOON_PAGES } from '@/features/coming-soon/labels';

const CONTENT = COMING_SOON_PAGES.support;

export const metadata: Metadata = { title: CONTENT.title };

export default function Page() {
  return <ComingSoonView content={CONTENT} />;
}
