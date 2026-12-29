# Task Breakdown — Incremento 0 (`INC-000`) — Aprova Concursos

## 1. Cabeçalho

- **Projeto:** Aprova Concursos (`project_id: aprova-concursos`, modo `single-repo`, `repositories.pda = "."`, `repositories.app = "."`)
- **Incremento:** `INC-000` — Fundação do Projeto (`FND-001`, `FND-002`, `FND-003`)
- **Status:** Pronto para revisão e execução incremental via `$pda-run` (P-15)
- **Versão:** 2.0 (reemissão integral alinhada a `PRD.md` v3.0, `TECHNICAL_PLAN.md` v2.1 `aprovado`, `DEVELOPMENT_PLAN.md` v2.0, `QUALITY_PLAN.md` v2.0 e Design System concluído no Paper)
- **Data:** 2026-12-29
- **Fontes lidas:**
  - `.pda-workspace.yaml` (`schema_version: 1`, `project_id: "aprova-concursos"`, `mode: "single-repo"`)
  - `docs/planning/DEVELOPMENT_PLAN.md` (v2.0, 2026-12-29 — leitura integral: Seções 1–19, em especial Seção 5 `INC-000` e Seções 8, 9, 11, 13, 17 e 18)
  - `docs/architecture/TECHNICAL_PLAN.md` (v2.1, 2026-12-29 — leitura integral: Seções 1–19, `ADR-001`, `ADR-002`, `TP-RVW-001`, `TP-RVW-006`, `TP-RVW-007`, `TP-RVW-011`, `TP-RVW-015`)
  - `docs/testing/QUALITY_PLAN.md` (v2.0, 2026-12-29 — leitura integral: Seções 1–14, `QRSK-002`, `QRSK-003`, `QRSK-008`, `QRSK-009`, `QRSK-011`, `QCMD-001`–`QCMD-009`, `QHML-001`, `QHML-002`)
  - `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (revisão da v2.1, 2026-12-29, conclusão `aprovado` — referência complementar)
  - **Design System no Paper (referência visual concluída):** `https://app.paper.design/file/01MB1HZ9JK3029EXA9DWT3209C/Pa1` (*Aprova Concursos — MVP v3*, página `MVP v3 · Telas Mobile-First`, 14 artboards, `contentHash.tokens: 91a95d2e` — artboards `00 · Design System & Tokens` (`b1`), `12 · Login, Verificação & Sessão Única` (`eVZ`) e `13 · Conta, Minhas Compras & LGPD` (`eW0`))
  - Inspeção somente leitura da raiz do repositório: `pre-codebase` (nenhum `package.json`, `tsconfig.json`, `drizzle.config.ts`, `playwright.config.*`, `src/` ou `.github/workflows/` existente)
- **Nível de confiança:** **Alto** — arquitetura aprovada sem bloqueios, ambiente local já verificado (`Node.js v24.19.0` e `Docker v29.9.3`), Design System e tokens prontos no Paper; comandos permanecem honestamente marcados como `a definir` até serem criados na execução das tasks.

---

## 2. Objetivo e limites do Incremento 0

### Objetivo
Estabelecer exclusivamente a **fundação executável local e de CI** necessária para iniciar `INC-001` (`FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-007`) com segurança e sem retrabalho visual:
- monólito Next.js 15+ (App Router) + TypeScript `strict` + Tailwind CSS + shadcn/ui já configurado com os Design Tokens do Paper (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, paleta light/dark, raios e breakpoints `360px`+), `src/app/manifest.ts` (instalabilidade básica `DEC-07`), estrutura `src/modules/{auth,catalog,questions,study,review,billing,admin}` e logger JSON mascarado;
- harness de testes (Vitest unitário/integração + Playwright base `360×800`) e pipeline CI no GitHub Actions com `lint`, `typecheck`, testes unitários, service container `postgres:16` e `next build` seguro sem `DATABASE_URL`;
- PostgreSQL 16 local via `docker-compose.yml`, Drizzle ORM, tabela/gravador `platform_error_events` (`TP-RVW-015`), endpoint `GET /api/health` e portas plugáveis locais `StorageProvider` (anti-Path Traversal + *magic bytes*/2 MB/UUIDv4) e `EmailProvider` (`ConsoleEmailAdapter`);
- autenticação base com Better Auth sobre Drizzle/PostgreSQL com **`session.cookieCache` desabilitado**, `requireEmailVerification: true`, papéis MVP `candidate`/`admin` e `status` travados com `input: false` (`TP-RVW-011`), script CLI `scripts/seed-admin.ts`, guards server-side (`requireAuth`, `requireAdmin`) e telas mobile-first de autenticação alinhadas ao Paper.

### Limites estritos (o que NÃO entra no `INC-000`)
- Nenhuma capacidade de negócio que exija `FEATURE_SPEC.md`: catálogo de bancas/concursos/cargos/elegibilidade (`FEAT-001`), banco de questões/importação JSON-CSV/ciclo editorial/takedown (`FEAT-002`), sessão única com `revoked_session_notices`/troca de e-mail verificada/anonimização LGPD/`access_grants`/cortesia (`FEAT-003`), vitrine pública SEO e 5 questões grátis (`FEAT-007`), Modo Estudo (`FEAT-004`), Simulados (`FEAT-005`), Revisão RF08 (`FEAT-011`), checkout/webhooks Mercado Pago (`FEAT-008`) ou KPIs admin (`FEAT-009`).
- Nenhum código ocioso de pagamento ou infraestrutura cloud nesta etapa: `PaymentProvider` (`FEAT-008`, `TP-RVW-007`), `PostgresRateLimiter` (`FEAT-009`), adaptadores cloud R2/Resend e deploy/CD (`FEAT-010` / `ADR-004`) permanecem estritamente fora do `INC-000`.
- Nenhuma atualização de `docs/implementation/PROJECT_STATE.md` durante a produção deste documento (responsabilidade futura de `$pda-run` / `$pda-validate`).

---

## 3. Premissas confirmadas, pendências e decisões necessárias

- **Premissas confirmadas nas fontes:**
  - Repositório único (`single-repo`), com papel `app` (`.`) para código/testes/CI e `pda` (`.`) para `docs/`.
  - Stack confirmada (`ADR-001`, `ADR-002`): Next.js 15+ (App Router + `src/app/manifest.ts`) + TypeScript `strict: true` + Tailwind CSS + shadcn/ui + PostgreSQL 16 + Drizzle ORM + Zod + Better Auth (sem `cookieCache`, `requireEmailVerification: true`, papéis `candidate`/`admin`) + Vitest + Playwright.
  - Ambiente local já verificado objetivamente (`TECHNICAL_PLAN.md` Seção 1.2): `Node.js v24.19.0` e `Docker v29.9.3` disponíveis (sem `psql` nativo) → PostgreSQL 16 local padronizado via `docker-compose.yml`.
  - Design System concluído no Paper (`01MB1HZ9JK3029EXA9DWT3209C`, `contentHash.tokens: 91a95d2e`): fontes `Plus Jakarta Sans` (display), `Inter` (sans), `JetBrains Mono` (mono); paleta azul institucional (`#0072CE` / `#0066B8` / `#F5F8FC`), semânticas verde/âmbar/vermelho com contraste WCAG, modo escuro (`#0B1017` / `#151C26`), raios (`10px`/`14px`/`22px`/`28px`/`999px`) e breakpoint mínimo `360px`.
  - Estado `pre-codebase`: nenhum manifesto ou script existe ainda → todos os comandos permanecem como `a definir` até serem criados e comprovados na execução.
- **Pendências / Decisões leves antes ou durante `INC-000` (nenhuma bloqueia o início):**
  1. **Gerenciador de pacotes (`TASK-INC0-001`):** confirmar uso padrão de `npm` (alinhado ao `npm run dev` citado em `TECHNICAL_PLAN.md` Seção 12 e 18) ao gerar `package.json` e `package-lock.json`.
  2. **Daemon do Docker Desktop ativo (`TASK-INC0-003`):** garantir que o Docker Desktop esteja em execução no Windows para subir `docker-compose.yml` (`postgres:16`) durante a validação das tasks `003` e `005`.

