import type { Metadata } from 'next';
import { LegalView } from '@/features/legal/components/LegalView';
import { PRIVACY_POLICY } from '@/features/legal/content/privacy';

export const metadata: Metadata = {
  title: PRIVACY_POLICY.title,
  description: PRIVACY_POLICY.description,
};

export default function Page() {
  return <LegalView document={PRIVACY_POLICY} />;
}
