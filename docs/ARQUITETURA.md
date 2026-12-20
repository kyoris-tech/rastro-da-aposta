# Rastro da Aposta — Arquitetura e regras de desenvolvimento

Guia para quem vai desenvolver no sistema. Vale para os dois repositórios:

| Repositório            | O que tem                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `rastro-da-aposta`     | Monorepo do front: site público (`apps/client`), painel interno (`apps/admin`) e pacotes compartilhados |
| `rastro-da-aposta-api` | API NestJS, worker de filas, banco (Prisma) e CLI de administração                                      |

Este arquivo existe igual nos dois repositórios (`docs/ARQUITETURA.md`). Ao mudar uma regra, atualize os dois.

> **Regra zero:** na dúvida entre "mais rápido" e "mais seguro/mais simples de manter", escolha o segundo. O sistema recebe denúncias de cidadãos e expõe um painel na internet aberta.

---

## 1. Visão geral

O Rastro da Aposta é uma central onde qualquer pessoa denuncia publicidade de apostas (bets, cassino online, "tigrinho" e afins). A pessoa:

1. escolhe o que viu (categoria);
2. informa perfil, links e códigos promocionais;
3. revisa, completa (formato, data, relato) e confirma — só aqui a denúncia é gravada e recebe um **protocolo `RP-XXXX-XXXX`** e um **código de acesso**;
4. recebe textos prontos e links diretos para a plataforma e para o órgão público (ex.: Fala.BR). **O envio é feito pela própria pessoa no canal oficial** — o sistema não automatiza formulários de terceiros;
5. volta em **Acompanhar** com protocolo + código para informar o protocolo que o órgão deu e a situação.

A equipe usa o **painel interno** para revisar denúncias, ver o texto gerado, acompanhar números (dashboard) e gerenciar usuários.

### Desenho

```
Navegador ──► apps/client (Next.js) ──┐   HMAC (chave "client")
                 BFF em /api/bff/*     │
                                       ├──► API NestJS (/v1) ──► PostgreSQL (Prisma)
Navegador ──► apps/admin  (Next.js) ──┘   HMAC (chave "admin")      └──► Redis (rate limit, nonces,
                 rotas em /api/admin/*                                    sessões, filas BullMQ)
                                                     Worker (BullMQ) ─┘
```

- O **navegador nunca fala com a API**. Ele fala só com o servidor do próprio app Next (BFF), que assina cada chamada.
- Os apps Next **não têm acesso ao banco** nem regra de negócio. Validam a entrada, assinam, repassam e devolvem.
- A **API é a única dona dos dados e das regras**.

### Stack

| Camada   | Tecnologias                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------- |
| Front    | Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, Zod 4, TanStack Query (admin), Vitest + Testing Library |
| Monorepo | pnpm 10, Turborepo, Node ≥ 22                                                                                          |
| Back     | NestJS, Prisma 7 (adapter `pg`), PostgreSQL 17, Redis 7 (ioredis), BullMQ, Helmet, Vitest                              |
| Infra    | Vercel (front), Railway (API, worker, Postgres, Redis), Cloudflare (DNS, Turnstile; WAF/Access planejado)              |

---

## 2. Rodando localmente

### API (`rastro-da-aposta-api`)

```bash
docker compose up -d          # Postgres na 5434 e Redis na 6379
cp .env.example .env          # gere os segredos com: openssl rand -hex 32
pnpm install
pnpm db:push                  # aplica o schema (ou db:migrate quando houver migrations)
pnpm db:seed                  # categorias, destinos, canais e regra vigente
pnpm dev                      # API em http://localhost:4000/v1
pnpm admin:create <usuario> "Nome"   # primeiro administrador (gera link de ativação)
```

### Front (`rastro-da-aposta`)

```bash
pnpm install
cp apps/client/.env.example apps/client/.env.local
cp apps/admin/.env.example  apps/admin/.env.local
pnpm dev            # client em :3000 e admin em :3001 (ou dev:client / dev:admin)
```

Pares de segredos que precisam bater:

| Front                                                                  | API                                                               |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `apps/client` `BFF_HMAC_SECRET`                                        | `HMAC_SECRET_CLIENT`                                              |
| `apps/admin` `BFF_HMAC_SECRET`                                         | `HMAC_SECRET_ADMIN`                                               |
| `apps/client` `TURNSTILE_SITE_KEY` (`1x00000000000000000000AA` em dev) | `TURNSTILE_SECRET` (`1x0000000000000000000000000000000AA` em dev) |

