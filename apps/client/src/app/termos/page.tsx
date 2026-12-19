import type { Metadata } from 'next';
import { LegalView } from '@/features/legal/components/LegalView';
import { TERMS_OF_USE } from '@/features/legal/content/terms';

export const metadata: Metadata = {
  title: TERMS_OF_USE.title,
  description: TERMS_OF_USE.description,
};

export default function Page() {
  return <LegalView document={TERMS_OF_USE} />;
}