---

## 4. Estratégia de decomposição e convenção de IDs

- **Fatiamento em diffs pequenos e revisáveis:** as 3 fundações aprovadas (`FND-001`, `FND-002`, `FND-003`) foram decompostas em **7 tarefas fundacionais executáveis** (`TASK-INC0-001` a `TASK-INC0-007`), separando claramente:
  1. scaffold Next.js + Design Tokens do Paper + estrutura modular + manifest + logger;
  2. harness Vitest + Playwright base + CI GitHub Actions com `postgres:16` e build sem banco;
  3. Docker PostgreSQL 16 + Drizzle + `platform_error_events` + `/api/health`;
  4. portas locais `StorageProvider` (anti-Path Traversal + *magic bytes*) e `EmailProvider` (`ConsoleEmailAdapter`);
  5. Better Auth endurecido (`TP-RVW-011`), schema auth, guards server-side e `scripts/seed-admin.ts`;
  6. telas mobile-first de autenticação alinhadas ao Paper e shells protegidos `(candidate)/conta` e `(admin)/admin`;
  7. sincronização documental dos comandos reais (`QCMD-001`–`QCMD-007`) e da stack em `QUALITY_PLAN.md` e `ARCHITECTURE_STANDARDS.md`.
- **Convenção canônica de IDs:**
  - `INC-000` e `FND-001`..`FND-003` organizam exclusivamente o planejamento e **nunca** devem ser passados como argumento de `$pda-run`.
  - Toda tarefa executável deste documento usa exatamente `TASK-INC0-###` (`TASK-INC0-001` a `TASK-INC0-007`), executável via `$pda-run TASK-INC0-###`.
  - Referências a capacidades futuras usam exclusivamente `FEAT-###` (cujos breakdowns serão gerados por `$pda-prepare` em `docs/features/<FEAT-ID>/TASK_BREAKDOWN.md`).
- **Repositório-alvo único por task:** em `single-repo`, tasks de código/infra/CI declaram `Repositório-alvo: app` e tasks exclusivamente documentais declaram `Repositório-alvo: pda`.

---

## 5. Ordem de execução e grafo/matriz de dependências

```text
TASK-INC0-001 (Scaffold Next.js 15+ + Tokens Paper + manifest.ts + módulos + logger)
      │
      ▼
TASK-INC0-002 (Vitest + Playwright base 360×800 + CI GitHub Actions com postgres:16)
      │
      ├────────────────────────────────────────┐
      ▼                                        ▼
TASK-INC0-003                            TASK-INC0-004
(Docker Postgres 16 + Drizzle +          (StorageProvider local anti-Path Traversal
 platform_error_events + /api/health)     + magic bytes + EmailProvider console)
      │                                        │
      └───────────────────┬────────────────────┘
                          ▼
TASK-INC0-005 (Better Auth sem cookieCache + requireEmailVerification +
               role/status input:false + guards + scripts/seed-admin.ts)
                          │
                          ▼
TASK-INC0-006 (Telas mobile-first de auth conforme Paper + shells /conta e /admin)
                          │
                          ▼
TASK-INC0-007 (Atualizar QCMD-001..007 no QUALITY_PLAN + ARCHITECTURE_STANDARDS)
```

| Ordem | ID | Fundação | Depende de | Desbloqueia | Paralelizável? |
|---|---|---|---|---|---|
| 1 | `TASK-INC0-001` | `FND-001` | Nenhuma | `TASK-INC0-002` | Não |
| 2 | `TASK-INC0-002` | `FND-001` | `TASK-INC0-001` | `TASK-INC0-003`, `TASK-INC0-004` | Não |
| 3 | `TASK-INC0-003` | `FND-002` | `TASK-INC0-002` | `TASK-INC0-005` | Sim (com `004`) |
| 4 | `TASK-INC0-004` | `FND-002` | `TASK-INC0-002` | `TASK-INC0-005` | Sim (com `003`) |
| 5 | `TASK-INC0-005` | `FND-003` | `TASK-INC0-003`, `TASK-INC0-004` | `TASK-INC0-006` | Não |
| 6 | `TASK-INC0-006` | `FND-003` | `TASK-INC0-005` | `TASK-INC0-007` | Não |
| 7 | `TASK-INC0-007` | `FND-001`..`003` | `TASK-INC0-006` | `$pda-bootstrap` e `$pda-prepare FEAT-001` | Não |

- **Caminho crítico do `INC-000`:** `TASK-INC0-001 → TASK-INC0-002 → TASK-INC0-003 → TASK-INC0-005 → TASK-INC0-006 → TASK-INC0-007` (com `TASK-INC0-004` paralelizável com `TASK-INC0-003`).

---

## 6. Resumo de tasks por trilha e repositório-alvo

| ID | Título resumido | Fundação | Trilha | Repositório-alvo | Autonomia |
|---|---|---|---|---|---|
| `TASK-INC0-001` | Scaffold Next.js 15+, Tokens Paper, `manifest.ts`, módulos e logger JSON | `FND-001` | `média` | `app` | `B` |
| `TASK-INC0-002` | Harness Vitest, Playwright base (`360×800`) e CI GitHub Actions com `postgres:16` | `FND-001` | `leve` | `app` | `A` |
| `TASK-INC0-003` | Docker PostgreSQL 16, Drizzle ORM, `platform_error_events` e `GET /api/health` | `FND-002` | `média` | `app` | `C` |
| `TASK-INC0-004` | Portas `StorageProvider` local (anti-Path Traversal + *magic bytes*) e `EmailProvider` console | `FND-002` | `média` | `app` | `C` |
| `TASK-INC0-005` | Better Auth sem `cookieCache`, verificação de e-mail, `role`/`status` travados, guards e `seed-admin` | `FND-003` | `completa` | `app` | `C` |
| `TASK-INC0-006` | Telas mobile-first de autenticação (Paper) e shells protegidos `/conta` e `/admin` | `FND-003` | `média` | `app` | `B` |
| `TASK-INC0-007` | Registrar comandos reais (`QCMD-001`–`007`) no `QUALITY_PLAN` e stack em `ARCHITECTURE_STANDARDS` | `FND-001`..`003` | `leve` | `pda` | `A` |

- **Por trilha:** `leve`: 2 (`002`, `007`) | `média`: 4 (`001`, `003`, `004`, `006`) | `completa`: 1 (`005`).
- **Por repositório-alvo:** `app`: 6 (`001`–`006`) | `pda`: 1 (`007`).
- **Por autonomia:** `A`: 2 (`002`, `007`) | `B`: 2 (`001`, `006`) | `C`: 3 (`003`, `004`, `005`) | `D`: 0.

---

## 7. Catálogo completo das tasks

---

### `TASK-INC0-001` — Inicializar scaffold Next.js 15+, Tokens do Paper, `manifest.ts`, estrutura modular e logger JSON