Se a API tem `TURNSTILE_SECRET` e o client não tem `TURNSTILE_SITE_KEY`, o registro de denúncia é recusado (o site mostra "A verificação contra robôs não carregou").

### Comandos do dia a dia

| Onde          | Comando                                                     | Para quê                                                 |
| ------------- | ----------------------------------------------------------- | -------------------------------------------------------- |
| front (raiz)  | `pnpm lint` / `pnpm typecheck` / `pnpm test` / `pnpm build` | roda em todos os apps e pacotes via Turborepo            |
| `packages/ui` | `pnpm tokens`                                               | regenera `tokens.css` a partir de `src/tokens/colors.ts` |
| API           | `pnpm lint` / `pnpm typecheck` / `pnpm test` / `pnpm build` | —                                                        |
| API           | `pnpm db:migrate` / `db:deploy` / `db:push` / `db:seed`     | banco                                                    |
| API           | `pnpm dev:worker`                                           | worker de filas                                          |

**Antes de abrir PR:** `lint`, `typecheck` e `test` verdes nos dois repositórios afetados.

---

## 3. Front-end (`rastro-da-aposta`)

### 3.1 Estrutura

```
apps/
  client/                 site público (porta 3000)
  admin/                  painel interno (porta 3001)
packages/
  config/                 ESLint e tsconfig compartilhados
  contracts/              schemas Zod e tipos de todas as chamadas à API (fonte: repo da API)
  security/               assinatura HMAC das chamadas e cabeçalhos de segurança (CSP)
  ui/                     design system: tokens, tema, componentes, ícones
  report-text/            gerador dos textos da denúncia (usado pelo client e pelo admin)
scripts/dev.mjs           sobe os apps juntos (funciona no Windows)
```

Dentro de cada app:

```
src/
  app/                    rotas (App Router). Só composição: carrega dados e renderiza a "view"
    api/bff/...           (client) rotas de servidor que conversam com a API
    api/admin/...         (admin)  rotas internas usadas pelo React Query
  features/<domínio>/     tudo de uma funcionalidade
    components/           componentes da funcionalidade (+ testes *.test.tsx ao lado)
    hooks/                hooks da funcionalidade
    lib/                  funções puras (formatação, parâmetros, cálculos) + testes
    api.ts                chamadas do navegador ao BFF
    api.server.ts         chamadas do servidor à API (import 'server-only')
    queries.ts            (admin) hooks do React Query
    query-keys.ts         (admin) chaves de cache
    labels.ts             TODOS os textos visíveis da funcionalidade
    types.ts              tipos locais
    constants.ts          constantes
  components/             componentes genéricos do app (layout, dialog, navegação)
  lib/                    infraestrutura do app (http, query, fontes, motion)
  config/                 rotas e dados do site
  proxy.ts                middleware: CSP com nonce, cabeçalhos, proteção de rotas
  test/                   utilitários de teste (renderUi, fixtures)
```

### 3.2 Regras de organização

1. **Uma funcionalidade = uma pasta em `features/`.** Não espalhe arquivos de uma funcionalidade por pastas genéricas.
2. **`app/` só compõe.** Uma `page.tsx` valida parâmetros, busca dados no servidor e renderiza uma view de `features/`. Sem JSX extenso nem regra ali.
3. **Importar entre funcionalidades é permitido para coisas estáveis** (ex.: `tracking` usa `FORMAT_LABELS` de `report`). Se dois apps precisam da mesma coisa, ela vira pacote (foi o caso de `@rastro/report-text`).
4. **Textos visíveis ficam em `labels.ts`**, nunca soltos no JSX. Isso facilita revisão de linguagem e evita textos divergentes.
5. **Componentes pequenos e com uma responsabilidade.** Extraia quando passar de ~150 linhas ou quando um pedaço tiver estado próprio.
6. **Funções puras em `lib/` com teste ao lado.**
7. **Sem números mágicos**: nomeie constantes (`MAX_AUTOMATIC_CHECKS`, `HUMAN_CHECK_TIMEOUT_MS`).
8. **`memo` em componentes de lista/cartão** que recebem props estáveis (padrão já usado em `ui` e `features`).

