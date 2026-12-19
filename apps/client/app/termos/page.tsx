import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/legal-page';
import { termsOfUse } from '@/content/legal/terms';

export const metadata: Metadata = { title: termsOfUse.title, description: termsOfUse.description };

export default function Page() {
  return <LegalPage document={termsOfUse} />;
}
