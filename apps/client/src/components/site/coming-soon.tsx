import Link from 'next/link';
import type { ReactNode } from 'react';
import { buttonClasses, Container, Eyebrow } from '@rastro/ui';

/** Página provisória para rotas que ainda estão no backlog. */
export function ComingSoon({ title, children, task }: { title: string; children: ReactNode; task: string }) {
  return (
    <Container className="pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="max-w-[640px]">
        <Eyebrow tone="signal" className="mb-3">
          Em construção · {task}
        </Eyebrow>
        <h1 className="m-0 mb-4 text-4xl font-bold tracking-tight">{title}</h1>
        <div className="text-md text-muted [&>p]:m-0 [&>p+p]:mt-3">{children}</div>
        <Link href="/" className={buttonClasses({ variant: 'secondary', className: 'mt-8' })}>
          Voltar para o início
        </Link>
      </div>
    </Container>
  );
}