### 3.3 BFF e comunicação com a API

- Toda chamada à API sai do **servidor Next** via `lib/http/backend-client.ts`, que assina com `@rastro/security` (`x-rastro-key`, `x-rastro-timestamp`, `x-rastro-nonce`, `x-rastro-signature`).
- **Valide a entrada com o schema de `@rastro/contracts` antes de chamar a API** e **valide a resposta** antes de devolver ao navegador (`safeParse`). Resposta inválida = `backendUnavailable()`.
- O IP do visitante segue para a API no cabeçalho `x-rastro-client-ip` (lido por `clientIpFrom`, validado com `isIP`). Nunca grave IP no front.
- Erros: devolva status e mensagens genéricas; nunca repasse stack ou corpo bruto da API.
- **Cookies de sessão** são `httpOnly`, `SameSite=Strict`, `Secure` em produção e com prefixo `__Host-` em produção (`__Host-rastro-admin`, `__Host-rastro-acompanhar`). Para apagar, grave com os mesmos atributos e `maxAge: 0`.
- Arquivos de servidor começam com `import 'server-only'` e terminam em `.server.ts` quando misturados com código de navegador.

### 3.4 Contratos (`@rastro/contracts`)

- **A fonte da verdade é o repositório da API** (`src/common/contracts/index.ts`). O arquivo `packages/contracts/src/index.ts` do front é uma **cópia idêntica**.
- Mudou um contrato? Altere na API, copie para o front, rode `pnpm build` no front (o pacote é consumido pelo `dist`) e ajuste os dois lados no mesmo PR/entrega.
- Todo dado que cruza a fronteira (BFF ↔ API, navegador ↔ BFF) tem schema Zod. Tipos TypeScript saem do schema (`z.infer`), não são escritos à mão.

### 3.5 Site público (`apps/client`)

- **Fluxo da denúncia** (`features/report`): etapas `category → targets → review → send` controladas por `useReportWizard` (reducer). A denúncia é gravada **somente** ao confirmar na revisão (`useReportSubmission`), com Turnstile e `confirmed: true`.
- `clientRef` (UUID gerado no navegador) torna o registro **idempotente**: reenviar atualiza a mesma denúncia em vez de duplicar.
- **Rascunho** (`useReportDraft`): o estado do assistente, inclusive o que está sendo digitado na etapa de perfil/links, é salvo no servidor 400 ms depois de cada alteração (e ao sair da página) e restaurado ao recarregar. O BFF guarda um token aleatório no cookie `rp_draft` (`__Host-rp_draft` em produção, 24 h, renovado a cada gravação); a API guarda o rascunho no Redis sob o hash do token, com expiração de 24 h — a expiração é a rotina de retenção. **O código de acesso nunca entra no rascunho** (só o protocolo). "Começar de novo" apaga o rascunho.
- Data e hora em que a pessoa viu: a data é opcional e a hora só existe junto com a data. A API grava o instante no horário de Brasília (`toObservedInstant`) e guarda se a hora foi informada (`observedTimeKnown`); sem hora, nada de inventar horário no texto.
- Após registrar, o BFF grava o cookie de acompanhamento e devolve só `{ protocol, accessCode? }`. O código de acesso aparece **uma única vez** (modal `ProtocolDialog`).
- **Acompanhar** (`features/tracking`): login com protocolo + código; atualizações de protocolo/situação por destino (`SubmissionForm`).
- Textos para órgãos e plataformas vêm de `@rastro/report-text`. Não monte texto de denúncia em outro lugar.
- **Proibido:** automatizar envio em sites de terceiros (bots, scraping, preenchimento automático de formulário governamental). O máximo permitido é **deep link oficial** (ex.: Fala.BR `?tipo=1`) e copiar o texto ao abrir o link.

### 3.6 Painel interno (`apps/admin`)

