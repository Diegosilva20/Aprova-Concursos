# Task Breakdown — Incremento 0 (`INC-000`) — Aprova Concursos

## 1. Cabeçalho

- **Projeto:** Aprova Concursos (`project_id: aprova-concursos`, modo `single-repo`)
- **Incremento:** `INC-000` — Fundação Local (`FND-001`, `FND-002`, `FND-003`)
- **Status:** Pronto para revisão e execução incremental via `$pda-run` (P-15)
- **Versão:** 1.0
- **Data:** 2026-12-23
- **Fontes lidas:**
  - `.pda-workspace.yaml` (`single-repo`, `repositories.pda = "."`, `repositories.app = "."`)
  - `docs/planning/DEVELOPMENT_PLAN.md` (v1.0, 2026-12-23 — Seções 5, 6, 8, 9, 11, 13, 17 e 18)
  - `docs/architecture/TECHNICAL_PLAN.md` (v1.0, 2026-12-23 — Seções 4, 5, 6, 7, 8, 9, 10, 12, 13 e 17)
  - `docs/testing/QUALITY_PLAN.md` (v1.0, 2026-12-23 — Seções 4, 6, 7, 9, 12 e 13)
  - `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (achados aplicáveis ao `INC-000`: `TP-RVW-001`, `TP-RVW-006`, `TP-RVW-007`)
- **Nível de confiança:** Alto para o fatiamento e dependências técnicas; condicionado apenas à confirmação prévia de Docker Desktop vs. PostgreSQL nativo na máquina local antes de `TASK-INC0-003`.

---

## 2. Objetivo e limites do Incremento 0

### Objetivo
Estabelecer exclusivamente a **fundação executável local** necessária para iniciar o Bloco 1A (`INC-001` — `FEAT-001` a `FEAT-006`): projeto Next.js App Router + TypeScript + Tailwind/shadcn, estrutura modular, harness de testes/CI seguro sem banco, PostgreSQL local + Drizzle ORM + `/api/health`, portas plugáveis locais de mídia (com proteção anti-Path Traversal) e e-mail, e autenticação base Better Auth com papéis `student`/`admin` e telas iniciais.

### Limites estritos (o que NÃO entra no `INC-000`)
- Nenhuma capacidade de negócio que exija `FEATURE_SPEC.md` (catálogo de concursos/cargos, banco de questões, importador JSON, `access_grants`/cortesia, Modo Estudo, Modo Simulado, degustação ou cobrança Pix).
- Nenhum adaptador comercial ou de produção (`PaymentProvider`, `MockPaymentAdapter`, Mercado Pago, rate limiter comercial, S3/R2, Resend ou Dockerfile de produção) — respeitando `TP-RVW-007` e mantendo a hospedagem de produção adiada para `FEAT-010` (`INC-003`).
- Nenhuma atualização de `PROJECT_STATE.md` durante a criação deste documento (responsabilidade futura de `$pda-run` / `$pda-validate`).

---

## 3. Premissas confirmadas, pendências e decisões necessárias

- **Premissas confirmadas nas fontes:**
  - Repositório único (`single-repo`), com papel `app` (`.`) para código e `pda` (`.`) para `docs/`.
  - Stack base: Next.js (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui + PostgreSQL 16 + Drizzle ORM + Zod + Better Auth + Vitest.
  - Ambiente de execução do `INC-000`: 100% local, sem necessidade de conta cloud paga ou credenciais de pagamento.
  - Nenhum codebase existe ainda (`package.json`, `tsconfig.json`, `drizzle.config.ts` e pipelines ausentes → todos os comandos permanecem marcados como `a definir` até serem criados na execução).
- **Pendências / Decisões necessárias antes ou durante `INC-000`:**
  1. **PostgreSQL local (`TASK-INC0-003`):** confirmar se Docker Desktop está instalado e ativo para `docker-compose.yml`, ou se será usado PostgreSQL instalado nativamente no Windows (ambos suportados via `DATABASE_URL`).
  2. **Nome do gerenciador de pacotes (`TASK-INC0-001`):** definir/padronizar `npm` (padrão Node.js local) ou `pnpm` na criação do `package.json`.

---

## 4. Estratégia de decomposição e convenção de IDs

- **Fatiamento em diffs pequenos e revisáveis:** as 3 fundações de planejamento (`FND-001`, `FND-002`, `FND-003`) foram quebradas em **7 tarefas executáveis pequenas** (`TASK-INC0-001` a `TASK-INC0-007`), separando claramente scaffold/UI base, testes/CI, persistência/health, storage/e-mail locais, backend de autenticação/RBAC, telas de autenticação e sincronização documental de comandos reais.
- **Convenção canônica de IDs:**
  - `INC-000` e `FND-001`..`FND-003` servem **apenas** para organização de planejamento e **nunca** são argumentos de `$pda-run`.
  - Todas as tarefas executáveis deste documento usam exatamente `TASK-INC0-###` (de `TASK-INC0-001` a `TASK-INC0-007`), executáveis via `$pda-run TASK-INC0-###`.
  - Referências a capacidades futuras usam exclusivamente `FEAT-###` (cujos breakdowns residirão em `docs/features/<FEAT-ID>/TASK_BREAKDOWN.md`).
- **Repositório-alvo único por task:** em `single-repo`, tasks de código apontam para `app` e tasks puramente documentais apontam para `pda`.

---

## 5. Ordem de execução e grafo/matriz de dependências

