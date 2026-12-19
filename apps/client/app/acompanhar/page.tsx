import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/coming-soon';

export const metadata: Metadata = { title: 'Acompanhar denúncia' };

export default function Page() {
  return (
    <ComingSoon title="Acompanhar denúncia" task="Sprint 3">
      <p>Em breve você vai poder registrar o protocolo do Fala.BR e atualizar o andamento de cada envio por aqui.</p>
    </ComingSoon>
  );
}