- **Sem `DATABASE_URL`**. Tudo passa pela API com a chave `admin`.
- Acesso: `proxy.ts` manda para `/entrar` quem não tem cookie; cada página chama `requireAdmin(roles?)`; a API valida a sessão de novo em toda chamada (`AdminSessionGuard`). Nunca confie só no front para autorização.
- Server actions para formulários (login, ativação, usuários, conta). Mensagens de erro de login são **genéricas**.
- **Dados com React Query:**
  - a página (servidor) busca com `queryClient.fetchQuery(...)` usando a função de `api.server.ts` e entrega com `<HydrationBoundary state={dehydrate(queryClient)}>`;
  - a "screen" (cliente) lê a URL com `useSearchParams`, usa o hook de `queries.ts` (mesma chave de `query-keys.ts`) e renderiza a view;
  - o hook chama as rotas internas `app/api/admin/*`, que respondem com `routeJson()` (sessão vencida vira `401`, e o cliente leva para `/entrar?sessao=expirada`);
  - filtros, paginação, busca e período mudam a URL com `ClientLink`/`pushUrl` (sem ida ao servidor); `placeholderData: keepPreviousData` mantém a tela enquanto carrega;
  - `staleTime` 30 s, `gcTime` 5 min, sem refetch ao focar a janela.
- Chaves de cache sempre por `reportKeys.*` (ou equivalente da funcionalidade). Nada de arrays soltos.
- **Views puras**: `ReportsView`, `DashboardView`, `ReportDetailView` recebem dados por props (fáceis de testar). Quem busca dados é a `*Screen`.

### 3.7 Layout, UI e acessibilidade

- **Design system** em `@rastro/ui`. Cores só por token (`bg-primary`, `text-muted`, `border-border`…). A fonte das cores é `packages/ui/src/tokens/colors.ts`; rode `pnpm tokens` depois de mudar. Há teste de contraste (≥ 4,5:1).
- Fundos sólidos; nada de brilhos radiais decorativos.
- **Admin:**
  - largura única para todas as páginas: `ADMIN_CONTAINER` (`AdminShell`, até 1600 px). Não crie containers próprios;
  - `AdminShell layout="fill"` (padrão) ocupa a altura da tela e só a região interna rola (tabelas, detalhe); `layout="flow"` deixa a página crescer e rolar (painel, conta);
  - título de página com `AdminPageHeader` (só título, sem subtítulo; link "voltar" opcional e `aside` para filtros/ações);
  - inputs compactos (`TextField fieldSize="sm"`, `Button size="xs"`);
  - **sem barra de rolagem vertical na página** nos tamanhos de desktop testados (1440×900, 1366×680, 1024×768) para páginas `fill`; nunca rolagem interna "escondida" em blocos pequenos.
- **Client:** cada etapa da denúncia cabe em 1366×680 sem rolar.
- **Acessibilidade é requisito, não extra:**
  - todo controle tem nome acessível; o texto visível deve estar contido no `aria-label` quando houver os dois;
  - `role="status"`/`aria-live` para mensagens que mudam; `role="alert"` para erros;
  - foco gerenciado ao trocar de etapa e ao fechar diálogos (diálogos usam `<dialog>` nativo via `components/dialog/Dialog`);
  - gráficos têm tabela alternativa para leitor de tela (envolva a tabela num `div.sr-only`; não aplique `sr-only` direto na `<table>`, que ignora o recorte e estica a página);
  - links externos avisam "abre em nova aba" (texto `sr-only`);
  - verificação com axe sem violações nas telas alteradas.
- **Gráficos** (dashboard): uma série por gráfico com a cor primária, um único eixo, rótulos em cor de texto, dica ao passar o mouse e tabela acessível.

### 3.8 Segurança no front

- CSP com nonce por requisição (`buildContentSecurityPolicy`): Turnstile liberado só no client; admin com `frame-src 'none'`; `upgrade-insecure-requests` só em HTTPS (em `http://localhost` quebra as server actions).
- Nada de `dangerouslySetInnerHTML` com conteúdo de usuário.
- Segredos só em variáveis de ambiente de servidor (sem prefixo `NEXT_PUBLIC_`). A única chave pública é a site key do Turnstile.
- Nunca grave em `localStorage` dados de denúncia, protocolo ou código de acesso.

### 3.9 Testes no front

- Vitest + Testing Library, arquivos `*.test.ts(x)` **ao lado** do código.
- Teste comportamento pelo que o usuário vê: `getByRole`, `getByLabelText`, textos de `labels.ts`.
- `fetch` é mockado com `vi.stubGlobal('fetch', ...)`; rotas do Next com `vi.mock('next/navigation', ...)`.
- Para hooks do React Query, renderize dentro de `QueryClientProvider` com `makeQueryClient()` novo por teste.
- Toda correção de bug vem com o teste que falharia antes.

---

