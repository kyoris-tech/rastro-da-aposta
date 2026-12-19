import Link from 'next/link';
import { Container, TrailMark } from '@rastro/ui';
import { footerColumns } from '@/content/navigation';

/** Rodapé escuro no padrão dos sites da Kyoris: assinatura à esquerda, links à direita, créditos embaixo. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-inverse-bg py-14 text-inverse-muted md:py-16">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="m-0 flex items-center gap-2.5 text-sm font-semibold text-inverse-ink">
              <TrailMark size={22} />© {year} Rastro da Aposta
            </p>
            <p className="m-0 mt-2 text-sm">
              Iniciativa independente da Kyoris Tech. Não é canal oficial do governo e não substitui o Fala.BR.
            </p>
          </div>

          <nav aria-label="Rodapé" className="flex gap-12 sm:gap-16">
            {footerColumns.map((column) => (
              <ul key={column[0]!.href} className="m-0 flex list-none flex-col gap-3 p-0">
                {column.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-inverse-muted no-underline transition-colors duration-300 hover:text-inverse-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <div className="my-8 border-t border-inverse-border" />

        <div className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>
            Precisa de apoio emocional? Ligue{' '}
            <a href="tel:188" className="font-semibold text-inverse-ink hover:text-inverse-ink">
              188 (CVV)
            </a>
            , gratuito e 24 horas.
          </span>
          <span>
            Desenvolvido pela{' '}
            <a
              href="https://kyoristech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-inverse-ink hover:text-inverse-ink"
            >
              Kyoris Tech
            </a>
          </span>
        </div>
      </Container>
    </footer>
  );
}
