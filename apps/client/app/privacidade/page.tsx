import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/coming-soon';

export const metadata: Metadata = { title: 'Política de privacidade' };

export default function Page() {
  return (
    <ComingSoon title="Política de privacidade" task="Fase 0">
      <p>A política está em revisão jurídica e será publicada antes do piloto, junto com o canal do encarregado de dados.</p>
    </ComingSoon>
  );
}