## 4. Back-end (`rastro-da-aposta-api`)

### 4.1 Estrutura

```
src/
  main.ts                 bootstrap: prefixo /v1, Helmet, pipes e filtros globais
  app.module.ts           registra os módulos
  config/env.ts           variáveis de ambiente validadas com Zod (falha ao subir se faltar algo)
  common/
    contracts/            schemas Zod de todas as entradas e saídas (fonte da verdade)
    crypto/pseudonymize   HMAC para pseudonimizar IP e outros identificadores
    pipes/zod.pipe.ts     validação de body/params/query
    decorators/           @Public() etc.
  infrastructure/         PrismaService (cliente gerado em prisma/generated) e Redis
  modules/
    request-signing/      guard global que exige HMAC em toda chamada
    abuse-protection/     rate limit (Redis) e Turnstile
    catalog/              categorias, destinos, canais e regra vigente
    reports/              registro de denúncias, listagem/detalhe e estatísticas do admin
    tracking/             protocolo, código de acesso e acompanhamento pelo cidadão
    drafts/               rascunho da denúncia (cookie rp_draft, Redis, 24 h)
    admin-auth/           login com senha + TOTP, sessões, convites, usuários, auditoria
    health/
  worker/                 processadores BullMQ (rodam em processo separado)
  cli/                    comandos (ex.: create-first-admin)
prisma/
  schema.prisma           modelo de dados
  seed.ts                 dados iniciais
```

### 4.2 Clean architecture por módulo

Cada módulo segue quatro camadas:

```
modules/<nome>/
  domain/           entidades, tipos e PORTAS (classes abstratas). Sem Nest, sem Prisma.
  application/      casos de uso (orquestram portas). Sem Prisma, sem Express.
  infrastructure/   implementações das portas (Prisma, Redis, HTTP externo)
  presentation/     controllers, guards, filters e presenters (Date → ISO, domínio → contrato)
  <nome>.module.ts  liga porta → implementação
```

Regras:

1. **Dependências apontam para dentro**: `presentation → application → domain`; `infrastructure → domain`. Domínio e casos de uso não importam Prisma, Nest HTTP nem Express.
2. **Portas são classes abstratas** (`abstract class ReportRepository`) e servem de token de injeção: `{ provide: ReportRepository, useClass: PrismaReportRepository }`.
3. **Injeção explícita** com `@Inject(Token)` em todo construtor (o projeto usa ESM e não depende de metadata implícita).
4. **Relógio, gerador de token e afins entram por injeção** (`TRACKING_CLOCK`, `STATS_CLOCK`) para os testes controlarem o tempo.
5. **Controllers são finos**: validam com `ZodPipe(<Schema do contrato>)`, chamam um caso de uso e passam o resultado por um presenter. Regra de negócio no controller é bug de arquitetura.
6. **Presenters convertem** `Date` para ISO e removem o que não pode sair (hashes, ids internos desnecessários).
7. **Erros de domínio** são classes próprias (`TooManyRequestsError`, `HumanVerificationFailedError`) traduzidas em HTTP por filtros (`AbuseErrorsFilter`). Use exceções do Nest só na camada de apresentação/aplicação quando o mapeamento é direto (401/404).
8. Um caso de uso por intenção (`SaveReportDraftUseCase`, `GetReportStatsUseCase`) ou uma classe coesa de casos de uso do mesmo agregado (`TrackingUseCases`, `AdminPasswordUseCases`).

### 4.3 Contratos e validação

- Toda entrada (body, params, query) passa por `ZodPipe` com schema de `src/common/contracts`.
- Toda saída tem tipo do contrato (`Promise<AdminReportDetail>`).
- Limites explícitos em todo campo de texto (`max`), listas (`max` de itens) e números (`int`, `min`, `max`). Ex.: relato até `REPORT_NARRATIVE_MAX` (2000).
- Ao mudar um contrato, copie o arquivo para `rastro-da-aposta/packages/contracts/src/index.ts` (seção 3.4).

### 4.4 Segurança (obrigatório)

**Assinatura das chamadas (HMAC)**

- Guard global `SignedRequestGuard`: toda rota exige assinatura válida, timestamp dentro de 5 min e nonce de uso único (guardado no Redis).
- Chave `client` não acessa `/v1/admin/*`; só a chave `admin` acessa.

**Proteção contra abuso**