1. **ID único e título:** `TASK-INC0-001` — Inicializar scaffold Next.js 15+, Tokens do Paper, `manifest.ts`, estrutura modular e logger JSON.
2. **Objetivo:** criar a base executável da aplicação full-stack em `single-repo`, com tipagem estrita, Design Tokens oficiais do Paper configurados no Tailwind/shadcn, Web App Manifest instalável (`DEC-07`), estrutura modular de domínios e logger estruturado com mascaramento de segredos.
3. **Escopo:**
   - Criar `package.json` (Next.js 15+ App Router, React, TypeScript `strict: true`, Tailwind CSS, shadcn/ui + Radix UI, `lucide-react`, Zod, ESLint) com scripts claros de `dev`, `build`, `start`, `lint` e `typecheck`.
   - Configurar `tsconfig.json` (`strict: true`, alias `@/*` → `src/*`), `next.config.ts` (`output: "standalone"` portável para `ADR-004`), `components.json` e `.gitignore` protegendo `.env*` (exceto `.env.example`), `node_modules`, `.next` e diretório local de mídia (`storage/` ou configurável).
   - Criar `.env.example` com variáveis locais mínimas sem valores sensíveis reais.
   - Incorporar em `src/app/globals.css` e `src/app/layout.tsx` os Design Tokens do Paper (`01MB1HZ9JK3029EXA9DWT3209C`, artboard `00 · Design System & Tokens` / `contentHash.tokens: 91a95d2e`): fontes `Plus Jakarta Sans`, `Inter` e `JetBrains Mono` via `next/font/google`, tokens de cor light/dark, escala tipográfica, espaçamentos, raios (`10px`/`14px`/`22px`/`28px`/`999px`) e suporte a viewport mobile a partir de `360px`; adicionar componentes base shadcn/ui (`button`, `card`, `input`, `label`, `badge`).
   - Criar `src/app/manifest.ts` gerando Web App Manifest válido (`/manifest.webmanifest`) para instalação básica na tela inicial (`DEC-07`), sem registrar Service Worker de cache offline.
   - Criar `src/app/page.tsx` (placeholder mobile-first limpo sem overflow em `360px`), estrutura de módulos `src/modules/{auth,catalog,questions,study,review,billing,admin}` e `src/lib/logger/index.ts` (logger JSON estruturado com `timestamp`, `level`, `requestId`, `module`, `event` e mascaramento rigoroso de `password`, `token`, `secret`, `authorization`, `cookie`, `cpf`).
4. **Fora de escopo:** Vitest, Playwright e CI (`TASK-INC0-002`), PostgreSQL/Drizzle/`platform_error_events`/`/api/health` (`TASK-INC0-003`), storage/e-mail (`TASK-INC0-004`), autenticação (`TASK-INC0-005`/`006`), `PaymentProvider` (`FEAT-008`), `PostgresRateLimiter` (`FEAT-009`), qualquer tela de vitrine/estudo/simulado/admin de negócio e edição de arquivos em `docs/` ou `prd.md`.
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.*`, `postcss.config.*`, `components.json`, `.gitignore`, `.env.example`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/manifest.ts`, `src/app/page.tsx`, `src/components/ui/*`, `src/lib/utils.ts`, `src/lib/logger/index.ts`, diretórios `src/modules/{auth,catalog,questions,study,review,billing,admin}` (todos novos).
8. **Pré-condições:** Node.js 22+ disponível (`v24.19.0` verificado localmente) e preservação integral de `.pda-workspace.yaml`, `prd.md` e `docs/`.
9. **Passos sugeridos:**
   1. Conferir `git status` para preservar integralmente `.pda-workspace.yaml`, `prd.md` e `docs/`.
   2. Inicializar `package.json` e instalar dependências base (Next.js 15+, React, TypeScript, Tailwind CSS, shadcn/ui, Zod, ESLint) sem sobrescrever arquivos da raiz.
   3. Configurar `tsconfig.json` (`strict: true`), `next.config.ts` (`output: "standalone"`), `.gitignore` e `.env.example`.
   4. Aplicar os Design Tokens do Paper (`01MB1HZ9JK3029EXA9DWT3209C`) em `src/app/globals.css` e carregar `Plus Jakarta Sans`, `Inter` e `JetBrains Mono` em `src/app/layout.tsx`.
   5. Criar `src/app/manifest.ts`, `src/app/page.tsx` responsiva em `360px`, componentes base shadcn/ui, pastas `src/modules/*` e `src/lib/logger/index.ts` com mascaramento de campos sensíveis.
   6. Executar os scripts criados (`lint`, `typecheck`, `build`) confirmando sucesso sem `DATABASE_URL`.
10. **Critérios de aceite verificáveis:**
    - `package.json`, `tsconfig.json`, `next.config.ts`, `.env.example`, `.gitignore` e `src/app/manifest.ts` existem e não contêm segredos.
    - Tokens de cor, tipografia (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), raios e breakpoints do Paper (`91a95d2e`) estão declarados em `src/app/globals.css` / `layout.tsx`.
    - Diretórios `src/modules/{auth,catalog,questions,study,review,billing,admin}` e `src/lib/logger/index.ts` existem; nenhum arquivo em `docs/` ou `prd.md` foi alterado.
    - `/manifest.webmanifest` retorna JSON válido e `/` renderiza sem erros de console e sem rolagem horizontal em `360px`.
    - Scripts de `lint`, `typecheck` e `build` passam com código de saída `0` sem exigir `DATABASE_URL`.
11. **Testes e comandos reais ou `a definir`:**
    - Lint: `a definir` (script criado no `package.json` nesta task).
    - Typecheck: `a definir` (script criado no `package.json` nesta task).
    - Build sem banco: `a definir` (script criado no `package.json` nesta task).
