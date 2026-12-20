# Rastro da Aposta

> Antes de desenvolver, leia [docs/ARQUITETURA.md](docs/ARQUITETURA.md): arquitetura e regras do front e do back.

Plataforma gratuita da Kyoris Tech para montar denúncias sobre publicidade de apostas e encaminhá-las ao Fala.BR e aos canais certos, com acompanhamento por protocolo.

## Estrutura

```
apps/
  client   Next.js 16 · site público + BFF (porta 3000) → Vercel
  admin    Next.js 16 · painel interno + BFF (porta 3001) → Vercel, atrás do Cloudflare Access
packages/
  ui         tokens claro/escuro e componentes
  contracts  esquemas Zod usados pelos BFFs
  security   assinatura HMAC BFF → API
  config     tsconfig e ESLint
```

A API NestJS, o worker, o Prisma e o docker-compose ficam no repositório **`rastro-da-aposta-api`**, ao lado deste.

Regra de ouro: o Next.js não tem lógica de negócio nem acesso ao banco. O navegador fala só com o BFF; o BFF assina cada chamada com HMAC (timestamp, nonce e hash do corpo); a API recusa tudo que não vier assinado.

`packages/security` e `packages/contracts` têm cópia na API (`src/security/hmac.ts` e `src/contracts`). Ao mudar um lado, mude o outro. O teste "vetor de teste compartilhado" é igual nos dois repositórios e quebra se a assinatura divergir.

## Rodando localmente

Requisitos: Node 22, pnpm 10 (`corepack enable`) e a API rodando (veja o README de `rastro-da-aposta-api`).

```bash
pnpm install
cp apps/client/.env.example apps/client/.env.local
cp apps/admin/.env.example apps/admin/.env.local
pnpm dev
```

`BFF_HMAC_SECRET` do client precisa ser igual a `HMAC_SECRET_CLIENT` da API, e o do admin igual a `HMAC_SECRET_ADMIN`.

Teste a ligação: `http://localhost:3000/api/bff/ping` deve responder `{"status":"ok"}`.

## Comandos

| Comando                                      | O que faz                             |
| -------------------------------------------- | ------------------------------------- |
| `pnpm dev`                                   | sobe client e admin                   |
| `pnpm build`                                 | build de tudo, com cache do Turborepo |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` | verificações                          |

## Design system (`@rastro/ui`)

- **Tokens**: a fonte única fica em `packages/ui/src/tokens` (cores claro/escuro, tipografia, raios, layout, movimento). `pnpm --filter @rastro/ui tokens` gera `src/styles/tokens.css` (variáveis `--rastro-*`) e `src/styles/theme.css` (utilidades do Tailwind: `bg-surface`, `text-muted`, `font-display`…). Um teste falha se o CSS ficar desatualizado ou se algum par de texto e fundo cair abaixo de 4,5:1.
- **Componentes**: `Button`/`buttonClasses`, `Container`, `Section`, `SectionHeader`, `Card`, `StepCard`, `IconTile`, `Badge`, `Eyebrow`, `TextField`, `Logo`, `TrailMark`, `TrailSteps`, ícones e `ThemeToggle`.
- **Nos apps**: `globals.css` importa `tailwindcss`, `@rastro/ui/tokens.css`, `@rastro/ui/theme.css` e `@rastro/ui/base.css`. As fontes vêm do `@fontsource` (servidas pelo próprio site).

## Pendências do scaffold

- Telas seguem o plano de sprints no Jira (projeto SCRUM).
