import { Badge, Card, Eyebrow, TrailHighlight, TrailSteps } from '@rastro/ui';
import { trailExample } from '@/content/home';

/** Ilustração do caminho de um link de aposta. É decorativa para leitores de tela, que recebem a descrição. */
export function TrailExample() {
  return (
    <figure className="relative m-0">
      <Card className="rounded-2xl p-6 shadow-[0_30px_70px_-30px_rgb(15_22_38/0.28)] sm:p-8">
        <Eyebrow className="mb-5">{trailExample.eyebrow}</Eyebrow>
        <div aria-hidden="true">
          <TrailSteps
            steps={[
              { label: 'Publicação', value: 'Story de @perfil.exemplo no Instagram', dot: 'start' },
              { label: 'Link encurtado', value: 'encurta.exemplo/b0nus', mono: true },
              {
                label: 'Site de afiliado',
                value: (
                  <>
                    promo-exemplo.net/?<TrailHighlight>ref=abc123</TrailHighlight>
                  </>
                ),
                mono: true,
              },
              { label: 'Destino final', value: 'casa-exemplo.bet', mono: true, dot: 'end' },
            ]}
          />
          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4.5">
            <Badge tone="primary">Código: {trailExample.code}</Badge>
            <Badge tone="neutral">{trailExample.evidence}</Badge>
          </div>
        </div>
      </Card>
      <p
        aria-hidden="true"
        className="absolute -top-4 right-6 m-0 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-[0_12px_28px_-14px_rgb(15_22_38/0.35)] sm:right-8"
      >
        <span className="size-2 rounded-full bg-primary" />
        Pronto para o Fala.BR
      </p>
      <figcaption className="sr-only">{trailExample.description}</figcaption>
    </figure>
  );
}
