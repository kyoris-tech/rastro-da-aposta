import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/coming-soon';

export const metadata: Metadata = { title: 'Fazer uma denúncia' };

export default function Page() {
  return (
    <ComingSoon title="Fazer uma denúncia" task="Sprint 1">
      <p>O formulário guiado está sendo construído: categoria, perfil, link, código promocional e prints, com o texto pronto para o Fala.BR.</p>
    </ComingSoon>
  );
}
