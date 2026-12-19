import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/coming-soon';

export const metadata: Metadata = { title: 'Termos de uso' };

export default function Page() {
  return (
    <ComingSoon title="Termos de uso" task="Fase 0">
      <p>Os termos estão em revisão jurídica e serão publicados antes do piloto.</p>
    </ComingSoon>
  );
}
