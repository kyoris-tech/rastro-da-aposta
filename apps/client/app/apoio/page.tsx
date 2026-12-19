import type { Metadata } from 'next';
import { ComingSoon } from '@/components/site/coming-soon';

export const metadata: Metadata = { title: 'Página de apoio' };

export default function Page() {
  return (
    <ComingSoon title="Página de apoio" task="Sprint 4">
      <p>Se as apostas estão trazendo sofrimento para você ou alguém próximo, ligue 188 (CVV), gratuito e 24 horas. Em breve, esta página reúne serviços de apoio e orientação.</p>
    </ComingSoon>
  );
}
