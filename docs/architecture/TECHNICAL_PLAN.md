# Plano Técnico — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `pda: "."`, `app: "."`)
- **Status:** Em validação (candidato à revisão P-04 / entrada para `pda:quality` e `pda:roadmap`)
- **Versão:** 1.0
- **Data:** 2026-12-23
- **Fontes inventariadas e aplicabilidade:**
  1. `docs/product/PRD.md` (v1.0, 2026-12-22) — autoridade primária de produto e requisitos funcionais/não funcionais; integralmente aplicada.
  2. `docs/product/PRD_REVIEW.md` (2026-12-22) — gate P-02 concluído como `aprovado com ressalvas` (0 achados bloqueantes); ressalvas `PRD-RVW-001` a `PRD-RVW-009` integralmente consideradas.
  3. `docs/inputs/ARCHITECTURE_STANDARDS.md` (template inicial com placeholders `a definir` / `TODO`) — consultada; princípios gerais aplicados, stack ainda não fixada neste arquivo.
  4. `docs/inputs/prd.md` (v3.0, SHA-256 `cce221e5...`) — consultada como referência histórica de preferências técnicas (Seções 8, 9 e 10), confrontada com as diretrizes mais recentes do solicitante na sessão.
  5. `Diretrizes do solicitante na sessão (2026-12-22 / 2026-12-23)` — solicitação explícita de manter simplicidade operacional, fatiar a execução priorizando estudo com acesso cortesia (Bloco 1A) antes de cobrança Pix (Bloco 1B) e **adiar a escolha definitiva da infraestrutura/hospedagem de produção** para uma feature dedicada ao final do roadmap, sem travar o desenvolvimento local.
- **Nível de confiança:** Alto para arquitetura de aplicação, organização modular, persistência relacional, autenticação portável e contratos internos; médio-alto para integrações externas (Mercado Pago Pix / e-mail em produção) por dependerem de credenciais reais na etapa comercial; propositalmente em aberto (`Pendência`) para topologia de hospedagem em produção.
- **Gates de entrada e saída:**
  - *Entrada (P-02):* atendido (`PRD_REVIEW.md` = `aprovado com ressalvas`, sem bloqueios críticos).
  - *Saída (para `pda:roadmap` e `pda:increment-zero`):* confirmação humana das decisões marcadas como `Decisão recomendada` (especialmente stack base de desenvolvimento local e fatiamento em Blocos 1A → 1B → 1C). A escolha final de hospedagem de produção **não bloqueia** o desenvolvimento local dos Blocos 1A e 1B.

---

## 1. Objetivo e premissas

### Objetivo
Transformar os requisitos do `docs/product/PRD.md` e as ressalvas de `docs/product/PRD_REVIEW.md` em um desenho técnico **enxuto, modular, 100% portável e executável localmente** desde o Incremento 0, permitindo iniciar o desenvolvimento imediato das funcionalidades de estudo e backoffice enquanto a decisão definitiva de infraestrutura de produção permanece desacoplada para uma etapa posterior.

### Premissas e restrições técnicas
- **`Restrição` — Repositório único (`single-repo`):** código da aplicação e documentação canônica (`docs/`) convivem no mesmo repositório (`.pda-workspace.yaml`).
- **`Restrição` — Portabilidade de hospedagem:** o código não pode assumir vendor lock-in de nuvem, autenticação proprietária de BaaS ou APIs exclusivas de provedor de hospedagem, pois a infraestrutura de produção será decidida em etapa posterior (diretriz do solicitante na sessão).
- **`Restrição` — Custo fixo adicional inicial próximo de zero e custo marginal zero de IA por aluno:** IA roda apenas fora do fluxo do aluno (etapa interna/CLI local); infraestrutura de desenvolvimento roda 100% local (`docs/product/PRD.md`, Seção 4 e `DEC-PROD-05`).
- **`Restrição` — Proteção de domínio server-side:** autorização de acesso (`access_grants`), correção de questões/simulados, sigilo do gabarito (`RN08`) e validação de pagamentos (`RN03`) ocorrem exclusivamente no servidor.
- **`Hipótese técnica` — Ambiente local do desenvolvedor:** presume-se disponibilidade de Node.js 20+ (verificado v24 no ambiente) e Docker Desktop (ou PostgreSQL local) para execução do banco relacional em desenvolvimento. *Validação pendente:* confirmar disponibilidade de Docker local antes do Incremento 0.
- **`Decisão recomendada` — Resolução pragmática das ressalvas de domínio (`PRD-RVW-001`, `002`, `004`, `005`, `008`):** adotar defaults simples e reversíveis no desenho técnico, mantendo validação humana aberta antes de congelar cada feature:
  - suporte explícito ao estado de concurso `pre_edital` com `exam_date` opcional (`PRD-RVW-004`);
  - apenas 2 perfis ativos inicialmente (`student` e `admin`), mantendo o campo `role` extensível para `reviewer` futuro (`PRD-RVW-008`);
  - acesso cortesia com validade opcional configurável (`expires_at` nulo = acesso livre ou data manual) e flag de origem `courtesy` vs. `paid` (`PRD-RVW-001`);
  - questão em branco no simulado = 0 ponto; questão anulada = desconsiderada do denominador com selo *"Anulada"*; filtro *"somente que errei"* baseado na última resposta do usuário por questão; compatibilidade exata de escolaridade com suporte a override manual (`PRD-RVW-002` e `PRD-RVW-005`).

---

## 2. Arquitetura recomendada e justificativa

### Classificação: `Decisão recomendada` — Monólito Modular Full-Stack com Portas e Adaptadores leves