- Rate limit no Redis (`RATE_LIMIT_RULES`), com o sujeito **pseudonimizado** por HMAC. Regras atuais incluem: gravações de denúncia (30/10 min), criações (6/h e 20/dia), login no acompanhamento (10/15 min por IP e 10/h por protocolo), login do admin (10/15 min por IP, 10/h por usuário).
- Turnstile obrigatório para **criar** denúncia (ação `report`, hostnames de `TURNSTILE_HOSTNAMES`). Em produção, sem `TURNSTILE_SECRET` a API não sobe.
- **Nunca** remova rate limit ou Turnstile "para testar". Use a chave de teste.

**Painel interno**

- Senha (scrypt N=2^16, r=8, p=1) **e** TOTP (RFC 6238, tolerância de ±1 passo, sem reuso do mesmo código). **Não aumente a tolerância** do TOTP; relógio errado se corrige no dispositivo.
- Segredo TOTP cifrado com AES-256-GCM usando `ADMIN_TOTP_KEY` (diferente em cada ambiente, nunca igual às chaves HMAC).
- Bloqueio após 5 falhas por 15 min; mensagem genérica; verificação com hash falso para usuário inexistente (tempo constante).
- Sessão opaca guardada só como hash; expira com 30 min parada e 12 h no total.
- Convite de uso único (48 h). Troca de senha obrigatória quando um administrador pede (`mustChangePassword`).
- Ações sensíveis vão para `AuditLog`.

**Acompanhamento pelo cidadão**

- Protocolo `RP-XXXX-XXXX` e código de 12 caracteres em alfabeto sem caracteres ambíguos.
- Código guardado **só como HMAC** (`accessHash`), comparação com `timingSafeEqual`. Não existe "recuperar código".
- Bloqueio do protocolo após 5 erros por 15 min; mesma mensagem para protocolo inexistente e código errado.
- Sessão de acompanhamento no Redis, token guardado como hash, 30 min deslizantes.

**Rascunho**

- Token aleatório de 32 bytes no cookie; a API só vê o hash como chave. Validação do conteúdo com `ReportDraftState` (limites de tamanho) na gravação e na leitura. Limite de 120 gravações a cada 10 min por IP.

**Dados pessoais (LGPD)**

- IP **nunca** é gravado em claro: só pseudonimizado e apenas onde o rate limit precisa.
- De influenciadores, guardamos **somente**: plataforma, @/handle, URL do perfil, domínio e código promocional. Nada de nome civil, documento, endereço ou foto.
- A base de entidades (perfis, códigos, domínios) é **interna**: não é exposta no site público.
- Dados de quem denuncia são opcionais e mínimos (`ReporterContact`), com finalidade explícita.

**Segredos**

- `.env` nunca vai para o Git; só `.env.example` com valores de exemplo.
- Segredos diferentes por ambiente e por app (`HMAC_SECRET_CLIENT` ≠ `HMAC_SECRET_ADMIN` ≠ `ADMIN_TOTP_KEY`).
- Arquivos de agentes/IA (`CLAUDE.md`, `AGENTS.md` etc.) ficam no `.gitignore`.

### 4.5 Banco de dados (Prisma)

- Schema em `prisma/schema.prisma`; cliente gerado em `src/infrastructure/prisma/generated` (import `.../generated/client.js`).
- Desenvolvimento: `pnpm db:push` enquanto o modelo ainda muda muito; ao estabilizar, use migrations (`db:migrate` local, `db:deploy` em produção). **Produção só com migrations.**
- Nomes: modelos em PascalCase singular (`Report`), campos em camelCase, enums em MAIÚSCULAS.
- Toda tabela com `createdAt`; as que mudam, com `updatedAt @updatedAt`.
- Unicidade onde há idempotência (`Report.clientRef`, `Report.protocol`, `Submission(reportId, destinationId)`).
- Índices para os filtros do painel (situação, data).
- Escritas que precisam andar juntas usam `prisma.$transaction` (ex.: `Submission` + `TrackingUpdate`).
- SQL cru só com `$queryRaw` em template tag (parâmetros sempre interpolados pelo Prisma, nunca concatenados).
- Datas agregadas por dia usam o fuso `America/Sao_Paulo`.

### 4.6 Filas e worker

