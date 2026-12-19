import { Badge, Container, Eyebrow } from '@rastro/ui';
import { journal } from '@/content/home';

export function JournalTeaser() {
  return (
    <section id="jornal" aria-labelledby="jornal-titulo">
      <Container className="pb-24 md:pb-32">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-7 sm:px-12 sm:py-11">
          <div className="min-w-0 flex-[1_1_480px]">
            <Eyebrow tone="signal" className="mb-2.5">
              {journal.eyebrow}
            </Eyebrow>
            <h2 id="jornal-titulo" className="m-0 mb-2 text-2xl font-bold tracking-tight">
              {journal.title}
            </h2>
            <p className="m-0 text-md text-muted">{journal.lead}</p>
          </div>
          <Badge tone="neutral" shape="pill">
            Lançamento depois do piloto
          </Badge>
        </div>
      </Container>
    </section>
  );
}
