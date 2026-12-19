import { Card, ThemeToggle, TrailMark } from '@rastro/ui';

const sections = [
  { title: 'Painel', text: 'Denúncias por dia, categoria e plataforma; conversão para protocolo no Fala.BR; gasto de IA.' },
  { title: 'Fila de revisão', text: 'Denúncias para marcar como spam, inválidas ou finalizadas, com motivo registrado.' },
  { title: 'Entidades', text: 'Perfis, domínios e códigos citados, só para uso interno e sem dados pessoais.' },
  { title: 'Pedidos de titulares', text: 'Acesso, correção, exportação e exclusão com prazo e confirmação em duas etapas.' },
  { title: 'Catálogo', text: 'Categorias, destinos, guias e norma vigente, com versão e data de verificação.' },
  { title: 'Auditoria', text: 'Quem fez o quê e quando, sem dados pessoais nos registros.' },
];

export default function AdminHome() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex items-center gap-3">
        <TrailMark size={28} />
        <span className="font-display text-lg font-bold">rastro · painel interno</span>
        <ThemeToggle className="ml-auto" />
      </header>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <li key={section.title}>
            <Card className="h-full">
            <h2 className="font-display text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 mb-0 text-muted">{section.text}</p>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}