- BullMQ no Redis; nomes das filas em `src/worker/queue-names.ts`.
- Processadores ficam em `src/worker/processors`, rodam em processo separado (`pnpm dev:worker`) e devem ser **idempotentes** (podem rodar mais de uma vez).

### 4.7 Testes no back

- Vitest, `*.test.ts` ao lado do código.
- Casos de uso testados com **implementações em memória das portas** (sem banco). Ex.: `MemoryReports`, `CapturingStats`.
- Teste os caminhos de segurança: limite estourado, bloqueio, mensagem genérica, token vencido.
- Repositórios Prisma são exercitados em testes de ponta a ponta com banco local.

---

## 5. Fluxos principais

### Registro da denúncia

1. Client (revisão) → `POST /api/bff/reports` com dados + `confirmed: true` + token Turnstile.
2. BFF valida (`SaveReportDraftInput`), assina e chama `POST /v1/reports` com o IP no cabeçalho.
3. API: rate limit → categoria existe → se é criação, limites de criação + Turnstile → gera protocolo e código (só na criação) → grava em transação (upsert por `clientRef`) → abre sessão de acompanhamento.
4. BFF grava o cookie de acompanhamento e devolve `{ protocol, accessCode? }`.
5. Client mostra o modal com protocolo e código e coloca a linha "Protocolo no Rastro da Aposta" nos textos.

### Rascunho

Ao abrir o assistente → `GET /api/bff/draft` (cookie `rp_draft`) → `GET /v1/drafts`. A cada alteração → `PUT /api/bff/draft` → `PUT /v1/drafts` (Redis, 24 h). "Começar de novo" → `DELETE`.

### Acompanhamento

`/acompanhar` → `POST /api/bff/tracking/session` (protocolo + código) → cookie → `GET /api/bff/tracking/report` → `PUT /api/bff/tracking/submissions/:slug` para registrar protocolo/situação no órgão → `POST /api/bff/tracking/logout`.

### Painel

Página (servidor) prefetch → hidrata → screen (cliente) com React Query → rotas `/api/admin/reports`, `/api/admin/reports/:id`, `/api/admin/reports/stats` → API `/v1/admin/reports...` com `AdminSessionGuard`.

---

## 6. Convenções de código

- **TypeScript estrito** nos dois repositórios. Sem `any`; sem `as` para "calar" o compilador (exceto em testes, com motivo claro).
- **ESM** em tudo. Na API, imports relativos terminam em `.js`.
- **Prettier** formata; **ESLint** sem avisos. `no-console` (só `warn`/`error`); variáveis não usadas são erro (prefixe com `_` se for proposital).
- **Nomes:** código em inglês; textos para o usuário, comentários e mensagens de commit em **português**.
- Arquivos: componentes React em `PascalCase.tsx`; demais em `kebab-case.ts`; testes `*.test.ts(x)`.
- Comentários explicam o **porquê**, não o quê.
- **Mudanças pequenas e focadas.** Não reescreva arquivos inteiros sem necessidade; prefira alterar só o trecho.
- Sem dependência nova sem motivo; verifique se o projeto já resolve (Zod, `@rastro/ui`, utilitários existentes).

## 7. Git, Jira e entregas

- Cada entrega corresponde a uma história no Jira (projeto **SCRUM**), com descrição do que mudou e testes.
- Branches por história; PR com `lint`, `typecheck`, `test` verdes e descrição do impacto (contratos, schema, variáveis de ambiente).
- **Mudou o schema?** Avise no PR e rode `pnpm db:push`/migration.
- **Mudou contrato?** Os dois repositórios mudam juntos.
- **Variável nova?** Adicione ao `.env.example` com comentário e ao `config/env.ts` (API) ou `turbo.json` (front, se usada no build).
- Nunca versione segredos, dumps (`dump.rdb`) ou arquivos de agentes.

## 8. Checklist antes de entregar

- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` verdes no front e na API
- [ ] Contratos idênticos nos dois repositórios (se mudaram)
- [ ] Textos novos em `labels.ts`
- [ ] Telas alteradas: sem violações no axe; cabem nos tamanhos de desktop (admin `fill`) ou rolam só a página (admin `flow`)
- [ ] Nenhum dado pessoal novo sem necessidade; IP só pseudonimizado
- [ ] Rate limit/Turnstile/HMAC intactos
- [ ] `.env.example` atualizado se surgiu variável
- [ ] História no Jira atualizada