```text
TASK-INC0-001 (Scaffold Next.js + Tailwind/shadcn + estrutura modular)
      │
      ▼
TASK-INC0-002 (Vitest smoke + CI mínimo seguro sem banco)
      │
      ├─────────────────────────────┐
      ▼                             ▼
TASK-INC0-003                 TASK-INC0-004
(PostgreSQL local + Drizzle   (StorageProvider local seguro
 + /api/health)                + EmailProvider console)
      │                             │
      └──────────────┬──────────────┘
                     ▼
TASK-INC0-005 (Better Auth + schema auth + guards requireAuth/requireAdmin + seed admin)
                     │
                     ▼
TASK-INC0-006 (Telas mobile-first de auth + shells mínimos /conta e /admin)
                     │
                     ▼
TASK-INC0-007 (Atualização documental: QCMD reais no QUALITY_PLAN + ARCHITECTURE_STANDARDS)
```

| Ordem | ID | Fundação | Depende de | Desbloqueia | Paralelizável? |
|---|---|---|---|---|---|
| 1 | `TASK-INC0-001` | `FND-001` | Nenhuma | `TASK-INC0-002` | Não |
| 2 | `TASK-INC0-002` | `FND-001` | `TASK-INC0-001` | `TASK-INC0-003`, `TASK-INC0-004` | Não |
| 3 | `TASK-INC0-003` | `FND-002` | `TASK-INC0-002` | `TASK-INC0-005` | Sim (com `004`) |
| 4 | `TASK-INC0-004` | `FND-002` | `TASK-INC0-002` | `TASK-INC0-005` | Sim (com `003`) |
| 5 | `TASK-INC0-005` | `FND-003` | `TASK-INC0-003`, `TASK-INC0-004` | `TASK-INC0-006` | Não |
| 6 | `TASK-INC0-006` | `FND-003` | `TASK-INC0-005` | `TASK-INC0-007` | Não |
| 7 | `TASK-INC0-007` | `FND-001`..`003` | `TASK-INC0-006` | Início de `INC-001` (`FEAT-001`) | Não |

---

## 6. Resumo de tasks por trilha e repositório-alvo

| ID | Título resumido | Fundação | Trilha | Repositório-alvo | Autonomia |
|---|---|---|---|---|---|
| `TASK-INC0-001` | Scaffold Next.js, TypeScript, Tailwind/shadcn, módulos e logger | `FND-001` | `média` | `app` | `B` |
| `TASK-INC0-002` | Harness Vitest (smoke) e CI mínimo seguro sem banco | `FND-001` | `leve` | `app` | `A` |
| `TASK-INC0-003` | PostgreSQL local, Drizzle ORM, migrations base e `/api/health` | `FND-002` | `média` | `app` | `C` |
| `TASK-INC0-004` | Portas `StorageProvider` local anti-Path Traversal e `EmailProvider` console | `FND-002` | `média` | `app` | `C` |
| `TASK-INC0-005` | Better Auth sobre Drizzle, schema auth, guards server-side e seed admin | `FND-003` | `completa` | `app` | `C` |
| `TASK-INC0-006` | Telas mobile-first de autenticação e shells mínimos `/conta` e `/admin` | `FND-003` | `média` | `app` | `B` |
| `TASK-INC0-007` | Registrar comandos reais (`QCMD-001`–`006`) e stack em docs PDA | `FND-001`..`003` | `leve` | `pda` | `A` |

- **Por trilha:** `leve`: 2 (`002`, `007`) | `média`: 4 (`001`, `003`, `004`, `006`) | `completa`: 1 (`005`).
- **Por repositório-alvo:** `app`: 6 (`001`–`006`) | `pda`: 1 (`007`).

---

## 7. Catálogo completo das tasks

---

### `TASK-INC0-001` — Inicializar scaffold Next.js App Router, TypeScript strict, Tailwind/shadcn, estrutura modular e logger

1. **ID único e título:** `TASK-INC0-001` — Inicializar scaffold Next.js App Router, TypeScript strict, Tailwind/shadcn, estrutura modular e logger.
2. **Objetivo:** criar a base executável da aplicação web full-stack em `single-repo`, com layout mobile-first mínimo, tipagem estrita, estrutura de diretórios por domínio e logger estruturado seguro.
3. **Escopo:**
   - Criar `package.json` com Next.js (App Router), React, TypeScript (strict), Tailwind CSS, Zod, ESLint e componentes base do shadcn/ui (ex.: `button`, `card`, `input`, `label`).
   - Configurar `tsconfig.json` (com alias `@/*` apontando para `src/*`), `next.config.ts` (com suporte portável `output: "standalone"` ou configurável) e `.gitignore` protegendo `.env*` (exceto `.env.example`), `node_modules`, `.next` e diretório local de uploads.
   - Criar `.env.example` documentando variáveis locais mínimas sem valores sensíveis reais.
   - Criar estrutura vazia/inicial de módulos (`src/modules/{auth,catalog,questions,study,billing,admin}`) e infraestrutura (`src/lib/logger/` com mascaramento de campos sensíveis).
   - Criar `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx` (placeholder mobile-first responsivo a partir de 360px) e `manifest.json` básico instalável (`RNF01`, sem Service Worker).