- **Requisitos atendidos:** todos os RFs (`RF01`–`RF08`), `RNF01`–`RNF06` do `PRD.md`, além da restrição de simplicidade e portabilidade de hospedagem.
- **Fonte:** `docs/product/PRD.md`, `docs/inputs/ARCHITECTURE_STANDARDS.md` (Seção 1 — evitar complexidade distribuída prematura) e diretriz de simplicidade do solicitante.
- **Justificativa:** um único aplicativo full-stack organizado em módulos de domínio elimina comunicação entre serviços, duplicação de contratos/tipos, CORS e múltiplos pipelines de deploy. Ao isolar apenas as **3 dependências externas variáveis** atrás de interfaces simples (`StorageProvider`, `PaymentProvider` e `EmailProvider`), todo o produto roda localmente sem contas externas no início e pode ser implantado depois em VPS, PaaS ou nuvem gerenciada sem reescrever regras de negócio.
- **Consequências e trade-offs:**
  - *Ganhos:* menor curva de aprendizado, um único deploy, tipagem ponta a ponta entre UI, servidor e banco, e facilidade para desenvolvimento assistido por IA.
  - *Trade-offs:* acoplamento de deploy entre vitrine pública, área do aluno e painel administrativo (aceitável para o volume esperado da Fase 1/2); requer disciplina de fronteiras entre módulos dentro do mesmo repositório.
- **Alternativas consideradas (`Alternativa`):**
  1. *Frontend SPA (React/Vite) + Backend separado (FastAPI ou NestJS):* rejeitada no estágio inicial por dobrar infraestrutura, configuração de autenticação, deploy e prejudicar SEO nativo das páginas públicas de concursos/cargos.
  2. *BaaS acoplado (ex.: Supabase Auth + RLS + Storage acoplados diretamente ao frontend):* rejeitada como arquitetura principal por introduzir acoplamento ao provedor antes da definição da hospedagem de produção e por dificultar o controle fino de sigilo de gabarito, sessões simultâneas e regras de negócio complexas no servidor.
- **Nível de confiança:** Alto.
- **Validação pendente:** confirmação humana da stack proposta (Seção 5) antes do Incremento 0.

```text
[Navegador Mobile / Desktop]
          │  HTTP / SSR / Server Actions / Route Handlers
          ▼
┌─────────────────────────────────────────────────────────────┐
│        Aplicação Full-Stack Modular (Next.js + TS)          │
│                                                             │
│  UI (App Router) ──► Casos de Uso / Serviços por Módulo     │
│                      (auth, catalog, study, billing, admin) │
│                              │                              │
│          ┌───────────────────┼───────────────────┐          │
│          ▼                   ▼                   ▼          │
│   Drizzle ORM          Portas Internas      Markdown/Zod    │
│   (PostgreSQL)     (Storage/Payment/Email)   (Sanitização)  │
└──────────┬───────────────────┬───────────────────┬──────────┘
           │                   │                   │
           ▼                   ▼                   ▼
  [PostgreSQL via      [Dev: Local/Console]   [Prod: A definir
   DATABASE_URL]       [Prod: R2/MP/Resend]    no Bloco 1C]
```

---

## 3. Aderência a `docs/inputs/ARCHITECTURE_STANDARDS.md`

- **Classificação:** `Decisão confirmada` (aderência aos princípios gerais) + `Pendência` (preenchimento da stack definitiva).
- **Análise:** `docs/inputs/ARCHITECTURE_STANDARDS.md` está atualmente no template inicial gerado por `pda-init` (Seções 3, 6 e 7 contêm placeholders `a definir` / `TODO`).
- **Conformidade com os princípios existentes (Seções 1, 2, 4 e 5):**
  - Respeita rigorosamente a separação entre documentação canônica em `docs/` e código em `single-repo`.
  - Respeita a preferência por soluções simples, testáveis e observáveis sem microserviços.
  - Respeita `.env` fora do Git (apenas `.env.example` versionado) e validação de autorização e regras exclusivamente no servidor.
