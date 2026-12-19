import Link from 'next/link';
import { ArrowRightIcon, buttonClasses, Container } from '@rastro/ui';
import { hero } from '@/content/home';
import { TrailExample } from './trail-example';

export function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Fundo decorativo: brilho suave da cor da marca e grade de pontos que se apaga nas bordas. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_78%_38%,var(--rastro-color-primary-tint),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(var(--rastro-color-border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]"
      />

      <Container className="grid items-center gap-14 pt-36 pb-24 md:pt-44 md:pb-32 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <h1 className="m-0 mb-6 text-[34px] leading-[1.08] font-bold tracking-tighter sm:text-[44px] lg:text-[50px]">
            {hero.title}
          </h1>
          <p className="m-0 mb-10 max-w-[500px] text-base text-muted sm:text-md">{hero.lead}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/denunciar" className={buttonClasses({ size: 'lg', shape: 'pill', className: 'px-7' })}>
              Fazer uma denúncia
              <ArrowRightIcon size={18} />
            </Link>
            <Link href="/#acompanhar" className={buttonClasses({ variant: 'secondary', size: 'lg', shape: 'pill', className: 'px-7' })}>
              Acompanhar pelo protocolo
            </Link>
          </div>
          <p className="m-0 mt-10 flex max-w-[480px] gap-3 text-sm text-muted">
            <span aria-hidden="true" className="mt-2 size-1.5 flex-none rounded-full bg-trail-end" />
            {hero.rule}
          </p>
        </div>

        <div className="min-w-0 lg:pl-4">
          <TrailExample />
        </div>
      </Container>
    </div>
  );
}
