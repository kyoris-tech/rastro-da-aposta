import { Fragment, type ReactNode } from 'react';
import { Badge, Container, Eyebrow } from '@rastro/ui';
import type { LegalBlock, LegalDocument } from '@/content/legal/types';

/** Converte `**trecho**` em negrito; o resto fica como texto puro. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={index} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

function Block({ block }: { block: LegalBlock }) {
  if ('p' in block) return <p className="m-0 mt-4">{inline(block.p)}</p>;
  if ('h3' in block) return <h3 className="m-0 mt-8 font-body text-md font-semibold text-ink">{block.h3}</h3>;
  if ('ul' in block)
    return (
      <ul className="m-0 mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-trail">
        {block.ul.map((item) => (
          <li key={item}>{inline(item)}</li>
        ))}
      </ul>
    );
  return (
    // Rolável no celular: precisa receber foco para quem navega pelo teclado.
    <div
      role="region"
      tabIndex={0}
      aria-label={`Tabela: ${block.table.head.join(', ')}`}
      className="mt-5 overflow-x-auto rounded-lg border border-border"
    >
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <thead className="bg-surface-2 text-ink">
          <tr>
            {block.table.head.map((cell) => (
              <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-border align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="px-4 py-3 font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

/** Página de texto legal: título, data da versão, índice fixo ao lado e seções numeradas. */
export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <Container className="pt-36 pb-24 md:pt-44 md:pb-32">
      <header className="max-w-[720px]">
        <Eyebrow className="mb-3">
          Atualizado em <time dateTime={document.updatedAt}>{formatDate(document.updatedAt)}</time>
        </Eyebrow>
        <h1 className="m-0 text-[34px] leading-snug font-bold tracking-tight sm:text-4xl">{document.title}</h1>
        <p className="m-0 mt-4 text-md text-muted">{document.description}</p>
        {document.draft ? (
          <Badge tone="signal" shape="pill" className="mt-6">
            Versão preliminar, em revisão jurídica
          </Badge>
        ) : null}
      </header>

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[240px_minmax(0,720px)] lg:gap-16">
        <nav aria-label="Nesta página" className="lg:sticky lg:top-28 lg:self-start">
          <p className="m-0 mb-3 text-sm font-semibold text-ink">Nesta página</p>
          <ol className="m-0 flex list-none flex-col gap-2 border-l border-border p-0 text-sm">
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-muted no-underline hover:border-primary hover:text-ink">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="min-w-0 text-base leading-relaxed text-muted">
          {document.sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titulo`} className="border-t border-border pt-10 pb-4 first:border-t-0 first:pt-0">
              <h2 id={`${section.id}-titulo`} className="m-0 flex gap-3 text-[22px] leading-snug font-bold tracking-tight text-ink sm:text-2xl">
                <span aria-hidden="true" className="font-mono text-base font-medium text-primary sm:pt-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.title}
              </h2>
              {section.blocks.map((block, blockIndex) => (
                <Block key={blockIndex} block={block} />
              ))}
            </section>
          ))}
        </article>
      </div>
    </Container>
  );
}