12. **Autonomia:** `B`
13. **Riscos:** ferramenta automática de scaffold sobrescrever arquivos existentes na raiz (`prd.md`, `.pda-workspace.yaml`, `docs/`); divergência de versão entre Tailwind v4 (`@theme`) e configuração do shadcn/ui — mitigar inicializando manualmente ou de forma controlada e validando com `build`.
14. **Dependências:** nenhuma (primeira task executável do `INC-000`).
15. **Contexto mínimo para execução:** monólito modular Next.js 15+ em `single-repo`, mobile-first a partir de `360px` com Design System do Paper (`01MB1HZ9JK3029EXA9DWT3209C`), instalável via Web App Manifest sem modo offline/Service Worker e portável via `output: "standalone"`.
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 4, 5 e 10), `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-001`), Design System no Paper (`https://app.paper.design/file/01MB1HZ9JK3029EXA9DWT3209C/Pa1`, artboard `00 · Design System & Tokens`).
17. **Referências condicionais:** `docs/testing/QUALITY_PLAN.md` (Seções 7, 9 e 12), `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`, `TP-RVW-007`).
18. **Critério de bloqueio:** falha de rede impedindo instalação de pacotes ou conflito incompatível de versões entre Next.js, Tailwind CSS e shadcn/ui que exija decisão de downgrade/alternativa.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-001`.

---

### `TASK-INC0-002` — Configurar Vitest, Playwright base (`360×800`) e CI GitHub Actions com `postgres:16`

1. **ID único e título:** `TASK-INC0-002` — Configurar Vitest, Playwright base (`360×800`) e CI GitHub Actions com `postgres:16`.
2. **Objetivo:** estabelecer a fundação automatizada de qualidade (suítes unitária e de integração em Vitest, configuração base Playwright para viewport `360×800` + desktop e pipeline CI no GitHub Actions com service container `postgres:16` e `next build` seguro sem banco).
3. **Escopo:**
   - Instalar e configurar `vitest` (`vitest.config.ts` resolvendo `@/*`) separando scripts no `package.json` para suíte unitária (`tests/unit/`) e suíte de integração (`tests/integration/`).
   - Criar teste unitário smoke `tests/unit/logger.test.ts` validando estrutura JSON e mascaramento obrigatório de `password`, `token`, `secret`, `authorization`, `cookie` e `cpf` (`QUALITY_PLAN.md` Seção 6).
   - Instalar e configurar base mínima do `@playwright/test` (`playwright.config.ts` com projeto mobile `360×800` e desktop, script `test:e2e` no `package.json`) e teste smoke mínimo `tests/e2e/smoke.spec.ts` validando `/` sem overflow horizontal em `360px` e resposta `200` em `/manifest.webmanifest`.
   - Criar `.github/workflows/ci.yml` disparado em `push` e `pull_request` executando: `lint`, `typecheck`, testes unitários, job/etapa de testes de integração com service container **`postgres:16`** (preparado para migrations Drizzle e testes de `TASK-INC0-003`/`005`) e `next build` **sem `DATABASE_URL`**.
4. **Fora de escopo:** criação de `docker-compose.yml` ou Drizzle (`TASK-INC0-003`), testes de negócio ou fluxos E2E de catálogo/estudo/simulado/checkout (`FEAT-004`+), Lighthouse (`FEAT-010`) e pipeline de deploy/CD (`ADR-004` / `FEAT-010`).
5. **Trilha:** `leve`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `vitest.config.ts`, `playwright.config.ts`, `tests/unit/logger.test.ts`, `tests/e2e/smoke.spec.ts`, `.github/workflows/ci.yml` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-001` concluída e validada (`$pda-validate TASK-INC0-001`).
9. **Passos sugeridos:**
   1. Instalar `vitest` e `@playwright/test` como `devDependencies` e declarar scripts claros de teste unitário, integração e E2E no `package.json`.
   2. Configurar `vitest.config.ts` (alias `@/*`, separação `tests/unit` vs `tests/integration`) e implementar `tests/unit/logger.test.ts`.
   3. Configurar `playwright.config.ts` (projetos `mobile-360` em `360×800` e `desktop`, `webServer` local) e `tests/e2e/smoke.spec.ts` verificando ausência de overflow em `360px` e `/manifest.webmanifest`.
   4. Criar `.github/workflows/ci.yml` com Node 22 LTS, `lint`, `typecheck`, unitários, service container `postgres:16` para integração e `next build` sem `DATABASE_URL`.
   5. Executar localmente todos os comandos declarados no workflow para confirmar passagem limpa.
10. **Critérios de aceite verificáveis:**
    - Suíte unitária Vitest passa comprovando que o logger mascara `password`, `token`, `secret`, `authorization`, `cookie` e `cpf`.
    - `playwright.config.ts` define viewport `360×800` e o smoke test comprova ausência de overflow horizontal na home e `/manifest.webmanifest` válido (quando executado contra o app local).
    - `.github/workflows/ci.yml` é YAML válido contendo `lint`, `typecheck`, unitários, service container `postgres:16` para integração e `next build` sem exigir `DATABASE_URL` nem segredos produtivos.
    - Todos os comandos de `lint`, `typecheck`, unitário e `build` passam localmente com código de saída `0`.
11. **Testes e comandos reais ou `a definir`:**
    - Unitário Vitest: `a definir` (script criado no `package.json` nesta task).
    - Integração Vitest: `a definir` (script criado no `package.json` nesta task).
    - E2E Playwright: `a definir` (script criado no `package.json` nesta task).
    - Lint / Typecheck / Build: `a definir` (provenientes de `TASK-INC0-001`).
12. **Autonomia:** `A`
13. **Riscos:** falha do passo de integração no CI antes da existência de testes em `tests/integration/` ou demora excessiva de download de navegadores Playwright no CI — configurar `passWithNoTests` apenas até `TASK-INC0-003` adicionar os testes reais de integração e manter Playwright no CI acionado de forma enxuta (ex.: apenas Chromium).
14. **Dependências:** `TASK-INC0-001`.
15. **Contexto mínimo para execução:** pipeline CI aderente ao `TECHNICAL_PLAN.md` Seção 13 e `QUALITY_PLAN.md` Seções 6, 9 e 12, garantindo `next build` independente de banco (`QRSK-009`).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 10, 13 e 14), `docs/testing/QUALITY_PLAN.md` (Seções 6, 7, 9 e 12).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-001`), `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`).
18. **Critério de bloqueio:** scripts de `lint`, `typecheck` ou `build` de `TASK-INC0-001` ausentes/quebrados ou bloqueio de ambiente impedindo instalação do Vitest/Playwright.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-002`.

---

### `TASK-INC0-003` — Configurar PostgreSQL 16 (Docker), Drizzle ORM, `platform_error_events` e `GET /api/health`

1. **ID único e título:** `TASK-INC0-003` — Configurar PostgreSQL 16 (Docker), Drizzle ORM, `platform_error_events` e `GET /api/health`.
2. **Objetivo:** prover persistência relacional portável em PostgreSQL 16 via Docker local, fluxo versionado de migrations Drizzle, tabela/gravador sanitizado `platform_error_events` (`TP-RVW-015`) e endpoint `GET /api/health` com verificação real de conectividade SQL.
3. **Escopo:**
   - Criar `docker-compose.yml` com serviço `postgres:16` (volume nomeado para dev + banco dedicado de testes `aprova_concursos_test`, mantendo portabilidade total via `DATABASE_URL` e `DATABASE_URL_TEST`).
   - Instalar `drizzle-orm`, `drizzle-kit` e driver PostgreSQL (`pg` + `@types/pg` ou `postgres`), configurar `drizzle.config.ts` (`schema: "./src/lib/db/schema/index.ts"`, `out: "./drizzle"`) e adicionar scripts de geração e aplicação de migrations no `package.json`.
   - Criar `src/lib/db/index.ts` com inicialização lazy-safe (nunca conecta durante `next build` sem `DATABASE_URL`).
   - Criar schema e migration inicial para `platform_error_events` (`id` UUID PK, `request_id`, `module`, `event`, `error_code` nullable, `message_sanitized`, `severity` enum `'warn' | 'error' | 'critical'`, `resolved` boolean default `false`, `created_at` com índice `created_at DESC`) e helper sanitizado `recordPlatformErrorEvent` em `src/lib/logger/` (incluindo rotina de *pruning* lazy de registros `> 30` dias conforme `TP-RVW-015`/`TP-RVW-017`).
   - Implementar `src/app/api/health/route.ts` (`export const dynamic = "force-dynamic"`) executando `SELECT 1`, retornando `200 OK` quando saudável e `503` em falha sem expor stack trace ou `DATABASE_URL`.
   - Atualizar `.env.example` (`DATABASE_URL`, `DATABASE_URL_TEST`), atualizar o passo de integração do `.github/workflows/ci.yml` para aplicar migrations Drizzle no `postgres:16` antes da suíte de integração e criar `tests/integration/health-and-errors.test.ts`.
4. **Fora de escopo:** tabelas de autenticação (`TASK-INC0-005`), tabelas de catálogo/questões/estudo/revisão/billing/rate-limit (`FEAT-001`–`FEAT-009`), tela admin de listagem de erros (`FEAT-009`) e banco gerenciado de produção (`FEAT-010`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `docker-compose.yml`, `drizzle.config.ts`, `package.json`, `.env.example`, `.github/workflows/ci.yml`, `src/lib/db/index.ts`, `src/lib/db/schema/index.ts`, `src/lib/db/schema/errors.ts`, `src/lib/logger/error-events.ts`, `drizzle/*`, `src/app/api/health/route.ts`, `tests/integration/health-and-errors.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-002` concluída e validada; daemon do Docker Desktop ativo no Windows para subir `postgres:16`.
9. **Passos sugeridos:**
   1. Conferir que o daemon Docker está respondendo (`docker info`); caso esteja parado/indisponível, bloquear e avisar o usuário.
   2. Criar `docker-compose.yml` (`postgres:16`, com init script criando database de teste se necessário) e atualizar `.env.example`.
   3. Instalar Drizzle ORM + `drizzle-kit` + driver PostgreSQL, configurar `drizzle.config.ts` e implementar `src/lib/db/index.ts` lazy-safe.
   4. Definir `src/lib/db/schema/errors.ts` (`platform_error_events`), gerar e aplicar a migration inicial em PostgreSQL 16 limpo.
   5. Implementar `recordPlatformErrorEvent` (sanitizando campos sensíveis e com *pruning* lazy > 30 dias) e `GET /api/health` (`force-dynamic`).
   6. Escrever `tests/integration/health-and-errors.test.ts` cobrindo `/api/health` (`200` e `503` sem vazar `DATABASE_URL`) e gravação sanitizada em `platform_error_events`; atualizar `.github/workflows/ci.yml` para rodar migrations + integração contra `postgres:16` e revalidar `next build` sem `DATABASE_URL`.
10. **Critérios de aceite verificáveis:**
    - `docker compose up -d` sobe `postgres:16` e migrations Drizzle aplicam sem erro em banco limpo.
    - `GET /api/health` retorna `200 OK` conectado ao banco e `503` em falha simulada sem vazar `DATABASE_URL` ou stack trace.
    - `recordPlatformErrorEvent` grava eventos sanitizados em `platform_error_events` sem vazar segredos/tokens e suporta limpeza de registros com mais de 30 dias.
    - `next build` continua passando sem `DATABASE_URL` (`QRSK-009`) e `.env` permanece fora do Git.
    - Testes de integração de saúde e `platform_error_events` passam contra `postgres:16`.
11. **Testes e comandos reais ou `a definir`:**
    - Migrations Drizzle: `a definir` (script criado no `package.json` nesta task).
    - Integração Vitest (`postgres:16`): `a definir` (de `TASK-INC0-002`).
    - Lint / Typecheck / Unitário / Build: `a definir` (de `TASK-INC0-001`/`002`).
12. **Autonomia:** `C` *(persistência relacional, migrations SQL versionadas, healthcheck e observabilidade de erros)*
13. **Riscos:** Docker Desktop desligado ou porta `5432` ocupada no host Windows; pool SQL abrindo conexão no import e quebrando `next build` sem banco — mitigar usando inicialização lazy e porta configurável via `.env`.
14. **Dependências:** `TASK-INC0-002`.
15. **Contexto mínimo para execução:** banco 100% portável via `DATABASE_URL`, observabilidade local enxuta via `platform_error_events` (`TP-RVW-015`) sem dependência externa no MVP.
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6.1 E, 8.1, 10, 12, 13 e 16), `docs/testing/QUALITY_PLAN.md` (`QRSK-009`, `QRSK-011`, Seção 9 e `QHML-001`).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-002`), `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`, `TP-RVW-015`, `TP-RVW-017`).
18. **Critério de bloqueio:** daemon do Docker indisponível na máquina local sem PostgreSQL 16 utilizável para validar migrations e testes de integração reais — finalizar como `blocked` informando o pré-requisito.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-003`.

---

### `TASK-INC0-004` — Implementar portas `StorageProvider` local (anti-Path Traversal + *magic bytes*) e `EmailProvider` console

1. **ID único e título:** `TASK-INC0-004` — Implementar portas `StorageProvider` local (anti-Path Traversal + *magic bytes*) e `EmailProvider` console.
2. **Objetivo:** implementar as interfaces plugáveis `StorageProvider` e `EmailProvider` com adaptadores 100% locais e rota `GET /api/media/[...key]` endurecida contra Path Traversal, symlinks e uploads falsificados (`TP-RVW-001`, `QRSK-003`).
3. **Escopo:**
   - Criar `src/lib/storage/types.ts` (`uploadImage`, `deleteObject`, `getPublicUrl`), `src/lib/storage/validation.ts` (validação obrigatória por ***magic bytes*** para `image/jpeg`, `image/png` e `image/webp`, limite máximo `2 MB`, geração de chave UUIDv4 sob prefixos permitidos `public/` e `questions/`), `src/lib/storage/local-disk-adapter.ts` (armazenando fora de `public/`) e factory `src/lib/storage/index.ts`.
   - Implementar `src/app/api/media/[...key]/route.ts` (`export const dynamic = "force-dynamic"`) com regex estrita de chave (bloqueando `..`, `\\`, caracteres de controle, segmentos vazios e caminhos absolutos), validação de que o caminho real (`realpath`/`path.resolve`) permanece estritamente dentro do diretório base sem seguir symlinks, e cabeçalhos `Content-Type` seguro, `X-Content-Type-Options: nosniff` e `Content-Security-Policy: default-src 'none'`.
   - Criar `src/lib/email/types.ts` exatamente com os 4 métodos definidos em `TECHNICAL_PLAN.md` Seção 8.2 (`sendEmailVerification`, `sendEmailChangeVerification`, `sendPasswordReset`, `sendPurchaseReceipt`), `src/lib/email/console-adapter.ts` (registrando envios em ambiente local/dev via logger estruturado sem vazar em produção) e factory `src/lib/email/index.ts`.
   - Atualizar `.env.example` (ex.: `LOCAL_STORAGE_DIR`) e garantir diretório local de uploads no `.gitignore`.
   - Escrever testes de segurança/integração `tests/integration/storage-media.test.ts` e unitários para validação de *magic bytes*/tamanho e `ConsoleEmailAdapter`.