4. **Fora de escopo:** configuração de Vitest/CI (`TASK-INC0-002`), banco/Drizzle (`TASK-INC0-003`), storage/e-mail (`TASK-INC0-004`), autenticação (`TASK-INC0-005`), qualquer tela ou regra de concurso/questões/pagamentos, e alteração de arquivos em `docs/` ou `prd.md`.
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.*`, `postcss.config.*`, `components.json`, `.gitignore`, `.env.example`, `public/manifest.json`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/ui/*`, `src/lib/logger/index.ts`, `src/lib/utils.ts`, diretórios `src/modules/*` (novos).
8. **Pré-condições:** Node.js 20+ disponível (verificado v24 no ambiente) e preservação integral de `.pda-workspace.yaml`, `prd.md` e `docs/`.
9. **Passos sugeridos:**
   1. Conferir `git status` e preservar arquivos existentes na raiz (`prd.md`, `.pda-workspace.yaml`, `docs/`).
   2. Inicializar `package.json` e dependências base (Next.js, React, TypeScript, Tailwind CSS, Zod, shadcn/ui/Radix, ESLint).
   3. Configurar `tsconfig.json` em modo `strict`, `next.config.ts`, `.gitignore` e `.env.example`.
   4. Criar `src/lib/logger/index.ts` (JSON estruturado com redaction de chaves sensíveis como `password`, `token`, `secret`, `authorization`).
   5. Criar estrutura de pastas `src/modules/*` e página inicial mínima responsiva em 360px + `public/manifest.json`.
   6. Executar scripts reais de lint, typecheck e build criados no `package.json` para validar o scaffold.
10. **Critérios de aceite verificáveis:**
    - `package.json`, `tsconfig.json`, `next.config.ts`, `.env.example` e `.gitignore` existem e não contêm segredos.
    - Estrutura `src/modules/{auth,catalog,questions,study,billing,admin}` e `src/lib/logger/index.ts` existem.
    - Aplicação sobe localmente e renderiza `src/app/page.tsx` sem erros de console e sem rolagem horizontal em 360px.
    - Lint, verificação de tipos TypeScript e build de produção executam com código de saída `0` sem exigir `DATABASE_URL`.
    - Nenhum arquivo em `docs/` ou `prd.md` foi alterado.
11. **Testes e comandos reais ou `a definir`:**
    - Lint: `a definir` (definir script em `package.json` nesta task).
    - Typecheck: `a definir` (definir script em `package.json` nesta task).
    - Build: `a definir` (definir script em `package.json` nesta task).