- **Ação recomendada:** após aprovação deste Plano Técnico (e criação dos comandos reais no Incremento 0), atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` e gerar `README.md`/`AGENTS.md` via `pda:bootstrap`.

---

## 4. Organização do repositório e separação de camadas/componentes

### Classificação: `Decisão recomendada`

Em `single-repo`, o repositório separa claramente documentação PDA, código da aplicação por domínios, camada compartilhada de infraestrutura/portas e scripts offline:

```text
.
├── .pda-workspace.yaml
├── docs/                           # Artefatos canônicos PDA (inalterados pelo runtime)
├── docker-compose.yml              # Apenas PostgreSQL local para desenvolvimento
├── drizzle.config.ts               # Configuração de migrations
├── src/
│   ├── app/                        # Camada de entrega Next.js (App Router)
│   │   ├── (public)/               # Home, /concursos/[slug], /concursos/[slug]/[cargo], degustação
│   │   ├── (auth)/                 # Login, cadastro, recuperação de senha
│   │   ├── (student)/              # Ambiente do aluno: Modo Estudo, Simulado, Desempenho, Conta
│   │   ├── (admin)/admin/          # Painel administrativo protegido (role = admin)
│   │   └── api/                    # Route Handlers estritamente necessários: auth, webhooks, health, uploads
│   ├── modules/                    # Domínios isolados (regras de negócio + repositórios + schemas Zod)
│   │   ├── auth/                   # Sessões, limite simultâneo, perfil, guards de autorização
│   │   ├── catalog/                # Bancas, concursos (incl. pré-edital), cargos, matriz de disciplinas/assuntos
│   │   ├── questions/              # Questões, textos-base, vínculo em 2 camadas, importador JSON, versionamento, reportes
│   │   ├── study/                  # Degustação, Modo Estudo, Modo Simulado, cálculo de notas/pesos, desempenho
│   │   ├── billing/                # Pedidos, Pix, webhooks idempotentes, reconciliação, access_grants, cortesia
│   │   └── admin/                  # Casos de uso agregados de gestão e auditoria
│   ├── lib/                        # Infraestrutura compartilhada e portas plugáveis
│   │   ├── db/                     # Conexão PostgreSQL, schema Drizzle e helpers de transação
│   │   ├── storage/                # Interface StorageProvider + LocalDiskAdapter (dev) + S3CompatibleAdapter (prod)
│   │   ├── payments/               # Interface PaymentProvider + MockPaymentAdapter (dev) + MercadoPagoPixAdapter (1B)
│   │   ├── email/                  # Interface EmailProvider + ConsoleEmailAdapter (dev) + ResendAdapter (prod)
│   │   ├── security/               # Sanitização Markdown, rate limiter, validação HMAC
│   │   └── logger/                 # Logs estruturados em JSON
│   └── components/                 # Componentes UI reutilizáveis (shadcn/ui + componentes de questão/simulado)
├── scripts/
│   └── content-cli/                # Script CLI offline de apoio editorial com IA (fora do bundle web)
└── tests/                          # Testes unitários, integração e E2E
```

### Fronteiras arquiteturais obrigatórias
- **Camada UI (`src/app`, `src/components`)** nunca acessa o banco diretamente; consome apenas funções de serviço/Server Actions dos módulos.
- **Camada de Domínio (`src/modules/*`)** não conhece detalhes concretos de provedor de storage, pagamento ou e-mail — depende apenas das interfaces em `src/lib/*`.
- **Segurança de DTOs (`study` / `questions`):** DTOs públicos enviados ao cliente para questões em resolução **excluem estruturalmente** `is_correct` e campos de explicação (tipagem TypeScript separada `QuestionForSolving` vs. `QuestionWithAnswer`).

---

## 5. Stack técnica

Todas as escolhas abaixo são **`Decisão recomendada`** (alinhadas às preferências registradas em `docs/inputs/prd.md`, porém mantendo independência total de infraestrutura de produção):

| Camada | Escolha recomendada | Justificativa e trade-offs | Alternativa viável (`Alternativa`) |
|---|---|---|---|
| **Runtime e Linguagem** | **Node.js 20+ (LTS) + TypeScript (strict)** | Ecossistema único frontend/backend, forte suporte em desenvolvimento assistido por IA, tipagem estrita evita bugs de contrato. | Python (FastAPI) + React — maior custo de coordenação entre duas stacks. |
| **Framework Full-Stack** | **Next.js (App Router)** | SSR/ISR nativo para SEO e Open Graph das páginas de concursos (`RF02`, `RNF05`), Server Actions e Route Handlers no mesmo repo, portável via `output: "standalone"` para Docker/VPS ou plataformas gerenciadas. | Remix / React Router v7 ou SvelteKit — excelentes, mas menor ecossistema pronto de componentes e exemplos com Better Auth/shadcn. |
| **UI e Estilização** | **Tailwind CSS + shadcn/ui (Radix UI)** | Mobile-first a partir de 360px, acessibilidade pronta por teclado/leitor de tela, sem lock-in de biblioteca visual pesada. | Chakra UI / MUI — bundle maior e menos flexibilidade mobile-first. |
| **Banco de Dados** | **PostgreSQL 16+** | Modelo relacional ideal para integridade de vendas, acessos, matriz de edital, histórico de tentativas e versionamento. 100% portável via `DATABASE_URL`. | SQLite (Turso/LibSQL) — mais simples em arquivo único, porém pior concorrência de escrita e menor ergonomia para migrações/consultas analíticas futuras. |
| **ORM e Validação** | **Drizzle ORM + Zod** | Migrations SQL versionadas no Git, queries explícitas de baixa sobrecarga, excelente integração com PostgreSQL e validação compartilhada entre formulários, importador JSON e webhooks. | Prisma ORM — DX ótima, mas runtime mais pesado em containers enxutos e menor transparência no SQL gerado. |
| **Autenticação** | **Better Auth** | Roda no próprio Next.js usando tabelas do PostgreSQL via Drizzle; zero custo por usuário, zero vendor lock-in e suporte nativo a gerenciamento de sessões simultâneas e papéis. | Auth.js (NextAuth) — menos controle nativo de sessões persistidas em banco com e-mail/senha; Supabase Auth — cria acoplamento prematuro ao provedor. |
| **Renderização de Enunciados** | **Markdown seguro (`react-markdown` + `rehype-sanitize`)** | Suporta negrito, itálico, listas e tabelas sem risco de XSS e sem complexidade de editor WYSIWYG pesado no MVP. | HTML bruto sanitizado — mais frágil para edição manual e importação JSON. |
| **IA Editorial (Offline)** | **Vercel AI SDK (`ai`) em script CLI local** | Abstração multi-provedor usada apenas offline para preparar rascunhos JSON com revisão humana obrigatória (`DEC-PROD-05`). | SDK direto de um provedor único (Gemini/OpenAI) — mais simples, mas menos portável. |
| **Testes** | **Vitest + Playwright** | Vitest para regras críticas (cálculo de notas/pesos, acesso, webhooks, vínculo de questões); Playwright para fluxos críticos E2E em viewport mobile (360px). | Jest + Cypress — mais lentos e mais verbosos com Next.js/ESM. |

- **Nível de confiança:** Alto.
- **Validação pendente:** confirmar se o desenvolvedor aprova `Next.js + PostgreSQL + Drizzle + Better Auth` como núcleo de código.

---

## 6. Dados e armazenamento

### Classificação: `Decisão recomendada` (Modelo relacional lógico) + `Pendência` (Provedor de PostgreSQL e Storage em produção)

### 6.1. Modelo relacional lógico (núcleo do MVP)
Todas as tabelas são versionadas exclusivamente via migrations do Drizzle (`drizzle/`), nunca alteradas manualmente em produção:

1. **Identidade (gerenciadas/estendidas pelo Better Auth):**
   - `users` (`id`, `name`, `email` UNIQUE, `email_verified`, `role` [`student` \| `admin`, extensível a `reviewer`], `status` [`active` \| `suspended`], `created_at`, `updated_at`)
   - `sessions` (`id`, `user_id`, `token` UNIQUE, `expires_at`, `ip_address`, `user_agent`, `created_at`) — base para enforçar o limite de sessões simultâneas (`RN07`).
   - `accounts` e `verifications` (credenciais com hash seguro e tokens de recuperação de senha).
2. **Catálogo e Matriz do Edital (`catalog`):**
   - `exam_boards` (`id`, `name`, `slug` UNIQUE)
   - `contests` (`id`, `organ_name`, `slug` UNIQUE, `city`, `state`, `board_id`, `status` [`pre_edital` \| `inscricoes_abertas` \| `inscricoes_encerradas` \| `adiado` \| `prova_realizada` \| `encerrado`], `edital_date` nullable, `exam_date` nullable, `access_grace_days` default `30`, `description`, `cover_image_key`, `published`)
   - `positions` (`id`, `contest_id`, `name`, `slug`, `education_level` [`fundamental` \| `medio` \| `tecnico` \| `superior`], `salary_cents` nullable, `workload` nullable, `exam_duration_minutes`, `price_cents` default `1990`, `active`) — UNIQUE(`contest_id`, `slug`).
   - `subjects` (`id`, `name`, `slug` UNIQUE) e `topics` (`id`, `subject_id`, `name`, `slug`)
   - `position_subjects` (`position_id`, `subject_id`, `exam_question_count`, `weight` numeric)
   - `position_topics` (`position_id`, `topic_id`) — opcional para recorte fino do edital.
   - `position_question_overrides` (`position_id`, `question_id`, `action` [`include` \| `exclude`]).
3. **Acervo de Questões, Qualidade e Versionamento (`questions`):**
   - `question_passages` (`id`, `title`, `content_md`, `image_key`, `source_reference`)
   - `questions` (`id`, `subject_id`, `topic_id`, `board_id` nullable, `passage_id` nullable, `scope` [`general` \| `contest` \| `position`], `contest_scope_id` nullable, `position_scope_id` nullable, `education_level`, `difficulty` [`facil` \| `medio` \| `dificil`], `statement_md`, `image_key` nullable, `general_explanation_md`, `origin` [`autoral` \| `ia_revisada` \| `oficial`], `source_reference`, `status` [`draft` \| `in_review` \| `published` \| `annulled` \| `archived`], `version` default `1`, `parent_question_id` nullable, `is_free_sample` boolean default `false`, `reviewed_by` nullable, `reviewed_at` nullable, `created_at`, `updated_at`)
   - `alternatives` (`id`, `question_id`, `label` [`A`..`E`], `content_md`, `is_correct` boolean, `explanation_md`, `sort_order`) — restrição de domínio: exatamente 1 alternativa `is_correct = true` por questão publicada.
   - `question_revisions` (`id`, `question_id`, `version`, `change_type` [`cosmetic` \| `answer_key_fix` \| `substantial` \| `annulment`], `snapshot_json`, `reason`, `changed_by`, `created_at`)
   - `question_reports` (`id`, `question_id`, `user_id`, `category`, `description`, `status` [`open` \| `resolved` \| `dismissed`], `resolved_by` nullable, `resolved_at` nullable, `created_at`)
4. **Estudo e Simulados (`study`):**
   - `mock_exams` (`id`, `position_id`, `title`, `type` [`official` \| `subject_quick`], `duration_minutes`, `published`)
   - `mock_exam_questions` (`mock_exam_id`, `question_id`, `sort_order`, `weight`)
   - `attempts` (`id`, `user_id`, `position_id`, `mock_exam_id` nullable, `mode` [`study` \| `mock_exam`], `status` [`in_progress` \| `completed` \| `abandoned`], `started_at`, `expires_at` nullable, `finished_at` nullable, `raw_score` nullable, `weighted_score` nullable, `recalculated_at` nullable)
   - `user_answers` (`id`, `user_id`, `attempt_id` nullable, `question_id`, `selected_alternative_id` nullable, `is_correct` boolean, `marked_for_review` boolean, `answered_at`) — histórico imutável de respostas.
5. **Comercial, Acessos e Auditoria (`billing` / `admin`):**
   - `orders` (`id`, `user_id`, `position_id`, `amount_cents`, `status` [`pending` \| `paid` \| `expired` \| `cancelled` \| `refunded` \| `chargeback`], `utm_source`, `utm_medium`, `utm_campaign`, `created_at`, `updated_at`)
   - `payments` (`id`, `order_id`, `provider`, `provider_payment_id` UNIQUE nullable, `status`, `pix_qr_code`, `pix_copy_paste`, `pix_expires_at`, `paid_at`, `refunded_at`, `created_at`)
   - `webhook_events` (`id`, `provider`, `external_event_id` UNIQUE, `event_type`, `payload_json`, `processed_at`)
   - `access_grants` (`id`, `user_id`, `position_id`, `order_id` nullable, `grant_type` [`paid` \| `courtesy`], `status` [`active` \| `expired` \| `revoked`], `granted_at`, `expires_at` nullable, `sync_with_contest_exam_date` boolean, `revoked_at` nullable, `revoked_reason` nullable)
   - `audit_logs` (`id`, `actor_id`, `action`, `entity_type`, `entity_id`, `diff_json`, `created_at`)

### 6.2. Armazenamento de mídia e backups
- **Desenvolvimento local (`Decisão recomendada`):** `LocalDiskStorageProvider` salvando imagens em diretório local dedicado (servido via rota controlada), sem necessidade de conta em nuvem para desenvolver.
- **Produção (`Pendência` — Bloco 1C):** adaptador `S3CompatibleStorageProvider` (compatível com Cloudflare R2, AWS S3, Supabase Storage ou MinIO) + política automatizada de backups diários e teste de restauração do PostgreSQL (gerenciado pelo Neon/Supabase ou rotina `pg_dump` off-site se auto-hospedado).

---

## 7. Identidade, autenticação e autorização

### Classificação: `Decisão recomendada`

- **Estratégia:** autenticação por e-mail e senha baseada em **sessão persistida em banco (cookies HTTP-only, `Secure` em produção, `SameSite=Lax`)** gerenciada pelo **Better Auth** com hash de senha seguro (Scrypt/Argon2) e fluxo de recuperação de senha via `EmailProvider`.
- **Fonte de verdade:** tabelas `users`, `sessions` e `access_grants` no PostgreSQL.
- **Autorização em duas camadas no servidor (nunca apenas no frontend):**
  1. **Autorização por papel (RBAC):** middleware/guards de servidor exigindo `role === 'admin'` em todas as rotas `/admin/*` e Server Actions administrativas (extensível a `reviewer` se aprovado).
  2. **Autorização por recurso/cargo (ABAC via `access_grants`):** helper central `requireActivePositionAccess(userId, positionId)` executado em toda consulta de questão paga, envio de resposta, início/retomada de simulado e painel de desempenho. Verifica `status === 'active'` e `(expires_at IS NULL OR expires_at > NOW())`.
- **Limite de sessões simultâneas (`RN07`):** hook pós-login no módulo `auth` conta sessões ativas do `user_id` ordenadas por `created_at`; quando exceder `MAX_CONCURRENT_SESSIONS` (padrão `1`, configurável até `2` por variável de ambiente), revoga as sessões excedentes mais antigas e sinaliza motivo na sessão encerrada para exibir aviso amigável na UI.
- **Proteção de segredos:** `BETTER_AUTH_SECRET`, `DATABASE_URL` e chaves externas existem apenas em `.env` (ignorado pelo Git) e nunca são prefixadas com `NEXT_PUBLIC_`.
- **Cenários mínimos de teste de acesso:**
  1. Visitante anônimo acessa apenas catálogo público e as 5 questões `is_free_sample` de um cargo; tentativa de ler questão não-amostra retorna `401/403`.
  2. Usuário autenticado sem `access_grant` ativo (ou com `status = revoked` / `expired`) é bloqueado ao tentar ler questões ou iniciar simulado do cargo.
  3. Usuário `student` tentando invocar rotas ou Server Actions de `/admin` recebe `403`.
  4. Segundo login com `MAX_CONCURRENT_SESSIONS=1` invalida imediatamente a primeira sessão.

---

## 8. Contratos e APIs

### Classificação: `Decisão recomendada`

Como a aplicação é um monólito Next.js, recomenda-se **Server Components + Server Actions validadas por Zod** para interações internas autenticadas e **Route Handlers HTTP (`/api/*`)** apenas onde há integração externa, endpoint público técnico ou necessidade explícita de HTTP:

### 8.1. Endpoints HTTP públicos/técnicos (`/api/*`)
- `ALL /api/auth/[...all]` — manipulador do Better Auth (login, cadastro, logout, recuperação de senha).
- `POST /api/webhooks/payments/mercadopago` — recebimento de notificações Pix (Bloco 1B; validação HMAC + idempotência + confirmação na API do gateway).
- `GET /api/orders/[orderId]/status` — consulta leve autenticada (polling) do status de um pedido do próprio usuário durante a tela do Pix.
- `GET /api/health` — verificação de saúde da aplicação e conectividade com PostgreSQL (`200 OK` / `503`).
- `GET /api/media/[...key]` — entrega controlada de mídia em ambiente local (em produção substituível por URL pública/CDN do `StorageProvider`).

### 8.2. Interfaces internas críticas (Portas plugáveis)
- **`PaymentProvider`** (`src/lib/payments/types.ts`):
  - `createPixCharge(input: { orderId, amountCents, payerEmail, payerName, expiresAt }): Promise<PixChargeResult>`
  - `verifyWebhookSignature(headers, rawBody): boolean`
  - `fetchPaymentStatus(providerPaymentId): Promise<ExternalPaymentSnapshot>`
  - `refundPayment(providerPaymentId): Promise<RefundResult>`
- **`StorageProvider`** (`src/lib/storage/types.ts`):
  - `uploadImage(input: { key, buffer, contentType }): Promise<{ key, publicUrl }>`
  - `deleteObject(key): Promise<void>`
  - `getPublicUrl(key): string`
- **`EmailProvider`** (`src/lib/email/types.ts`):
  - `sendPasswordReset(input: { to, resetUrl }): Promise<void>`
  - `sendPurchaseConfirmation(input: { to, positionName, accessUrl, expiresAt }): Promise<void>`

### 8.3. Contratos de domínio críticos (Zod)
- **Schema do Importador em Lote JSON (`QuestionBatchImportSchema`):** valida lote de questões + textos-base + 4 ou 5 alternativas (garantindo exatamente 1 correta, explicações preenchidas, origem válida e status inicial forçado para `draft`), retornando lista detalhada de erros por item antes de persistir.
- **DTOs de Resolução (`QuestionForSolving`):** nunca incluem `is_correct`, `general_explanation_md` nem `alternatives[].explanation_md`. Apenas após `submitStudyAnswer` ou `finishMockExam` o servidor retorna `AnswerFeedbackDTO` / `MockExamResultDTO`.

---

## 9. Segurança, privacidade e dados sensíveis

### Classificação: `Decisão recomendada`

- **Sigilo de gabarito (`RN08`):** projeção explícita de colunas nas queries Drizzle ao montar payload de questão para resolução; correção e cálculo de pontuação executados exclusivamente no servidor.
- **Prevenção de XSS e injeção:** consultas 100% parametrizadas pelo Drizzle ORM; validação rigorosa de entrada com Zod; renderização de Markdown sanitizada (`rehype-sanitize`) bloqueando HTML/scripts arbitrários; validação de MIME type e tamanho máximo (ex.: 2 MB) no upload de imagens.
- **Proteção contra abuso e scraping:** rate limiting em memória (suficiente em instância única do MVP, evoluível para Redis se escalar horizontalmente) aplicado em login, recuperação de senha, criação de pedido Pix e listagem de questões.
- **Segurança de webhooks financeiros (`RN03`):** verificação da assinatura HMAC (`x-signature`) + registro único em `webhook_events` + consulta ativa na API do provedor confirmando `status`, `amount_cents` e `external_reference` antes de liberar acesso em transação atômica.
- **Privacidade e LGPD (`RNF06`):** coleta mínima (nome, e-mail e credenciais; sem coleta desnecessária de documentos no cadastro); páginas estáticas/legais acessíveis antes do checkout (Termos de Uso, Privacidade, Reembolso CDC 7 dias e Notice & Takedown); fluxo administrativo/usuário para exclusão ou anonimização de conta (anonimizando PII em `users`, revogando sessões e mantendo apenas registros contábeis/fiscais mínimos em `orders`/`payments`).

---

## 10. Logs, observabilidade e auditoria

### Classificação: `Decisão recomendada`

- **Logs estruturados:** logger JSON simples no servidor (`src/lib/logger`) com níveis (`info`, `warn`, `error`), `requestId`, `module` e contexto mascarado (nunca logar senhas, tokens de sessão, segredos de webhook ou payload integral sensível).
- **Trilha de auditoria (`audit_logs`):** gravação obrigatória em banco para operações sensíveis: concessão/revogação de acesso cortesia, liberação por reconciliação manual, estorno/reembolso, prorrogação em lote de validade, publicação/anulação/correção de gabarito de questões, alteração de papel/suspensão de usuário e takedown autoral.
- **Observabilidade proporcional ao estágio:**
  - *Desenvolvimento / Bloco 1A:* logs no console + `/api/health`.
  - *Produção (Bloco 1C — `Pendência` vinculada à infra):* monitoramento externo gratuito de disponibilidade (`/api/health` via UptimeRobot ou equivalente) e avaliação opcional de Sentry apenas após abertura comercial.

---

## 11. Integrações externas

| Integração | Fase | Classificação | Limites de falha, retry e fallback |
|---|---|---|---|
| **Provedor de Pagamento Pix (Mercado Pago)** | Bloco 1B | `Decisão recomendada` | Encapsulado em `PaymentProvider`. Timeout curto (8–10s) nas chamadas HTTP; criação de Pix reaproveita cobrança `pending` válida (30 min) evitando duplicidade; webhook idempotente via `webhook_events` retorna `200` para duplicatas e `5xx` em erro transitório para permitir retry automático do gateway; **fallback operacional:** botão administrativo *"Reconsultar pagamento"* (`RF08`) executa verificação ativa sob demanda. |
| **E-mail Transacional (Resend em prod / Console em dev)** | Bloco 1A (dev) / 1C (prod) | `Decisão recomendada` | Encapsulado em `EmailProvider`. Falha no envio de e-mail de confirmação de compra **nunca reverte** a liberação do `access_grant` (execução desacoplada com log de erro e opção de reenvio/consulta na conta). |
| **Armazenamento de Objetos (Local em dev / S3-compatível em prod)** | Bloco 1A (dev) / 1C (prod) | `Pendência` (prod) | Encapsulado em `StorageProvider`. Chaves relativas salvas no banco (`image_key`), nunca URLs absolutas acopladas ao domínio do provedor — facilita trocar de storage sem migrar registros. |
| **Provedor de LLM (Script CLI offline)** | Bloco 1A (offline) | `Decisão recomendada` | Executado apenas na máquina do operador (`scripts/content-cli/`); indisponibilidade da API de IA **não afeta** a plataforma em produção. |

---

## 12. Ambientes, deploy e infraestrutura

### Classificação: `Pendência` (Produção explicitamente adiada para o Bloco 1C) + `Decisão recomendada` (Ambiente local)

- **Ambiente de Desenvolvimento Local (ativo desde o Incremento 0):**
  - App Next.js executando via `npm run dev` na máquina local.
  - PostgreSQL local via `docker-compose.yml` (ou instalação local do PostgreSQL).
  - Adaptadores locais (`LocalDiskStorageProvider`, `ConsoleEmailProvider`, `MockPaymentAdapter`), permitindo desenvolver e testar 100% do Bloco 1A (e simular o Bloco 1B) sem depender de nuvem ou credenciais pagas.
- **Ambiente de Produção (`Pendência` — decisão reservada para o Bloco 1C):**
  - Conforme diretriz explícita do solicitante na sessão, a escolha final da infraestrutura de produção será avaliada quando as funcionalidades principais já estiverem implementadas e testadas localmente.
  - **Alternativas mantidas 100% compatíveis pela arquitetura:**
    1. *Alternativa A — Híbrida (VPS existente + PostgreSQL gerenciado, ex.: Neon em São Paulo + Cloudflare R2):* baixo custo fixo, sem gerenciamento manual de backups de banco, exige apenas operação simples de container Docker na VPS.
    2. *Alternativa B — 100% VPS enxuta (Docker Compose/Coolify com Next.js + PostgreSQL + Caddy + backup diário `pg_dump` para storage off-site):* custo marginal próximo de zero, porém maior responsabilidade de hardening, manutenção de SO e testes de restore.
    3. *Alternativa C — 100% PaaS gerenciada (ex.: Railway/Render/Vercel comercial + banco gerenciado + R2):* menor esforço operacional, porém gera custo fixo mensal recorrente em moeda estrangeira mais cedo.
  - **Restrição preservada:** gerar `Dockerfile` multi-stage apenas no Bloco 1C (ou mantê-lo opcional e leve), garantindo `output: "standalone"` compatível tanto com container quanto com PaaS.

---

## 13. CI/CD e automação

### Classificação: `Decisão recomendada` (enxuta)

- **CI mínimo no GitHub Actions (a partir do Incremento 0/1A):** workflow leve em push/PR executando `lint`, `typecheck` (`tsc --noEmit`), testes unitários (`vitest`) e `build` (sem exigir segredos de produção).
- **CD (Deploy contínuo):** `Pendência` vinculada à escolha de hospedagem no Bloco 1C (deploy automático via Coolify/GitHub Actions SSH ou integração nativa de PaaS).

---

## 14. Estratégia de testes

### Classificação: `Decisão recomendada` (será detalhada em `QUALITY_PLAN.md` no `pda:quality`)

Foco proporcional ao risco — testar profundamente regras de dinheiro, acesso, sigilo e pontuação antes de buscar cobertura cosmética:

1. **Testes Unitários (Vitest):**
   - Motor de vínculo de questões em 2 camadas (taxonomia geral + escopo municipal/cargo + overrides de inclusão/exclusão).
   - Cálculo de pontuação simples e ponderada pelos pesos do edital (incluindo questões em branco e questões anuladas).
   - Regras de validade de `access_grant` (30 dias pós-prova vs. mínimo 180 dias, prorrogação em lote e cortesia).
   - Validação de schema Zod do importador em lote JSON e do gate editorial de 6 critérios.
2. **Testes de Integração (Vitest + PostgreSQL de teste):**
   - Controle de acesso (`requireActivePositionAccess` negando sem acesso/expirado/revogado e permitindo pago/cortesia).
   - Limite de sessões simultâneas (`MAX_CONCURRENT_SESSIONS`).
   - Sigilo de gabarito (verificar que payload retornado durante resolução não contém `is_correct` nem explicação).
   - Fluxo de webhook Pix: validação HMAC, idempotência (`webhook_events`), prevenção de Pix duplicado (30 min), reconciliação e revogação automática em reembolso.
   - Versionamento de questões (`question_revisions` + arquivamento/anulação + recálculo, se ativo).
3. **Testes E2E críticos (Playwright — viewport mobile 360px):**
   - Degustação de 5 questões grátis sem login.
   - Fluxo do aluno com acesso cortesia: login → Modo Estudo (filtro *"somente que errei"*) → Modo Simulado (interromper/retomar/finalizar) → Painel de Desempenho.
   - Fluxo Admin: importar lote JSON → revisar/publicar → conceder acesso cortesia → tratar reporte de erro.

---

## 15. Performance e escalabilidade

### Classificação: `Decisão recomendada`

- **Desempenho mobile 4G (`RNF02`):**
  - Páginas públicas (catálogo/concursos/cargos) renderizadas no servidor (SSR/ISR) com payload mínimo de JavaScript no cliente.
  - Paginação baseada em cursor/limite nas listagens de questões e painéis administrativos.
  - Imagens redimensionadas/otimizadas no upload ou entrega e carregamento sob demanda (`lazy`).
  - Índices PostgreSQL estratégicos: `(subject_id, topic_id, education_level, status)` em `questions`; `(user_id, position_id, status)` em `access_grants`; `(user_id, question_id, answered_at DESC)` em `user_answers`; `(provider, external_event_id)` único em `webhook_events`.
- **Escalabilidade esperada:** um único nó Next.js + PostgreSQL com esses índices suporta confortavelmente milhares de candidatos e centenas de milhares de respostas sem necessidade de cache distribuído (Redis) ou microserviços na Fase 1 e Fase 2. Caso o volume cresça no futuro, o rate limiter e sessões/cache podem migrar para Redis mantendo o mesmo código de domínio.

---

## 16. Migração e rollback

### Classificação: `Decisão recomendada` (com parte operacional dependente do Bloco 1C)

- **Migração de banco:** exclusivamente via migrations versionadas e incrementais do Drizzle (`drizzle-kit generate` / `migrate`), executadas antes de ativar nova versão da aplicação; priorizar mudanças retrocompatíveis (*expand-and-contract*) em produção.
- **Migração de dados legados:** `Não aplicável` (projeto greenfield sem base legada de usuários ou vendas).
- **Rollback de código:** reverter imagem/deploy para o commit/tag anterior; alterações destrutivas de coluna/tabela só devem ocorrer em release posterior após estabilização.
- **Rollback de dados:** dependerá do mecanismo de backup/snapshot definido no Bloco 1C (PITR em banco gerenciado ou restauração de `pg_dump` testado em VPS).

---

## 17. Implementação incremental e backlog técnico inicial

Proposta de fatiamento em **macro-blocos técnicos** (acima do nível de task, para detalhamento em `DEVELOPMENT_PLAN.md` no `pda:roadmap`), alinhada às ressalvas `PRD-RVW-004`, `PRD-RVW-008` e à decisão de adiar infraestrutura de produção:

- **Incremento 0 — Fundação Local (`INC0`):**
  - Inicializar projeto Next.js + TypeScript + Tailwind/shadcn, configurar `docker-compose.yml` com PostgreSQL local, Drizzle ORM + schema inicial de auth, Better Auth (e-mail/senha + `role`), adaptadores locais (`LocalDiskStorage`, `ConsoleEmail`), `/api/health`, estrutura modular `src/modules/*`, lint/typecheck/Vitest e CI básico.
- **Bloco 1A — Estudo, Curadoria e Acesso Cortesia (prioridade imediata — testes reais):**
  - `FEAT` Catálogo interno/admin de bancas, concursos (com suporte a estado `pre_edital` e `exam_date` opcional), cargos e matriz de disciplinas/assuntos/pesos.
  - `FEAT` Gestão de questões (vínculo em 2 camadas, texto-base, imagem via `StorageProvider`, importador JSON validado por Zod, aprovação humana nos 6 critérios, versionamento Nível 1 e Nível 3/anulação).
  - `FEAT` Gestão administrativa de usuários e concessão/revogação de **acesso cortesia**.
  - `FEAT` Ambiente do aluno: **Modo Estudo** (filtros + *"somente que errei"* + feedback imediato + reporte simples de erro), **Modo Simulado** (Oficial do Cargo com pesos + Rápido por Disciplina, retomável e gabarito blindado) e **Painel de Desempenho** (3 assuntos mais fracos + histórico).
  - `FEAT` Script CLI local de apoio editorial com IA (`scripts/content-cli/`) gerando JSON validado para revisão humana.
- **Bloco 1B — Vitrine Pública, Degustação e Vendas Pix (abertura comercial):**
  - `FEAT` Páginas públicas SEO + Open Graph + aviso de pré-edital + **degustação de 5 questões grátis sem login** + páginas legais (Termos, Privacidade, Reembolso, Takedown).
  - `FEAT` Checkout Pix via `MercadoPagoPixProvider` (R$ 19,90 por cargo, reaproveitamento 30 min, UTMs, webhook HMAC + `webhook_events` + confirmação API + polling + reconciliação manual + revogação automática em estorno + prorrogação em lote).
  - `FEAT` Hardening comercial: limite de sessões simultâneas, rate limiting, fluxo LGPD de exclusão/anonimização e (se confirmado) recálculo retroativo de gabarito (Nível 2 de versionamento).
- **Bloco 1C — Feature de Infraestrutura e Deploy em Produção (decisão adiada):**
  - `FEAT` Definição de topologia final (VPS vs. Híbrida vs. PaaS), provisionamento de PostgreSQL, adaptador cloud de `StorageProvider` e `EmailProvider` (Resend), HTTPS/domínio, backup/teste de restore, monitoramento (`/api/health`) e homologação ponta a ponta com Pix real.

---

## 18. Critérios técnicos de pronto e aceite

O desenho técnico só será considerado realizado na primeira entrega quando verificáveis os seguintes critérios:

1. Aplicação sobe integralmente em ambiente local limpo com `docker compose up -d` + migrations do Drizzle + `npm run dev`, respondendo `200 OK` em `/api/health`.
2. `lint`, `typecheck`, `build` e suíte de testes automatizados (Vitest + Playwright) passam integralmente sem erros.
3. Todas as regras críticas de segurança e negócio estão verificadas por testes automatizados: bloqueio de acesso não autorizado, sigilo de gabarito no payload de resolução, cálculo de pontuação simples/ponderada, vínculo de questões em 2 camadas, limite de sessões simultâneas, idempotência/HMAC de webhook Pix e revogação automática em reembolso.
4. Nenhuma regra de domínio referencia diretamente SDK de storage, e-mail ou gateway de pagamento (100% isolado atrás das interfaces em `src/lib/*`).
5. Todas as alterações de schema residem em migrations versionadas do Drizzle, sem segredos commitados no Git.
6. Em homologação do Bloco 1C (produção), existe execução comprovada de backup e restauração do banco de dados, HTTPS ativo e monitoramento configurado para `/api/health`.

---

## 19. Riscos, pendências e ADRs sugeridas

### 19.1. Riscos técnicos
- **`Risco` (Alto) — Aumento de complexidade se o recálculo retroativo de notas (Nível 2) entrar cedo demais:** recalcular `user_answers` e `attempts` em cascata adiciona risco de inconsistência em um MVP enxuto. *Mitigação:* implementar Nível 1 (cosmético) e Nível 3 (nova versão/anulação) no Bloco 1A e avaliar com o dono do produto se Nível 2 entra no Bloco 1B ou fica simplificado.
- **`Risco` (Médio) — Acoplamento acidental à hospedagem durante desenvolvimento:** usar APIs específicas de filesystem ou de um provedor de nuvem diretamente nas rotas dificultaria a escolha futura no Bloco 1C. *Mitigação:* obrigatoriedade das interfaces `StorageProvider`, `EmailProvider` e `PaymentProvider` desde o Incremento 0.
- **`Risco` (Médio) — Divergência entre estado de pré-edital e edital oficial:** mudanças posteriores de banca, disciplinas ou pesos. *Mitigação:* `exam_boards`, `position_subjects` e `position_topics` completamente editáveis sem alterar o banco de questões já cadastrado.
- **`Risco` (Médio) — Falha ou atraso de webhook Pix em produção:** *Mitigação:* reconciliação manual no Admin + validação dupla na API do Mercado Pago.

### 19.2. Pendências para validação humana
1. **`Pendência` — Confirmação da stack de código recomendada (Seção 5):** `Next.js (App Router) + TypeScript + Tailwind/shadcn + PostgreSQL + Drizzle ORM + Zod + Better Auth`.
2. **`Pendência` — Confirmação do fatiamento em Blocos 1A → 1B → 1C (Seção 17):** aprova priorizar Estudo + Acesso Cortesia (1A), depois Degustação + Pix (1B) e decidir Infraestrutura de Produção no Bloco 1C?
3. **`Pendência` — Confirmação dos defaults das ressalvas do PRD (Seção 1):** modo `pre_edital`, apenas 2 perfis iniciais (`student` e `admin`), recálculo retroativo adiado para 1B/simplificado e regras de questão em branco/anulada/escolaridade/cortesia.
4. **`Pendência` (Adiada deliberadamente para o Bloco 1C) — Topologia de infraestrutura de produção:** escolha entre VPS + Neon + R2, 100% VPS ou PaaS gerenciada.
5. **`Pendência` — Ambiente local:** confirmar se Docker está instalado na máquina de desenvolvimento para subir o PostgreSQL local (ou se prefere PostgreSQL nativo).

### 19.3. ADRs sugeridas (a registrar quando cada decisão for formalizada)
- **ADR-001:** Adoção de Monólito Modular Full-Stack com Next.js App Router, Drizzle ORM e Better Auth.
- **ADR-002:** Desacoplamento de provedores externos via portas leves (`StorageProvider`, `PaymentProvider`, `EmailProvider`) para independência de infraestrutura.
- **ADR-003:** Estratégia de vínculo de questões em 2 camadas e versionamento incremental.
- **ADR-004 (Bloco 1C):** Escolha da topologia de hospedagem, banco de dados, storage e estratégia de backup em produção.