4. **Fora de escopo:** adaptadores cloud (`S3CompatibleStorageProvider` / R2 e `ResendEmailProvider` — `FEAT-010`), UI de upload admin (`FEAT-002`), `PaymentProvider` (`FEAT-008`, `TP-RVW-007`) e `PostgresRateLimiter` (`FEAT-009`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `src/lib/storage/types.ts`, `src/lib/storage/validation.ts`, `src/lib/storage/local-disk-adapter.ts`, `src/lib/storage/index.ts`, `src/app/api/media/[...key]/route.ts`, `src/lib/email/types.ts`, `src/lib/email/console-adapter.ts`, `src/lib/email/index.ts`, `.env.example`, `.gitignore`, `tests/unit/storage-validation.test.ts`, `tests/integration/storage-media.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-002` concluída e validada (pode executar em paralelo a `TASK-INC0-003`).
9. **Passos sugeridos:**
   1. Definir interfaces `StorageProvider` e `EmailProvider` conforme `TECHNICAL_PLAN.md` Seção 8.2.
   2. Implementar validação binária de *magic bytes* (`JPEG`, `PNG`, `WEBP`), limite `2 MB` e geração de chave UUIDv4 em `src/lib/storage/validation.ts`.
   3. Implementar `LocalDiskStorageProvider` e `GET /api/media/[...key]` tratando corretamente separadores Windows (`\` vs `/`), symlinks e cabeçalhos `nosniff` + `Content-Security-Policy: default-src 'none'`.
   4. Implementar `ConsoleEmailAdapter` cobrindo os 4 contratos de e-mail (`sendEmailVerification`, `sendEmailChangeVerification`, `sendPasswordReset`, `sendPurchaseReceipt`).
   5. Escrever e executar testes automatizados cobrindo uploads válidos, arquivo com extensão `.png` mas bytes inválidos (SVG/texto/HTML), arquivo `> 2 MB`, leitura válida e ataques Path Traversal (`../`, `%2e%2e`, `\`, caminho absoluto, symlink).
10. **Critérios de aceite verificáveis:**
    - Upload aceita exclusivamente `image/jpeg`, `image/png` e `image/webp` confirmados por *magic bytes* até `2 MB`, gerando chave UUIDv4 sob `public/` ou `questions/`; rejeita MIME falsificado e arquivos `> 2 MB`.
    - `GET /api/media/[...key]` serve arquivo válido com `Content-Type` correto, `X-Content-Type-Options: nosniff` e `Content-Security-Policy: default-src 'none'`.
    - Tentativas de Path Traversal (`../`, `%2e%2e`, `\`, caminho absoluto ou symlink) retornam `400`/`403` e nunca leem fora da pasta configurada (comprovado em teste automatizado).
    - `ConsoleEmailAdapter` implementa os 4 métodos da interface `EmailProvider` e passa nos testes sem erro.
    - `lint`, `typecheck`, testes e `next build` (sem `DATABASE_URL`) passam com código `0`.
11. **Testes e comandos reais ou `a definir`:**
    - Unitários / Integração Vitest: `a definir` (de `TASK-INC0-002`).
    - Lint / Typecheck / Build: `a definir` (de `TASK-INC0-001`).
12. **Autonomia:** `C` *(segurança de upload, validação por magic bytes e mitigação de Path Traversal — `QRSK-003`)*
13. **Riscos:** tratamento incorreto de barras invertidas (`\`) ou symlinks no Windows — mitigar rejeitando `\` e `..` na entrada bruta antes de resolver e comparando `path.relative` + `lstat`/`realpath` dentro da pasta base.
14. **Dependências:** `TASK-INC0-002`.
15. **Contexto mínimo para execução:** portas desacopladas (`ADR-002`) permitindo migração transparente para Cloudflare R2 (UUIDv4 CDN) e Resend em `FEAT-010`, mantendo dev 100% local e seguro (`TP-RVW-001`).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6.2, 8.1, 8.2 e 9), `docs/testing/QUALITY_PLAN.md` (`QRSK-003`, Seções 7, 9 e `QHML-001`), `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-002`).
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-001`).
18. **Critério de bloqueio:** restrição de sistema operacional impedindo criação de diretório temporário de teste ou ambiguidade de rota conflitando em `src/app/api/`.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-004`.

---

### `TASK-INC0-005` — Configurar Better Auth sem `cookieCache`, verificação de e-mail, `role`/`status` travados, guards e `scripts/seed-admin.ts`

1. **ID único e título:** `TASK-INC0-005` — Configurar Better Auth sem `cookieCache`, verificação de e-mail, `role`/`status` travados, guards e `scripts/seed-admin.ts`.
2. **Objetivo:** implementar a infraestrutura de autenticação e autorização base no servidor com Better Auth + Drizzle/PostgreSQL incorporando integralmente as salvaguardas `TP-RVW-011` (`session.cookieCache` desabilitado, `requireEmailVerification: true`, papéis MVP `candidate`/`admin` e `status` travados com `input: false`, `scripts/seed-admin.ts` e guards `requireAuth`/`requireAdmin`).
3. **Escopo:**
   - Instalar `better-auth` e configurar `src/modules/auth/auth.ts` sobre Drizzle/PostgreSQL com:
     - `emailAndPassword.enabled: true` e **`requireEmailVerification: true`** conectado a `EmailProvider.sendEmailVerification` e `EmailProvider.sendPasswordReset`;
     - **`session.cookieCache` explicitamente desabilitado** (toda requisição autenticada consulta o PostgreSQL);
     - cookies `HttpOnly`, `SameSite=Lax`, `Secure` em produção e `BETTER_AUTH_SECRET` / `BETTER_AUTH_URL` via variáveis de ambiente;
     - `user.additionalFields`: `role` (`'candidate' | 'admin'`, default `'candidate'`, **`input: false`**), `status` (`'active' | 'suspended' | 'deleted'`, default `'active'`, **`input: false`**), `suspendedReason`, `suspendedAt`, `anonymizedAt`.
   - Criar schema e migration Drizzle em `src/lib/db/schema/auth.ts` (`users`, `sessions`, `accounts`, `verifications`) aderente ao `TECHNICAL_PLAN.md` Seção 6.1 (A) e exportá-lo em `src/lib/db/schema/index.ts`.
   - Expor `src/app/api/auth/[...all]/route.ts` (`export const dynamic = "force-dynamic"`) e criar cliente frontend `src/modules/auth/auth-client.ts`.
   - Implementar guards server-side em `src/modules/auth/guards.ts`: `getCurrentSession()`, `requireAuth()` (exige sessão ativa no PostgreSQL, `emailVerified === true` e `status === 'active'`) e `requireAdmin()` (exige também `role === 'admin'`).
   - Criar script CLI idempotente fora do bundle web `scripts/seed-admin.ts` (lendo `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD` e `ADMIN_SEED_NAME` de `.env`, criando/promovendo o primeiro `admin` já com `emailVerified = true`, sem credenciais hardcoded) + script no `package.json` e variáveis documentadas no `.env.example`.
   - Escrever testes de integração `tests/integration/auth.test.ts` (`QRSK-002`, `QHML-002`): cadastro envia link de verificação via `EmailProvider` e bloqueia login enquanto `email_verified = false`; após verificar, login funciona; payload de signup tentando enviar `role: 'admin'` ou `status: 'suspended'` é ignorado/rejeitado; remoção da sessão no banco invalida imediatamente a requisição seguinte (comprovando ausência de `cookieCache`); `scripts/seed-admin.ts` cria admin verificado de forma idempotente; `requireAuth()` bloqueia anônimos e `status !== 'active'`; `requireAdmin()` bloqueia anônimos e `candidate` e autoriza `admin`; recuperação de senha aciona `EmailProvider`.
4. **Fora de escopo:** telas de UI (`TASK-INC0-006`), limite de 1 sessão simultânea + `revoked_session_notices`, troca de e-mail verificada na conta, anonimização LGPD, `access_grants` e `requireActivePositionAccess` (`FEAT-003`), `PostgresRateLimiter` (`FEAT-009`), OAuth/login social (`futuro`).
5. **Trilha:** `completa`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `.env.example`, `src/lib/db/schema/auth.ts`, `src/lib/db/schema/index.ts`, `drizzle/*`, `src/modules/auth/auth.ts`, `src/modules/auth/auth-client.ts`, `src/modules/auth/guards.ts`, `src/app/api/auth/[...all]/route.ts`, `scripts/seed-admin.ts`, `tests/integration/auth.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-003` e `TASK-INC0-004` concluídas e validadas (`$pda-validate`).
9. **Passos sugeridos:**
   1. Instalar `better-auth` (e `tsx` se necessário para executar `scripts/seed-admin.ts`) e documentar `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` e variáveis opcionais de seed no `.env.example`.
   2. Criar `src/lib/db/schema/auth.ts` compatível com Better Auth + campos adicionais (`role`, `status`, `suspended_reason`, `suspended_at`, `anonymized_at`), gerar e aplicar a migration Drizzle em PostgreSQL 16 limpo.
   3. Configurar `src/modules/auth/auth.ts` com `cookieCache` desabilitado, `requireEmailVerification: true`, `input: false` em `role`/`status` e ganchos conectados a `EmailProvider`; expor `/api/auth/[...all]`.
   4. Implementar `src/modules/auth/guards.ts` (`getCurrentSession`, `requireAuth`, `requireAdmin`) com erros padronizados (`401`/`403`) e `src/modules/auth/auth-client.ts`.
   5. Implementar `scripts/seed-admin.ts` idempotente lendo credenciais apenas de variáveis de ambiente.
   6. Escrever e executar `tests/integration/auth.test.ts` contra `postgres:16` e confirmar que `next build` continua passando sem `DATABASE_URL` ou `BETTER_AUTH_SECRET` produtivos.
10. **Critérios de aceite verificáveis:**
    - Migration de `users`, `sessions`, `accounts` e `verifications` aplica limpo em PostgreSQL 16.
    - Cadastro gera e-mail de verificação via `ConsoleEmailAdapter` e impede login antes de verificar; tentativa de injetar `role: "admin"` ou `status` no cadastro é ignorada/rejeitada (`input: false`).
    - Revogar/apagar sessão no PostgreSQL derruba acesso na requisição imediatamente seguinte (sem cache em cookie).
    - `scripts/seed-admin.ts` cria ou promove o primeiro `admin` com `email_verified = true` de forma idempotente via env vars, sem senha fixa no código.
    - `requireAuth()` bloqueia anônimos, não verificados e suspensos/excluídos; `requireAdmin()` bloqueia anônimos e `candidate` (`401`/`403`) e autoriza `admin`.
    - `lint`, `typecheck`, testes unitários/integração e `next build` (sem `DATABASE_URL`) passam com código `0`.
11. **Testes e comandos reais ou `a definir`:**
    - Migrations Drizzle: `a definir` (de `TASK-INC0-003`).
    - Integração Vitest (`postgres:16`): `a definir` (de `TASK-INC0-002`/`003`).
    - Seed admin CLI: `a definir` (script criado no `package.json` nesta task).
    - Lint / Typecheck / Unitário / Build: `a definir` (de `TASK-INC0-001`/`002`).
12. **Autonomia:** `C` *(núcleo de identidade, segurança de sessões sem cache, verificação de e-mail, proteção contra escalação de privilégio e RBAC — `QRSK-002`, `TP-RVW-011`)*
13. **Riscos:** divergência de nomes de colunas/campos entre Better Auth e Drizzle adapter ou erro de import em `next build` quando `BETTER_AUTH_SECRET` não está definido no CI — validar diretamente contra a versão instalada do `better-auth` via testes de integração reais e manter inicialização build-safe.
14. **Dependências:** `TASK-INC0-003`, `TASK-INC0-004`.
15. **Contexto mínimo para execução:** autenticação local portável sobre PostgreSQL 16 (sem BaaS), exatamente 2 papéis no MVP (`candidate`/`admin`), verificação obrigatória de e-mail, `cookieCache` desabilitado e `role`/`status` server-only (`TP-RVW-011`).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6.1 A, 7 e 9), `docs/testing/QUALITY_PLAN.md` (`QRSK-002`, Seções 6, 9 e `QHML-002`), `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-003`).
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-011`).
18. **Critério de bloqueio:** incompatibilidade crítica entre a versão instalada de `better-auth` e o Drizzle adapter / Next.js 15+ que impeça desabilitar `cookieCache`, exigir verificação de e-mail ou travar `role` com `input: false` — pausar e reportar evidência antes de improvisar autenticação caseira.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-005`.

---

### `TASK-INC0-006` — Criar telas mobile-first de autenticação (Paper) e shells mínimos protegidos (`/conta` e `/admin`)

1. **ID único e título:** `TASK-INC0-006` — Criar telas mobile-first de autenticação (Paper) e shells mínimos protegidos (`/conta` e `/admin`).
2. **Objetivo:** entregar as telas mínimas mobile-first (`≥ 360px`) de cadastro, verificação de e-mail, login, logout e recuperação/redefinição de senha seguindo a linguagem visual do Paper, junto aos shells server-side protegidos `/conta` (`(candidate)`) e `/admin` (`(admin)`).
3. **Escopo:**
   - Criar páginas mobile-first em `src/app/(auth)/` alinhadas ao artboard `12 · Login, Verificação & Sessão Única` (`eVZ`) e aos Design Tokens do Paper (`01MB1HZ9JK3029EXA9DWT3209C`): `/login`, `/cadastro`, `/verificar-email` (feedback pós-cadastro e botão de reenvio), `/recuperar-senha` e `/redefinir-senha` — com validação Zod, alvos de toque `>= 44×44px`, estados explícitos de *loading*, erro amigável genérico (sem enumeração de contas) e sucesso.
   - Criar shell mínimo autenticado em `src/app/(candidate)/conta/page.tsx` (`export const dynamic = "force-dynamic"`, protegido no servidor por `requireAuth()`, exibindo nome, e-mail, status verificado, papel e botão de logout).
   - Criar shell mínimo administrativo em `src/app/(admin)/admin/layout.tsx` e `src/app/(admin)/admin/page.tsx` (`export const dynamic = "force-dynamic"`, protegido no servidor por `requireAdmin()`, redirecionando anônimos para `/login` e bloqueando `candidate` com `403`/redirecionamento seguro sem renderizar conteúdo admin).
   - Atualizar a home mínima `src/app/page.tsx` com links diretos para `/login`, `/cadastro` e `/conta` (sem construir a vitrine pública de concursos) e ampliar o smoke E2E Playwright `360×800` verificando renderização sem overflow em `/login` e `/cadastro` e redirecionamento de `/conta` e `/admin` quando anônimo.
4. **Fora de escopo:** banner/fluxo completo de sessão única (`revoked_session_notices`), troca de e-mail verificada, edição completa de perfil, exclusão LGPD e "Meus Preparatórios" (`FEAT-003`), CRUDs administrativos (`FEAT-001`/`002`), vitrine pública SEO (`FEAT-007`) e "Minhas Compras" (`FEAT-008`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `src/app/(auth)/layout.tsx`, `src/app/(auth)/login/page.tsx`, `src/app/(auth)/cadastro/page.tsx`, `src/app/(auth)/verificar-email/page.tsx`, `src/app/(auth)/recuperar-senha/page.tsx`, `src/app/(auth)/redefinir-senha/page.tsx`, `src/components/auth/*`, `src/app/(candidate)/conta/page.tsx`, `src/app/(admin)/admin/layout.tsx`, `src/app/(admin)/admin/page.tsx`, `src/app/page.tsx`, `tests/e2e/smoke.spec.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-005` concluída e validada (`$pda-validate TASK-INC0-005`).
9. **Passos sugeridos:**
   1. Consultar o artboard `12 · Login, Verificação & Sessão Única` (`eVZ`) do Paper (`01MB1HZ9JK3029EXA9DWT3209C`) para respeitar hierarquia, espaçamento, contraste e alvos de toque `>= 44×44px`.
   2. Implementar os formulários mobile-first de `/login`, `/cadastro`, `/verificar-email`, `/recuperar-senha` e `/redefinir-senha` integrados ao `auth-client.ts` com validação Zod e mensagens genéricas seguras.
   3. Implementar os Server Components protegidos `/conta` (`requireAuth`) e `/admin` (`requireAdmin`) com `export const dynamic = "force-dynamic"` e botão de logout.
   4. Atualizar `src/app/page.tsx` e `tests/e2e/smoke.spec.ts` para validar viewport `360×800` nas telas de autenticação e proteção das rotas `/conta` e `/admin`.
   5. Executar `lint`, `typecheck`, testes unitários, integração, smoke E2E e `next build` (sem `DATABASE_URL`).
10. **Critérios de aceite verificáveis:**
    - Usuário cadastra conta, recebe link de verificação no `ConsoleEmailAdapter`, verifica e-mail, faz login, acessa `/conta`, efetua logout, solicita recuperação e redefine senha.
    - Visitante anônimo ao abrir `/conta` ou `/admin` é redirecionado para `/login` sem expor conteúdo protegido; `candidate` ao abrir `/admin` é bloqueado sem renderizar o layout administrativo; `admin` acessa `/admin`.
    - Todas as telas de autenticação e shells renderizam sem rolagem horizontal em `360×800`, com estados visíveis de loading, erro genérico (sem enumeração) e sucesso, usando os Design Tokens do Paper.
    - `lint`, `typecheck`, testes e `next build` (sem `DATABASE_URL`) passam com código `0`.
11. **Testes e comandos reais ou `a definir`:**
    - Lint / Typecheck / Unitário / Integração / E2E Playwright / Build: `a definir` (comandos criados em `TASK-INC0-001`–`003`).
12. **Autonomia:** `B`
13. **Riscos:** vazar se um e-mail existe nas mensagens de erro de login/recuperação; renderização estática acidental em `/conta` ou `/admin` quebrando `next build` sem banco — mitigar com mensagens genéricas padronizadas e `export const dynamic = "force-dynamic"`.
14. **Dependências:** `TASK-INC0-005`.
15. **Contexto mínimo para execução:** foco mobile-first (`≥ 360px`) simples e acessível conforme Paper (`eVZ`), autorização sempre em Server Components (nunca apenas no cliente).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 4 e 7), `docs/testing/QUALITY_PLAN.md` (Seções 6, 7 e `QHML-002`), Design System no Paper (`https://app.paper.design/file/01MB1HZ9JK3029EXA9DWT3209C/Pa1`, artboard `12 · Login, Verificação & Sessão Única`).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-003`).
18. **Critério de bloqueio:** rotas `/api/auth/[...all]` ou guards de `TASK-INC0-005` falhando ou sem suporte ao fluxo de verificação de e-mail / reset de senha.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-006`.

---

### `TASK-INC0-007` — Atualizar `QUALITY_PLAN.md` (comandos reais `QCMD-001`–`007`) e `ARCHITECTURE_STANDARDS.md` pós-fundação

1. **ID único e título:** `TASK-INC0-007` — Atualizar `QUALITY_PLAN.md` (comandos reais `QCMD-001`–`007`) e `ARCHITECTURE_STANDARDS.md` pós-fundação.
2. **Objetivo:** consolidar na documentação canônica PDA os comandos exatos comprovados no `package.json`, `drizzle.config.ts`, `playwright.config.ts` e `.github/workflows/ci.yml` gerados durante o `INC-000`, além de preencher o template `docs/inputs/ARCHITECTURE_STANDARDS.md` com a stack e convenções efetivas do repositório.
3. **Escopo:**
   - Inspecionar literalmente `package.json`, `tsconfig.json`, `drizzle.config.ts`, `playwright.config.ts` e `.github/workflows/ci.yml` criados em `TASK-INC0-001`–`006`.
   - Atualizar a Seção 12 de `docs/testing/QUALITY_PLAN.md` substituindo `comando a definir` pelos comandos reais comprovados em **`QCMD-001` a `QCMD-007`** (e `QCMD-008` somente se existir script real de auditoria de contraste; caso contrário manter como `comando a definir`), mantendo **`QCMD-009` (Lighthouse 4G — `FEAT-010`)** como `comando a definir` / `bloqueado`.
   - Atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` removendo placeholders `TODO`/`a definir` já resolvidos com a stack real (`ADR-001`, `ADR-002`), fronteiras `src/app` → `src/modules/*` → `src/lib/*`, referência aos Design Tokens do Paper e comandos reais.
4. **Fora de escopo:** alterar qualquer arquivo de código-fonte, alterar `PRD.md`, `TECHNICAL_PLAN.md`, `DEVELOPMENT_PLAN.md` ou `TASK_BREAKDOWN.md`, ou gerar `README.md`/`AGENTS.md` (executado em seguida via `$pda-bootstrap`).
5. **Trilha:** `leve`
6. **Repositório-alvo:** `pda`
7. **Arquivos ou módulos prováveis:** `docs/testing/QUALITY_PLAN.md`, `docs/inputs/ARCHITECTURE_STANDARDS.md` (atualizados).
8. **Pré-condições:** `TASK-INC0-006` concluída e validada (`$pda-validate TASK-INC0-006`), com `package.json`, configs e CI estáveis e verdes.
9. **Passos sugeridos:**
   1. Ler integralmente `package.json`, `drizzle.config.ts`, `playwright.config.ts` e `.github/workflows/ci.yml`.
   2. Atualizar `QCMD-001`–`QCMD-007` (e cabeçalho/status da Seção 12) em `docs/testing/QUALITY_PLAN.md` copiando exatamente os comandos comprovados e a fonte da evidência.
   3. Atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` refletindo a stack confirmada, organização modular, Design System do Paper e comandos reais.
   4. Conferir via `git diff` que somente `docs/testing/QUALITY_PLAN.md` e `docs/inputs/ARCHITECTURE_STANDARDS.md` foram modificados.
10. **Critérios de aceite verificáveis:**
    - Todos os comandos registrados em `QCMD-001`–`QCMD-007` e em `ARCHITECTURE_STANDARDS.md` correspondem literalmente aos scripts presentes no `package.json` e `.github/workflows/ci.yml`.
    - `QCMD-009` (e `QCMD-008`, se sem script) permanecem honestamente marcados como `comando a definir`.
    - Apenas `docs/testing/QUALITY_PLAN.md` e `docs/inputs/ARCHITECTURE_STANDARDS.md` foram alterados nesta task (zero alterações em código ou outros docs PDA).
11. **Testes e comandos reais ou `a definir`:** conferência literal 1-para-1 contra `package.json` e `.github/workflows/ci.yml` + revisão de `git diff` (sem alteração de código; comandos do `package.json`: `a definir` até `TASK-INC0-001`–`003`).
12. **Autonomia:** `A`
13. **Riscos:** registrar comando aproximado que não corresponde literalmente ao `package.json` — mitigar copiando os scripts exatos inspecionados nos arquivos reais.
14. **Dependências:** `TASK-INC0-006`.
15. **Contexto mínimo para execução:** fechamento documental do `INC-000` garantindo que `$pda-bootstrap`, `$pda-prepare FEAT-001` e `$pda-validate` consumam comandos reais comprovados.
16. **Referências obrigatórias:** `docs/testing/QUALITY_PLAN.md` (Seções 12 e 14), `docs/inputs/ARCHITECTURE_STANDARDS.md`.
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN.md` (Seção 3 e 19.2).
18. **Critério de bloqueio:** ausência de `package.json`, `drizzle.config.ts`, `playwright.config.ts` ou `.github/workflows/ci.yml` criados nas tasks anteriores.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-007`.

---

## 8. Riscos, bloqueios e critérios para iniciar a execução

### Critérios para iniciar a execução do Incremento 0
1. Confirmação humana para iniciar a implementação com `$pda-run TASK-INC0-001` (P-15) seguida de validação independente com `$pda-validate TASK-INC0-001` (P-16).
2. Garantir o daemon do **Docker Desktop** ativo no Windows antes de executar `TASK-INC0-003` e `TASK-INC0-005` (`Docker v29.9.3` já instalado localmente).

### Riscos e mitigações específicas do `INC-000`
- **Aumento acidental de escopo na fundação:** nenhuma task do `INC-000` inclui `PaymentProvider`, `PostgresRateLimiter`, sessão única/`revoked_session_notices`, LGPD, `access_grants`, catálogo ou questões — qualquer tentativa de antecipar regra de negócio deve ser bloqueada até `$pda-prepare FEAT-001`/`003`.
- **Quebra de `next build` sem banco no CI (`QRSK-009`):** mitigado explicitamente em `TASK-INC0-001`, `002`, `003`, `005` e `006` com `export const dynamic = "force-dynamic"`, cliente Drizzle lazy-safe e validação contínua sem `DATABASE_URL`.
- **Brechas iniciais de segurança (`QRSK-002`, `QRSK-003`):** mitigadas desde a fundação com validação de *magic bytes* + anti-Path Traversal em `TASK-INC0-004` e `cookieCache` desabilitado + `requireEmailVerification: true` + `role`/`status` com `input: false` em `TASK-INC0-005`.
- **Retrabalho visual:** mitigado ao incorporar os Design Tokens oficiais do Paper (`01MB1HZ9JK3029EXA9DWT3209C`, `contentHash.tokens: 91a95d2e`) já em `TASK-INC0-001` e alinhar as telas de autenticação ao artboard `12 · Login, Verificação & Sessão Única` em `TASK-INC0-006`.

---

## 9. Registro de alterações desta versão

- **v1.0 (2026-12-23):** criação inicial do Task Breakdown do `INC-000` sobre o PRD/Plano Técnico/Roadmap antigos (papéis `student`/`admin`, sem verificação obrigatória de e-mail, sem `cookieCache` desabilitado, sem `platform_error_events`, sem `manifest.ts`, sem módulo `review`, sem Playwright base nem `postgres:16` no CI).
- **v2.0 (2026-12-29):** reemissão completa sobre `TECHNICAL_PLAN.md` v2.1 (`aprovado`), `DEVELOPMENT_PLAN.md` v2.0, `QUALITY_PLAN.md` v2.0 e o Design System concluído no Paper (`01MB1HZ9JK3029EXA9DWT3209C`), incorporando: Design Tokens do Paper e `src/app/manifest.ts` + pasta `src/modules/review` (`TASK-INC0-001`); Playwright base `360×800` e service container `postgres:16` no CI (`TASK-INC0-002`); Docker `postgres:16` confirmado + tabela/gravador `platform_error_events` (`TASK-INC0-003`); validação por *magic bytes* + `CSP: default-src 'none'` e os 4 contratos de `EmailProvider` (`TASK-INC0-004`); Better Auth endurecido (`cookieCache` desabilitado, `requireEmailVerification: true`, papéis `candidate`/`admin` + `status` com `input: false` e `scripts/seed-admin.ts` — `TASK-INC0-005`); telas mobile-first de auth incluindo `/verificar-email` e `(candidate)/conta` alinhadas ao Paper (`TASK-INC0-006`); e atualização de `QCMD-001`–`QCMD-007` + `ARCHITECTURE_STANDARDS.md` (`TASK-INC0-007`).