12. **Autonomia:** `B`
13. **Riscos:** sobrescrever acidentalmente arquivos existentes na raiz (`prd.md`, `docs/`) ao rodar ferramentas de scaffolding — criar/instalar de forma controlada preservando a raiz.
14. **Dependências:** nenhuma (primeira task executável do `INC-000`).
15. **Contexto mínimo para execução:** monólito modular Next.js App Router em `single-repo`, mobile-first a partir de 360px, sem modo offline/Service Worker e sem dependências de hospedagem de produção.
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 4, 5 e 10), `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-001`).
17. **Referências condicionais:** `docs/testing/QUALITY_PLAN.md` (Seções 9 e 12), `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`, `TP-RVW-007`).
18. **Critério de bloqueio:** conflito de ambiente/rede impedindo instalação de pacotes ou ambiguidade sobre gerenciador de pacotes que impeça criar `package.json` de forma reproduzível.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-001`.

---

### `TASK-INC0-002` — Configurar Vitest (smoke unitário) e workflow de CI mínimo seguro sem banco

1. **ID único e título:** `TASK-INC0-002` — Configurar Vitest (smoke unitário) e workflow de CI mínimo seguro sem banco.
2. **Objetivo:** estabelecer o harness de testes automatizados (Vitest) e a pipeline mínima de CI no GitHub Actions executando lint, typecheck, testes unitários e build sem depender de banco conectado (`TP-RVW-006`).
3. **Escopo:**
   - Instalar e configurar `vitest` (com suporte a alias `@/*` de `tsconfig.json`) e separar scripts claros para testes unitários e futuros testes de integração em `package.json`.
   - Criar testes unitários smoke para `src/lib/logger/` (incluindo verificação obrigatória de redaction de campos sensíveis — `QRSK-002`/Seção 6 do `QUALITY_PLAN.md`) e utilitários base.
   - Criar `.github/workflows/ci.yml` disparado em `push`/`pull_request` executando instalação de dependências, lint, typecheck, testes unitários e `next build` (sem requerer `DATABASE_URL`).
4. **Fora de escopo:** Playwright E2E (adicionado quando entrarem fluxos de UI em `FEAT-004`), PostgreSQL no CI (estendido quando entrarem testes de integração em `TASK-INC0-003`/`TASK-INC0-005`), deploy/CD (reservado a `FEAT-010`).
5. **Trilha:** `leve`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `vitest.config.ts`, `tests/unit/logger.test.ts`, `.github/workflows/ci.yml` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-001` concluída e validada.
9. **Passos sugeridos:**
   1. Instalar Vitest e configurar `vitest.config.ts` resolvendo `@/*` e distinguindo diretório `tests/unit` de `tests/integration`.
   2. Adicionar scripts de teste no `package.json`.
   3. Escrever `tests/unit/logger.test.ts` validando estrutura JSON e mascaramento de `password`, `token`, `secret` e `authorization`.
   4. Criar `.github/workflows/ci.yml` executando lint, typecheck, testes unitários e build com Node LTS.
   5. Executar localmente todos os passos do CI para confirmar passagem limpa.
10. **Critérios de aceite verificáveis:**
    - Suíte unitária Vitest executa e passa verificando que segredos não aparecem em texto puro no logger.
    - `.github/workflows/ci.yml` é YAML válido e contém exatamente os passos de lint, typecheck, testes unitários e build sem exigir segredos de produção ou `DATABASE_URL`.
    - Todos os scripts declarados no workflow executam localmente com código de saída `0`.
11. **Testes e comandos reais ou `a definir`:**
    - Unitário Vitest: `a definir` (criado nesta task).
    - Lint / Typecheck / Build: `a definir` (provenientes de `TASK-INC0-001`).
12. **Autonomia:** `A`
13. **Riscos:** divergência de versão do Node entre local e CI ou falha de `next build` sem variáveis de ambiente — fixar Node 20/22 LTS no workflow e garantir que o build não leia variáveis obrigatórias de runtime.
14. **Dependências:** `TASK-INC0-001`.
15. **Contexto mínimo para execução:** pipeline leve conforme `TECHNICAL_PLAN.md` Seção 13 e `TP-RVW-006`, garantindo higiene de logs (`QUALITY_PLAN.md` Seção 6).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 10, 13 e 14), `docs/testing/QUALITY_PLAN.md` (Seções 6, 9 e 12).
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`).
18. **Critério de bloqueio:** scripts de lint/typecheck/build de `TASK-INC0-001` ausentes ou quebrados.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-002`.

---

### `TASK-INC0-003` — Configurar PostgreSQL local, Drizzle ORM, migrations base e endpoint `/api/health`

1. **ID único e título:** `TASK-INC0-003` — Configurar PostgreSQL local, Drizzle ORM, migrations base e endpoint `/api/health`.
2. **Objetivo:** prover persistência relacional portável via `DATABASE_URL` (PostgreSQL 16 local), fluxo versionado de migrations com Drizzle ORM e endpoint de saúde `/api/health` com verificação real de conectividade SQL.
3. **Escopo:**
   - Criar `docker-compose.yml` enxuto com serviço `postgres:16` (porta local e volume nomeado, mantendo compatibilidade total com PostgreSQL nativo via `DATABASE_URL` e banco separado de teste `DATABASE_URL_TEST`).
   - Instalar `drizzle-orm`, `drizzle-kit` e driver PostgreSQL (`pg` / `postgres`), configurar `drizzle.config.ts` apontando para `src/lib/db/schema/` e diretório `drizzle/`.
   - Criar `src/lib/db/index.ts` (pool/cliente lazy-safe para não quebrar `next build` sem banco) e `src/lib/db/schema/index.ts` + migration base mínima de validação.
   - Implementar `src/app/api/health/route.ts` (`export const dynamic = "force-dynamic"`) executando `SELECT 1`, retornando HTTP `200` com JSON de status quando saudável e HTTP `503` quando indisponível (sem expor stack trace ou `DATABASE_URL`).
   - Atualizar `.env.example` com `DATABASE_URL` e `DATABASE_URL_TEST` e adicionar testes de integração para `/api/health` (sucesso e falha simulada).
4. **Fora de escopo:** tabelas de domínio de concursos, questões, pedidos ou autenticação (`TASK-INC0-005` e `FEAT-001`+); qualquer configuração de banco em nuvem (Neon/VPS de produção reservada a `FEAT-010`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `docker-compose.yml`, `drizzle.config.ts`, `package.json`, `.env.example`, `src/lib/db/index.ts`, `src/lib/db/schema/index.ts`, `drizzle/*`, `src/app/api/health/route.ts`, `tests/integration/health.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-002` concluída e confirmação se há Docker Desktop ou PostgreSQL nativo disponível na máquina para rodar o teste de integração.
9. **Passos sugeridos:**
   1. Verificar disponibilidade de PostgreSQL local (Docker ou nativo); se indisponível, bloquear e solicitar decisão humana antes de prosseguir.
   2. Criar `docker-compose.yml` com `postgres:16` (banco principal + suporte a banco de teste) e atualizar `.env.example`.
   3. Configurar `drizzle.config.ts`, scripts de migration no `package.json` e módulo `src/lib/db/index.ts` seguro em tempo de build.
   4. Gerar e aplicar migration inicial em banco limpo.
   5. Implementar `GET /api/health` com `force-dynamic` e mascaramento de erros internos no retorno HTTP.
   6. Escrever e executar teste de integração de `/api/health` e revalidar `next build` sem `DATABASE_URL`.
10. **Critérios de aceite verificáveis:**
    - Migrations Drizzle aplicam sem erro em PostgreSQL limpo.
    - `GET /api/health` retorna `200 OK` quando conectado ao PostgreSQL e `503` sem vazar `DATABASE_URL` ou stack trace quando a consulta falha.
    - `next build` continua passando sem `DATABASE_URL` definida (`QRSK-009`).
    - `.env` permanece fora do Git; apenas `.env.example` é versionado.
11. **Testes e comandos reais ou `a definir`:**
    - Migrations Drizzle: `a definir` (definir script em `package.json` nesta task).
    - Integração `/api/health`: `a definir` (script de integração Vitest criado nesta task).
    - Lint / Typecheck / Build: `a definir` (de `TASK-INC0-001`/`002`).
12. **Autonomia:** `C` *(envolve banco de dados, migrations e decisão de runtime local Docker vs. Postgres nativo)*
13. **Riscos:** Docker Desktop ausente ou porta `5432` ocupada por PostgreSQL local; inicialização ansiosa do pool quebrando `next build` no CI.
14. **Dependências:** `TASK-INC0-002`.
15. **Contexto mínimo para execução:** banco 100% portável via `DATABASE_URL`, sem acoplamento a Neon/Supabase/VPS nesta etapa (`TECHNICAL_PLAN.md` Seções 6 e 12).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6, 8.1, 12 e 16), `docs/testing/QUALITY_PLAN.md` (Seções 8, 9 e `QHML-001`).
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-006`).
18. **Critério de bloqueio:** ausência simultânea de Docker e de PostgreSQL nativo utilizável no ambiente local impede validar migrations e `/api/health` — finalizar como `blocked` informando o pré-requisito ao usuário.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-003`.

---

### `TASK-INC0-004` — Implementar portas `StorageProvider` (disco local anti-Path Traversal) e `EmailProvider` (console)

1. **ID único e título:** `TASK-INC0-004` — Implementar portas `StorageProvider` (disco local anti-Path Traversal) e `EmailProvider` (console).
2. **Objetivo:** criar as interfaces plugáveis `StorageProvider` e `EmailProvider` com adaptadores 100% locais e rota controlada `GET /api/media/[...key]` blindada contra Path Traversal e uploads inválidos (`TP-RVW-001` / `QRSK-003`).
3. **Escopo:**
   - Criar `src/lib/storage/types.ts` (`uploadImage`, `deleteObject`, `getPublicUrl`), `src/lib/storage/local-disk-adapter.ts` e factory `src/lib/storage/index.ts`.
   - Aplicar validação rigorosa no upload: apenas MIME types `image/jpeg`, `image/png`, `image/webp` (validando extensão/assinatura básica), tamanho máximo configurável (padrão 2 MB) e geração de chave UUID sob prefixos permitidos (`public/` e `questions/`).
   - Implementar `src/app/api/media/[...key]/route.ts` (`force-dynamic`) com validação estrita de `key` (regex segura proibindo `..`, `\\`, caracteres de controle e symlinks), verificação de que `path.resolve` permanece estritamente dentro do diretório base configurado e cabeçalhos `X-Content-Type-Options: nosniff` + `Content-Type` seguro.
   - Criar `src/lib/email/types.ts` (`sendPasswordReset`, `sendPurchaseConfirmation`), `src/lib/email/console-adapter.ts` e factory `src/lib/email/index.ts` (imprimindo assunto/destinatário/URL apenas em ambiente dev via logger controlado).
   - Criar testes automatizados de segurança cobrindo upload válido, rejeição de MIME/tamanho inválidos, leitura válida e rejeição (`400`/`403`) de Path Traversal (`../`, `%2e%2e`, caminho absoluto, symlink).
4. **Fora de escopo:** adaptadores de nuvem (`S3CompatibleStorageProvider`, `ResendEmailProvider` — reservados a `FEAT-010`), interface de upload no painel admin (`FEAT-002`) e `PaymentProvider` (`FEAT-008`, `TP-RVW-007`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `src/lib/storage/types.ts`, `src/lib/storage/local-disk-adapter.ts`, `src/lib/storage/index.ts`, `src/app/api/media/[...key]/route.ts`, `src/lib/email/types.ts`, `src/lib/email/console-adapter.ts`, `src/lib/email/index.ts`, `.env.example`, `tests/integration/storage-media.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-002` concluída (pode rodar em paralelo a `TASK-INC0-003`).
9. **Passos sugeridos:**
   1. Definir interfaces `StorageProvider` e `EmailProvider` conforme `TECHNICAL_PLAN.md` Seção 8.2.
   2. Implementar `LocalDiskStorageProvider` com validação de MIME, tamanho máximo (2 MB), chaves UUID e verificação de caminho base seguro.
   3. Implementar `GET /api/media/[...key]` bloqueando qualquer tentativa de escape de diretório e adicionando `X-Content-Type-Options: nosniff`.
   4. Implementar `ConsoleEmailProvider` para fluxos locais de recuperação de senha e testes.
   5. Garantir que o diretório local de uploads esteja listado no `.gitignore`.
   6. Escrever e executar testes de segurança/integração de storage, `/api/media` e e-mail console.
10. **Critérios de aceite verificáveis:**
    - Upload aceita `image/jpeg`, `image/png` e `image/webp` até 2 MB gerando chave UUID sob prefixo válido; rejeita arquivos acima do limite ou MIME não permitido.
    - `GET /api/media/[...key]` serve imagem salva com `Content-Type` correto e `X-Content-Type-Options: nosniff`.
    - Requisições com `..`, `%2e%2e`, barras invertidas, caminhos absolutos ou arquivo inexistente nunca leem fora da pasta de mídia e retornam `400`/`403`/`404` conforme o caso (comprovado em teste automatizado).
    - `ConsoleEmailProvider` registra envio em ambiente local sem erro e satisfaz a interface `EmailProvider`.
11. **Testes e comandos reais ou `a definir`:**
    - Testes de segurança/integração de storage e mídia: `a definir` (Vitest de `TASK-INC0-002`).
    - Lint / Typecheck / Build: `a definir` (de `TASK-INC0-001`).
12. **Autonomia:** `C` *(segurança de arquivos, validação de uploads e prevenção de Path Traversal — `QRSK-003`)*
13. **Riscos:** diferenças de separador de caminho no Windows (`\` vs. `/`) ao validar `path.resolve` — usar `path.relative` e rejeitar `..`, `path.isAbsolute` e `\` explicitamente na entrada.
14. **Dependências:** `TASK-INC0-002`.
15. **Contexto mínimo para execução:** portas desacopladas permitindo trocar disco local por S3/R2 e console por Resend apenas em `FEAT-010`, usando chaves relativas (`image_key`) e UUIDs não previsíveis (`TP-RVW-001`).
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6.2, 8.1, 8.2 e 9), `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`TP-RVW-001`), `docs/testing/QUALITY_PLAN.md` (`QRSK-003`, Seção 7 e `QHML-001`).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-002`).
18. **Critério de bloqueio:** qualquer dúvida não resolvida sobre permissões de escrita no diretório local de uploads ou conflito de rota em `src/app/api/`.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-004`.

---

### `TASK-INC0-005` — Configurar Better Auth sobre Drizzle/PostgreSQL, schema de identidade, guards server-side e seed admin

1. **ID único e título:** `TASK-INC0-005` — Configurar Better Auth sobre Drizzle/PostgreSQL, schema de identidade, guards server-side e seed admin.
2. **Objetivo:** implementar a infraestrutura de autenticação e autorização base no servidor com Better Auth + Drizzle/PostgreSQL (e-mail/senha, recuperação de senha via `EmailProvider`, papéis `student`/`admin` e guards `requireAuth`/`requireAdmin`).
3. **Escopo:**
   - Instalar e configurar `better-auth` com adapter Drizzle/PostgreSQL, cookies HTTP-only (`SameSite=Lax`, `Secure` condicional à produção) e `BETTER_AUTH_SECRET` validado via variável de ambiente.
   - Criar schema e migration Drizzle das tabelas `users` (com `role` default `'student'`, suportando `'admin'` e extensível a `'reviewer'`; `status` default `'active'`, suportando `'suspended'`), `sessions`, `accounts` e `verifications`.
   - Expor `src/app/api/auth/[...all]/route.ts` (`force-dynamic`) e conectar envio de link de recuperação de senha ao `EmailProvider` (`TASK-INC0-004`).
   - Implementar guards server-side em `src/modules/auth/guards.ts`: `getCurrentSession()`, `requireAuth()` (bloqueando também `status === 'suspended'`) e `requireAdmin()` (exigindo `role === 'admin'`).
   - Criar script idempotente de seed do primeiro administrador local (lendo e-mail/senha de variáveis locais `.env`, nunca hardcoded no código).
   - Escrever testes de integração (`QRSK-002`): cadastro, login válido, credencial inválida (sem enumeração), acesso anônimo bloqueado, `student` bloqueado em `requireAdmin`, usuário `suspended` bloqueado em `requireAuth`, `admin` autorizado e fluxo de solicitação de recuperação via `EmailProvider`.
4. **Fora de escopo:** telas de interface (`TASK-INC0-006`), limite de sessões simultâneas (`FEAT-009`), login social/Google (v1.1), gestão de usuários no painel admin e `access_grants`/cortesia (`FEAT-003`).
5. **Trilha:** `completa`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `package.json`, `.env.example`, `src/lib/db/schema/auth.ts`, `src/lib/db/schema/index.ts`, `drizzle/*`, `src/modules/auth/auth.ts`, `src/modules/auth/auth-client.ts`, `src/modules/auth/guards.ts`, `src/app/api/auth/[...all]/route.ts`, `scripts/seed-admin.ts`, `tests/integration/auth.test.ts` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-003` e `TASK-INC0-004` concluídas e validadas.
9. **Passos sugeridos:**
   1. Instalar `better-auth` e declarar variáveis `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` e variáveis opcionais de seed admin no `.env.example`.
   2. Definir schema Drizzle `src/lib/db/schema/auth.ts` compatível com Better Auth + campos `role` e `status`, gerar e aplicar migration.
   3. Configurar `src/modules/auth/auth.ts` (e-mail/senha, hash seguro nativo, hook de recuperação via `EmailProvider`) e expor `/api/auth/[...all]`.
   4. Implementar `src/modules/auth/guards.ts` (`getCurrentSession`, `requireAuth`, `requireAdmin`) com erros padronizados (`401`/`403`) e cliente frontend `auth-client.ts`.
   5. Criar `scripts/seed-admin.ts` idempotente para criar ou promover o admin local inicial sem credenciais fixas no código.
   6. Executar testes de integração de autenticação/RBAC em banco de teste e confirmar que `next build` continua passando sem `DATABASE_URL`.
10. **Critérios de aceite verificáveis:**
    - Migration de `users`, `sessions`, `accounts` e `verifications` aplica limpo no PostgreSQL.
    - Cadastro, login, logout e recuperação de senha (acionando `EmailProvider`) funcionam em testes de integração; senha nunca é gravada em texto puro nem registrada em logs.
    - `requireAuth()` rejeita requisições sem sessão ou de usuário `suspended`; `requireAdmin()` rejeita anônimos e `student` e autoriza `admin`.
    - Script de seed cria o primeiro `admin` de forma idempotente usando variáveis de ambiente locais.
    - `next build` segue passando sem `DATABASE_URL` ou segredos produtivos.
11. **Testes e comandos reais ou `a definir`:**
    - Migrations Drizzle: `a definir` (de `TASK-INC0-003`).
    - Integração Auth/RBAC: `a definir` (Vitest integração de `TASK-INC0-003`).
    - Lint / Typecheck / Build: `a definir` (de `TASK-INC0-001`).
12. **Autonomia:** `C` *(núcleo de identidade, segurança de sessões, credenciais e controle de acesso RBAC — `QRSK-002`)*
13. **Riscos:** incompatibilidade de nomes de colunas entre Better Auth e Drizzle schema — validar diretamente com a versão instalada do Better Auth via migration e testes de integração reais.
14. **Dependências:** `TASK-INC0-003`, `TASK-INC0-004`.
15. **Contexto mínimo para execução:** autenticação local portável sem BaaS externo, cookies HTTP-only, 2 perfis iniciais (`student`/`admin`, extensível a `reviewer`) conforme `TECHNICAL_PLAN.md` Seção 7.
16. **Referências obrigatórias:** `docs/architecture/TECHNICAL_PLAN.md` (Seções 6.1, 7 e 9), `docs/testing/QUALITY_PLAN.md` (`QRSK-002`, Seções 6, 9 e `QHML-002`).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-003`).
18. **Critério de bloqueio:** incompatibilidade crítica entre a versão instalada de `better-auth` e o adapter Drizzle/Next.js ou ausência de banco de teste funcionando — reportar evidência e pausar antes de improvisar autenticação caseira.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-005`.

---

### `TASK-INC0-006` — Criar telas mobile-first de autenticação e shells mínimos protegidos (`/conta` e `/admin`)

1. **ID único e título:** `TASK-INC0-006` — Criar telas mobile-first de autenticação e shells mínimos protegidos (`/conta` e `/admin`).
2. **Objetivo:** entregar os fluxos mínimos de interface para cadastro, login, logout e recuperação/redefinição de senha utilizáveis em celular (360px+), além de shells protegidos no servidor para `/conta` e `/admin` validando o redirecionamento e bloqueio de acesso.
3. **Escopo:**
   - Criar páginas mobile-first em `src/app/(auth)/`: `/login`, `/cadastro`, `/recuperar-senha` e `/redefinir-senha` (usando shadcn/ui + validação Zod, com estados claros de loading, erro genérico amigável sem enumeração de contas e sucesso).
   - Criar shell mínimo autenticado em `src/app/(student)/conta/page.tsx` (`force-dynamic`, protegido por `requireAuth`, exibindo nome, e-mail, papel e botão de logout).
   - Criar shell mínimo administrativo em `src/app/(admin)/admin/layout.tsx` e `src/app/(admin)/admin/page.tsx` (`force-dynamic`, protegido por `requireAdmin`, redirecionando/bloqueando `student` e anônimos).
   - Atualizar a página inicial mínima (`src/app/page.tsx`) com links de navegação para login/cadastro/conta (sem construir vitrine SEO de concursos).
4. **Fora de escopo:** edição completa de perfil e histórico de pedidos/acessos (`FEAT-003`), qualquer CRUD administrativo (`FEAT-001`/`002`), vitrine pública de concursos (`FEAT-007`), login social ou aviso de sessão simultânea (`FEAT-009`).
5. **Trilha:** `média`
6. **Repositório-alvo:** `app`
7. **Arquivos ou módulos prováveis:** `src/app/(auth)/login/page.tsx`, `src/app/(auth)/cadastro/page.tsx`, `src/app/(auth)/recuperar-senha/page.tsx`, `src/app/(auth)/redefinir-senha/page.tsx`, `src/app/(student)/conta/page.tsx`, `src/app/(admin)/admin/layout.tsx`, `src/app/(admin)/admin/page.tsx`, `src/components/auth/*`, `src/app/page.tsx` (novos/atualizados).
8. **Pré-condições:** `TASK-INC0-005` concluída e validada.
9. **Passos sugeridos:**
   1. Implementar formulários mobile-first de cadastro, login, solicitação de recuperação e redefinição de senha integrados ao `auth-client.ts`.
   2. Implementar shells protegidos `/conta` (`requireAuth`) e `/admin` (`requireAdmin`) no servidor com `force-dynamic`.
   3. Adicionar navegação simples e logout com limpeza de sessão.
   4. Validar manualmente (ou via teste) os fluxos completos em viewport mobile 360px, incluindo bloqueio de `student` em `/admin` e confirmação de `next build` sem banco.
10. **Critérios de aceite verificáveis:**
    - Usuário consegue cadastrar conta, fazer login, acessar `/conta`, sair (logout), solicitar recuperação (link emitido no `ConsoleEmailProvider`) e redefinir senha.
    - Visitante anônimo ao abrir `/conta` ou `/admin` é redirecionado para `/login` sem expor conteúdo protegido; `student` ao abrir `/admin` é bloqueado (`403` ou redirecionamento seguro sem renderizar layout admin); `admin` acessa `/admin`.
    - Todas as telas de autenticação renderizam sem rolagem horizontal em 360px, com feedback visível de loading, erro e sucesso.
    - `lint`, `typecheck`, testes existentes e `next build` (sem `DATABASE_URL`) passam com sucesso.
11. **Testes e comandos reais ou `a definir`:**
    - Lint / Typecheck / Unitário / Integração / Build: `a definir` (comandos criados em `TASK-INC0-001`–`003`).
12. **Autonomia:** `B`
13. **Riscos:** vazamento de mensagem específica no login/recuperação indicando se um e-mail existe — manter respostas genéricas seguras.
14. **Dependências:** `TASK-INC0-005`.
15. **Contexto mínimo para execução:** foco mobile-first simples para usuários com familiaridade variada em tecnologia (`PRD.md` Seção 3.2), validação de autorização sempre no servidor (`Server Components`).
16. **Referências obrigatórias:** `docs/product/PRD.md` (Seção 3.2 e `RF01`), `docs/architecture/TECHNICAL_PLAN.md` (Seções 4 e 7), `docs/testing/QUALITY_PLAN.md` (Seções 6, 7 e `QHML-002`).
17. **Referências condicionais:** `docs/planning/DEVELOPMENT_PLAN.md` (Seção 5 — `FND-003`).
18. **Critério de bloqueio:** rotas de autenticação ou guards de `TASK-INC0-005` falhando ou sem suporte ao fluxo de reset de senha.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-006`.

---

### `TASK-INC0-007` — Atualizar `QUALITY_PLAN.md` (comandos reais) e `ARCHITECTURE_STANDARDS.md` pós-fundação

1. **ID único e título:** `TASK-INC0-007` — Atualizar `QUALITY_PLAN.md` (comandos reais) e `ARCHITECTURE_STANDARDS.md` pós-fundação.
2. **Objetivo:** consolidar na documentação PDA os comandos reais comprovados no `package.json` gerado durante `INC-000` (substituindo `comando a definir` em `QCMD-001`–`QCMD-006`) e preencher o template `docs/inputs/ARCHITECTURE_STANDARDS.md` com a stack e convenções efetivas do projeto.
3. **Escopo:**
   - Inspecionar `package.json`, `drizzle.config.ts` e `.github/workflows/ci.yml` reais criados em `TASK-INC0-001`–`006`.
   - Atualizar a Seção 12 de `docs/testing/QUALITY_PLAN.md` com os comandos reais comprovados (`QCMD-001` a `QCMD-006`), mantendo `QCMD-007` (Playwright — `FEAT-004`) e `QCMD-008` (Lighthouse — `FEAT-010`) como `comando a definir`.
   - Preencher `docs/inputs/ARCHITECTURE_STANDARDS.md` (Seções 3, 4, 5 e 6) refletindo a stack e os comandos reais do repositório, removendo placeholders `TODO` já resolvidos.
4. **Fora de escopo:** alterar código-fonte, alterar `PRD.md`, `TECHNICAL_PLAN.md` ou `DEVELOPMENT_PLAN.md`, ou gerar `README.md`/`AGENTS.md` (que podem ser gerados posteriormente via `$pda-bootstrap`).
5. **Trilha:** `leve`
6. **Repositório-alvo:** `pda`
7. **Arquivos ou módulos prováveis:** `docs/testing/QUALITY_PLAN.md`, `docs/inputs/ARCHITECTURE_STANDARDS.md` (atualizados).
8. **Pré-condições:** `TASK-INC0-006` concluída e validada, com `package.json` e pipelines estáveis.
9. **Passos sugeridos:**
   1. Ler `package.json`, `drizzle.config.ts` e `.github/workflows/ci.yml` existentes.
   2. Atualizar `QCMD-001` a `QCMD-006` em `docs/testing/QUALITY_PLAN.md` com os comandos exatos e fonte da evidência.
   3. Atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` com stack real, convenções de módulos/DTOs e comandos reais.
   4. Conferir via `git diff` que nenhum arquivo de código ou outro documento PDA foi modificado.
10. **Critérios de aceite verificáveis:**
    - Todos os comandos registrados em `QCMD-001`–`QCMD-006` e em `ARCHITECTURE_STANDARDS.md` correspondem exatamente aos scripts presentes em `package.json` e `.github/workflows/ci.yml`.
    - `QCMD-007` e `QCMD-008` permanecem honestamente marcados como `comando a definir` até suas features correspondentes.
    - Apenas `docs/testing/QUALITY_PLAN.md` e `docs/inputs/ARCHITECTURE_STANDARDS.md` foram alterados nesta task.
11. **Testes e comandos reais ou `a definir`:** revisão de diff documental e conferência 1-para-1 contra `package.json` (sem alteração de código; comandos do `package.json`: `a definir` até `TASK-INC0-001`–`003`).
12. **Autonomia:** `A`
13. **Riscos:** registrar comando que não existe exatamente no `package.json` — mitigar copiando nomes literais dos scripts inspecionados.
14. **Dependências:** `TASK-INC0-006`.
15. **Contexto mínimo para execução:** encerramento documental do `INC-000` para garantir que `$pda-prepare` e `$pda-validate` do Bloco 1A usem comandos reais comprovados.
16. **Referências obrigatórias:** `docs/testing/QUALITY_PLAN.md` (Seções 12 e 14), `docs/inputs/ARCHITECTURE_STANDARDS.md`.
17. **Referências condicionais:** `docs/architecture/TECHNICAL_PLAN.md` (Seção 3).
18. **Critério de bloqueio:** ausência de `package.json` ou scripts obrigatórios (`lint`, `typecheck`, `test`, `build`, `migrate`) ainda não criados nas tasks anteriores.
19. **Prompt de execução:** Executar contrato PDA P-15 com `$pda-run TASK-INC0-007`.

---

## 8. Riscos, bloqueios e critérios para iniciar a execução

### Critérios para iniciar a execução do Incremento 0
1. Confirmação humana para iniciar a execução das tarefas (`$pda-run TASK-INC0-001`).
2. Antes de `TASK-INC0-003`: confirmar se o PostgreSQL local rodará via **Docker Desktop** ou instalação **nativa no Windows**.

### Riscos e mitigações específicas do `INC-000`
- **Aumento acidental de escopo na fundação:** nenhuma task acima inclui telas de concurso, questões, acesso cortesia ou pagamento — qualquer tentativa de antecipar regras de negócio deve ser bloqueada até `$pda-prepare FEAT-001`.
- **Quebra de build no CI por dependência de banco:** mitigado explicitamente em `TASK-INC0-002`, `TASK-INC0-003` e `TASK-INC0-006` com `force-dynamic` e cliente lazy.
- **Vulnerabilidade em mídia local (`QRSK-003`):** mitigado em `TASK-INC0-004` com testes obrigatórios anti-Path Traversal desde o primeiro momento.

---

## 9. Registro de alterações desta versão

- **v1.0 (2026-12-23):** criação inicial do Task Breakdown canônico do Incremento 0 (`INC-000`), decompondo `FND-001`, `FND-002` e `FND-003` em 7 tarefas fundacionais executáveis (`TASK-INC0-001` a `TASK-INC0-007`) com comandos marcados como `a definir` devido à ausência atual de codebase.
