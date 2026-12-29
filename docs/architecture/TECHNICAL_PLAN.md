# Plano Técnico — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `repositories.pda.path: "."`, `repositories.app.path: "."`)
- **Status:** Consolidado — pronto para reavaliação crítica (`P-04`) e avanço ao Roadmap (`pda:roadmap`), Quality Plan (`pda:quality`) e Incremento 0
- **Versão:** 2.1 (consolidação das decisões técnicas confirmadas pelo dono do produto em 2026-12-29 + incorporação integral dos achados `TP-RVW-009` a `TP-RVW-015`)
- **Data:** 2026-12-29
- **Histórico de atualização deste artefato:**
  - `v1.0` (2026-12-23): versão inicial produzida sobre a versão descartada do PRD (`v1.0` de 2026-12-22) e revisada em `TECHNICAL_PLAN_REVIEW.md` (2026-12-23).
  - `v2.0` (2026-12-29): reemissão integral alinhada ao PRD canônico v3.0 e `PRD_DECISOES_V1.md` (`DEC-01`–`DEC-26`), incorporando preventivamente `TP-RVW-001`–`TP-RVW-008` e revisada em `TECHNICAL_PLAN_REVIEW.md` (`aprovado com ressalvas`, achados `TP-RVW-009`–`TP-RVW-015`).
  - `v2.1` (2026-12-29): consolidação das decisões confirmadas em alinhamento técnico com o dono do produto e resolução integral dos 7 achados `TP-RVW-009` a `TP-RVW-015`:
    1. *Decisões confirmadas (`ADR-001`, `ADR-002`, `ADR-003`, `ADR-005` e `LAC-OP-02`):* stack núcleo (`Next.js 15+ + TS + Tailwind/shadcn + PostgreSQL 16 + Drizzle + Zod + Better Auth`), ambiente local verificado (`Node.js v24.19.0` + `Docker v29.9.3`), gateway **Mercado Pago** (Pix + Cartão SAQ-A), chaves UUIDv4 via CDN para imagens, troca de e-mail com confirmação obrigatória, tabela local `platform_error_events` (30 dias), bordas `PRD-RVW-012` e orçamentos 4G/99,5%/RPO 24h/RTO 4h.
    2. *Resolução de `TP-RVW-009`:* desacoplado o método de pagamento por tentativa em `payments` (permitindo troca Pix ↔ Cartão sob a mesma `order` `pending`), expiração sob lock transacional e política determinística para webhook tardio com **estorno automático via API do Mercado Pago** em pagamento duplicado (fallback: alerta admin).
    3. *Resolução de `TP-RVW-010`:* eliminado rate limiting em memória em produção; padronizado **`PostgresRateLimiter` (`rate_limit_buckets`)** compatível com Vercel serverless, Railway e VPS a custo extra zero, mantendo a escolha final de hospedagem (`ADR-004`) aberta até o Bloco Interno 4.
    4. *Resolução de `TP-RVW-011`:* formalizadas 4 garantias do Better Auth (`session.cookieCache` desabilitado, validação de cookie assinado + prefixo `__Secure-` em `revoked_session_notices`, `role`/`status` com `input: false` + bootstrap admin via CLI, e troca de e-mail exigindo verificação do novo endereço).
    5. *Resolução de `TP-RVW-012`:* formalizado o serviço idempotente `reconcileExpiredAttempts(userId, positionId?)` e seus gatilhos obrigatórios antes de criar/abrir simulados, histórico, desempenho e KPIs.
    6. *Resolução de `TP-RVW-013`:* formalizada a fórmula única de elegibilidade do banco compartilhado (incluindo `positions.accept_other_boards`, escolaridade exata e `position_topics` vazio) e definido alerta destacado no admin sem pausa automática caso cargo já à venda caia abaixo da trava mínima após anulação/takedown.
    7. *Resolução de `TP-RVW-014` e `TP-RVW-015`:* *allowlist* anti-PII obrigatória em `webhook_events.payload_json` e `audit_logs.diff_json`, `UNIQUE NULLS NOT DISTINCT` em `public_page_views_daily`, filtro `status = 'published'` + alerta admin para `< 5` amostras válidas e tabela `platform_error_events`.
- **Fontes inventariadas, autoridade e aplicabilidade:**
  1. `docs/product/PRD.md` — versão `3.0` (2026-12-29), SHA-256 `ef27e727...`; autoridade primária de produto, escopo, regras (`RN01`–`RN12`), RNFs e critérios de aceite. **Integralmente aplicada.**
  2. `docs/product/PRD_REVIEW.md` — revisão `P-02` (2026-12-29), SHA-256 `e32a3c3b...`; conclusão `aprovado com ressalvas` (0 bloqueios). Ressalvas `PRD-RVW-010`–`PRD-RVW-014` **integralmente tratadas**.
  3. `docs/inputs/PRD_DECISOES_V1.md` — versão `1.0` (2026-12-29), SHA-256 `ee76b29c...`; decisões explícitas do dono do produto (`DEC-01`–`DEC-26`). **Integralmente aplicada.**
  4. `docs/inputs/prd.md` — versão `1.0` (SHA-256 `dc16d41d...`); referência histórica de requisitos base e sugestões técnicas revisáveis (`DEC-26`).
  5. `docs/inputs/ARCHITECTURE_STANDARDS.md` — template inicial (`01249a9e...`, placeholders `a definir`/`TODO`); princípios gerais aplicados; deverá ser atualizado com a stack confirmada após aprovação/Incremento 0.
  6. `.pda-workspace.yaml` — `schema_version: 1`, `project_id: "aprova-concursos"`, `mode: "single-repo"`. **Autoridade normativa de estrutura.**
  7. `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (revisão da v2.0, 2026-12-29) — achados `TP-RVW-009` a `TP-RVW-015` **integralmente incorporados**.
  8. **Alinhamento técnico com o dono do produto (2026-12-29)** + **inspeção do ambiente local** (`Node.js v24.19.0`, `Docker v29.9.3`, sem `psql` nativo) — fonte direta das confirmações registradas nesta v2.1.
  9. Codebase da aplicação — inexistente até o momento (projeto greenfield pré-`INC0`).
- **Nível de confiança:** **Alto** para arquitetura de aplicação, stack, modelagem relacional, identidade/Better Auth, elegibilidade de questões, simulados/histórico congelado, fluxo Mercado Pago SAQ-A, LGPD e observabilidade; **Médio-Alto** apenas para provisionamento final de produção (`ADR-004`), deliberadamente reservado para o Bloco Interno 4 mantendo portabilidade integral.
- **Gates de entrada e saída:**
  - *Gate de entrada (`P-02`):* **Atendido** (`PRD_REVIEW.md` = `aprovado com ressalvas`, 0 bloqueios).
  - *Gate de saída (para reavaliação `P-04`, `pda:roadmap`, `pda:quality` e `pda:increment-zero`):* todas as pendências pré-`INC0` e achados `TP-RVW-009`–`TP-RVW-015` encontram-se fechados; permanece aberta apenas a escolha final de hospedagem de produção (`ADR-004`) para o Bloco Interno 4 e as dependências externas comerciais/legais (`D01`–`D06`).

---

## 1. Objetivo e premissas

### 1.1. Objetivo
Transformar o PRD canônico v3.0 (`docs/product/PRD.md`) e as decisões confirmadas pelo dono do produto em um desenho técnico **coeso, modular, seguro, testável, mobile-first e 100% portável** para a primeira entrega comercial do **Aprova Concursos** (Prefeitura de Itaberaí – GO, com base preparada para expansão multi-município e multi-banca), sem microserviços prematuros e sem vendor lock-in de hospedagem ou gateway.

### 1.2. Premissas, restrições e regras de borda confirmadas

| Classificação | Item | Requisitos / Fonte | Consequência e rastreabilidade |
|---|---|---|---|
| `Restrição` | **Repositório único (`single-repo`)** | `.pda-workspace.yaml` (`pda: "."`, `app: "."`) | Código da aplicação, testes, migrations e artefatos canônicos `docs/` convivem no mesmo repositório com fronteiras explícitas de pastas. |
| `Restrição` | **Autoridade exclusivamente server-side** | `RN03`, `RN04`, `RN08`, `RN09`, `RN11`, `RNF03` | Autorização (`Candidato`/`Administrador` + `access_grants`), sigilo de gabarito, cronômetro/auto-finalização de simulados, cálculo de notas/pesos, confirmação de pagamentos e revogação em estorno/chargeback ocorrem estritamente no servidor. |
| `Restrição` | **IA restrita aos bastidores editoriais no MVP** | `DEC-04`, `RN10`, `DEC-PROD-06` | Zero chamadas de LLM em tempo real para candidatos; custo variável de IA por aluno = zero; toda questão importada ou gerada entra em `in_review` até aprovação humana (`RN08`). |
| `Restrição` | **Web responsivo mobile-first (≥ 360px), instalável e online-only** | `DEC-07`, `DEC-25`, `RNF01` | Instalação básica na tela inicial via Web App Manifest; modo offline real fora do escopo (sem Service Worker de cache offline de questões/simulados). |
| `Restrição` | **Entrega única externa completa** | `DEC-26`, `PRD-RVW-010` | A liberação externa ocorre somente com todos os 8 blocos do MVP homologados; a construção interna é sequenciada em incrementos verificáveis no Roadmap (`pda:roadmap`). |
| `Restrição` | **Escopo PCI-DSS mínimo (SAQ-A) para Cartão de crédito** | `DEC-09`, `RN04`, `RNF03` | Dados sensíveis de cartão (PAN, CVV, validade) nunca transitam nem são armazenados no servidor da aplicação; captura exclusivamente em checkout hospedado ou tokenização oficial do provedor. |
| `Decisão confirmada` | **Borda 1 (`PRD-RVW-012`) — Validade em Pré-Edital com `exam_date` nula** | `RN05`, `RN06`, `DEC-11`; confirmado em 2026-12-29 | Quando `contests.exam_date` for `NULL` na liberação, `access_grants.expires_at` nasce em `granted_at + min_access_days` (padrão `180` dias) com `sync_with_contest_exam_date = true`. Ao cadastrar ou adiar `exam_date`, recalcula automaticamente `expires_at = GREATEST(expires_at, granted_at + min_access_days, exam_date + access_grace_days)` (nunca encurtando validade já concedida). |
| `Decisão confirmada` | **Borda 2 (`PRD-RVW-012` / `TP-RVW-013`) — Trava mínima de questões vs. cortesia e queda pós-publicação** | `DEC-14`, `DEC-25`, `RN06`; confirmado em 2026-12-29 | A trava configurável (ref. `100` questões `published` elegíveis cobrindo todas as `position_subjects`) bloqueia **exclusivamente a ativação da venda pública** (`sales_enabled`), permitindo **acesso manual de cortesia** para testes pré-edital. Se um cargo já à venda cair abaixo do mínimo após anulação ou *takedown* autoral, o sistema exibe **alerta destacado no painel admin** para reposição rápida, sem pausar a venda automaticamente. |
| `Decisão confirmada` | **Ambiente local de desenvolvimento verificado** | Inspeção local + confirmação em 2026-12-29 (`TP-RVW-015`) | `Node.js v24.19.0` e `Docker v29.9.3` verificados na máquina local (sem `psql` nativo) → PostgreSQL 16 local operado via `docker-compose.yml`. |

---

## 2. Arquitetura recomendada e justificativa

### Classificação: `Decisão confirmada` — Monólito Modular Full-Stack com Portas e Adaptadores leves (`ADR-001`)

- **Requisitos atendidos:** todos os requisitos funcionais (`RF01`–`RF10`), regras de negócio (`RN01`–`RN12`), RNFs (`RNF01`–`RNF06`) e critérios de aceite da Seção 18 de `docs/product/PRD.md` v3.0.
- **Fonte:** `docs/product/PRD.md` v3.0, `docs/inputs/ARCHITECTURE_STANDARDS.md` (Seção 1), `docs/inputs/prd.md` (Seção 8) e confirmação humana em 2026-12-29.
- **Justificativa:** um único aplicativo full-stack organizado em módulos de domínio coesos elimina comunicação entre serviços, duplicação de contratos/schemas, gestão de CORS e múltiplos pipelines de deploy. Ao isolar apenas as **3 integrações externas mutáveis** (`PaymentProvider`, `StorageProvider` e `EmailProvider`) e a interface `RateLimiter` (com implementação padrão em PostgreSQL), a aplicação roda 100% localmente via Docker, mantém portabilidade total entre Vercel, Railway ou VPS (`ADR-004`) e concentra toda a lógica sensível em um único runtime fortemente tipado.
- **Consequências e trade-offs:**
  - *Ganhos:* alta velocidade de entrega para MVP denso (`PRD-RVW-010`), SEO/Open Graph nativo (`DEC-08`), tipagem ponta a ponta entre banco, domínio e UI, zero sincronização de bases de usuários, único artefato de deploy.
  - *Trade-offs:* vitrine pública, área do candidato e painel administrativo compartilham o mesmo ciclo de deploy e runtime (plenamente adequado às Fases 1 e 2); exige disciplina de fronteiras internas entre `src/app`, `src/modules/*` e `src/lib/*`.
- **Alternativas consideradas (`Alternativa` — descartadas na confirmação de 2026-12-29):**
  1. *SPA separada (React/Vite) + Backend dedicado (FastAPI/NestJS):* descartada por dobrar pipelines, complicar SEO/Open Graph nativo (`DEC-08`) e duplicar contratos sem ganho de escala no MVP.
  2. *BaaS acoplado no cliente (Supabase Auth + RLS + Storage):* descartada por exigir sincronização entre `auth.users` e tabelas de domínio, dificultar revogação síncrona imediata de 1 sessão simultânea (`DEC-21`) e anonimização LGPD (`DEC-24`), além de introduzir acoplamento prematuro de provedor. *(PostgreSQL gerenciado no Neon ou Supabase segue 100% compatível via `DATABASE_URL`.)*
- **Nível de confiança:** Alto.
- **Validação pendente:** nenhuma para arquitetura base (apenas registro formal de `ADR-001`).

```text
          [Smartphone ≥ 360px (Web / PWA instalável) | Desktop]
                                   │
             HTTPS · SSR (SEO/OG) · Server Actions · Route Handlers
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│             Monólito Modular Full-Stack (Next.js + TypeScript)          │
│                                                                         │
│  Entrega (src/app): (public) | (auth) | (candidate) | (admin) | /api    │
│                                  │                                      │
│  Domínio (src/modules):                                                 │
│    auth · catalog · questions · study · review · billing · admin        │
│                                  │                                      │
│       ┌──────────────────────────┼──────────────────────────┐           │
│       ▼                          ▼                          ▼           │
│  Drizzle ORM              Portas Internas             Segurança/Zod     │
│  (PostgreSQL 16+    Payment | Storage | Email     Sanitização MD + HMAC │
│   + RateLimiter)                                                        │
└───────┬──────────────────────────┬──────────────────────────┬───────────┘
        │                          │                          │
        ▼                          ▼                          ▼
 [PostgreSQL 16+        [Dev: Mock/LocalDisk/Console]   [Scripts Offline]
  Docker local /        [Prod: Mercado Pago | R2/S3 |    Extração/IA CSV/JSON
  Gerenciado em prod]    Resend/SMTP]                    (fora do runtime)
```

---

## 3. Aderência a `docs/inputs/ARCHITECTURE_STANDARDS.md`

- **Classificação:** `Decisão confirmada` (aderência aos princípios gerais) + `Pendência` (espelhamento da stack confirmada e comandos reais após `INC0`).
- **Situação verificada:** `docs/inputs/ARCHITECTURE_STANDARDS.md` permanece no template inicial gerado por `pda-init` (`a definir`/`TODO`), sem contradição com este Plano Técnico.
- **Aderência verificada às regras vigentes (Seções 1, 2, 4 e 5):**
  - Separação entre artefatos PDA em `docs/` e código em `single-repo`.
  - Simplicidade modular sem microserviços prematuros.
  - Validação e autorização estritamente server-side e segredos em `.env` fora do Git (apenas `.env.example` versionado).
- **Ação posterior:** após a conclusão do Incremento 0, atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` com a stack confirmada e os comandos reais de instalação/testes/lint/build e executar `pda:bootstrap`.

---

## 4. Organização do repositório e separação de camadas/componentes

### Classificação: `Decisão confirmada` (dentro da `Restrição` `single-repo` de `.pda-workspace.yaml`)

- **Requisitos atendidos:** `RNF04` (extensibilidade modular), `prd.md` Seção 17 e `ARCHITECTURE_STANDARDS.md` Seções 2 e 4.
- **Justificativa:** isola cada contexto de negócio em `src/modules/<dominio>` mantendo `src/app` fino, o que favorece testes unitários/integração independentes e decomposição em tarefas pequenas no `pda:run`.
- **Trade-offs:** exige revisão rigorosa para impedir acesso direto a `db` dentro de componentes React ou acoplamento cruzado indevido entre módulos.

```text
.
├── .pda-workspace.yaml                 # Configuração canônica PDA (single-repo)
├── docs/                               # Artefatos PDA (nunca importados pelo runtime)
├── docker-compose.yml                  # PostgreSQL 16 local para dev/testes (Docker v29 verificado)
├── drizzle.config.ts                   # Configuração de migrations SQL
├── drizzle/                            # Migrations SQL versionadas
├── src/
│   ├── app/                            # Camada de entrega Next.js (App Router)
│   │   ├── manifest.ts                 # Web App Manifest (instalabilidade básica DEC-07)
│   │   ├── (public)/                   # Home, /concursos, /concursos/[slug], /concursos/[slug]/[cargo],
│   │   │                               # demo 5 questões sem login, páginas legais (Termos/Privacidade)
│   │   ├── (auth)/                     # Cadastro, verificação de e-mail, login, recuperação de senha
│   │   ├── (candidate)/                # Meus Preparatórios, Minhas Compras/Recibos, Modo Estudo,
│   │   │                               # Simulados, Revisão (RF08), Desempenho, Conta/LGPD
│   │   ├── (admin)/admin/              # Painel administrativo protegido (role = admin)
│   │   └── api/                        # Route Handlers mínimos (Seção 8.1)
│   ├── modules/                        # Domínios de negócio (serviços, repositórios, regras, Zod)
│   │   ├── auth/                       # Better Auth (sem cookieCache), sessão única, notices, perfil, LGPD
│   │   ├── catalog/                    # Bancas, concursos (pré-edital), cargos, pesos, elegibilidade, trava venda
│   │   ├── questions/                  # Acervo compartilhado, textos-base, ciclo editorial, import JSON/CSV,
│   │   │                               # versionamento/anulação, reportes, remoção rápida autoral
│   │   ├── study/                      # Demo 5 questões, Modo Estudo, Simulados, reconcileExpiredAttempts,
│   │   │                               # histórico congelado, desempenho e recomendações por regras
│   │   ├── review/                     # Favoritas, Caderno de Erradas e Listas Pessoais (RF08)
│   │   ├── billing/                    # Orders/payments Pix+Cartão, lock expiração, webhooks idempotentes,
│   │   │                               # estorno automático duplicata, access_grants, cortesia, troca pré-edital
│   │   └── admin/                      # KPIs (comerciais, uso, qualidade), erros locais e auditoria
│   ├── lib/                            # Infraestrutura compartilhada e portas plugáveis
│   │   ├── db/                         # Cliente PostgreSQL, schema Drizzle, helpers transacionais
│   │   ├── payments/                   # Interface PaymentProvider + MockAdapter (dev) + MercadoPagoAdapter
│   │   ├── storage/                    # Interface StorageProvider + LocalDiskAdapter (dev) + S3Adapter (prod)
│   │   ├── email/                      # Interface EmailProvider + ConsoleAdapter (dev) + ResendAdapter (prod)
│   │   ├── security/                   # Sanitização Markdown, anti-Path Traversal, PostgresRateLimiter, HMAC
│   │   └── logger/                     # Logger JSON estruturado + gravador platform_error_events
│   └── components/                     # UI reutilizável (shadcn/ui, cards de questão, cronômetro, badges)
├── scripts/                            # CLI fora do bundle web (seed-admin, seed local, apoio editorial)
└── tests/                              # Unitários (Vitest), integração (PostgreSQL 16) e E2E (Playwright 360px)
```

### Fronteiras arquiteturais obrigatórias
1. **UI (`src/app`, `src/components`) → Domínio (`src/modules/*`):** páginas e componentes nunca executam queries SQL diretamente; invocam apenas serviços/Server Actions dos módulos.
2. **Domínio (`src/modules/*`) → Infraestrutura externa (`src/lib/*`):** regras de negócio dependem apenas das interfaces `PaymentProvider`, `StorageProvider`, `EmailProvider` e `RateLimiter`, nunca de SDK concreto.
3. **Blindagem tipada de gabarito:** `QuestionForSolvingDTO` exclui estruturalmente `is_correct` e explicações; projeções Drizzle em modo resolução/simulado `in_progress` jamais selecionam colunas de gabarito.
4. **Isolamento de `docs/`:** a aplicação não lê arquivos de `docs/` em runtime.

---

## 5. Stack técnica

Todas as escolhas núcleo abaixo foram elevadas para **`Decisão confirmada`** na sessão de alinhamento de 2026-12-29 (`ADR-001`):

| Camada | Escolha confirmada | Requisitos / Fonte | Justificativa e trade-offs | Alternativa descartada (`Alternativa`) |
|---|---|---|---|---|
| **Runtime e Linguagem** | **Node.js 22+ LTS (`v24.19.0` verificado localmente) + TypeScript (`strict: true`)** | `RNF04`, `prd.md` Seções 8 e 17 | Ecossistema único front/back, contratos Zod compartilhados e alta produtividade com IA. *Trade-off:* processar imports grandes em lotes controlados. | Python (FastAPI) + React/TS — custo de duas stacks/contratos. |
| **Framework Full-Stack** | **Next.js 15+ (App Router)** | `DEC-07`, `DEC-08`, `RNF01`, `RNF02` | SSR/Metadata/Open Graph nativos para SEO e WhatsApp/redes, `app/manifest.ts` para instalação móvel, Server Actions + Route Handlers e `output: "standalone"` portável. *Trade-off:* marcar rotas DB-backed como `force-dynamic` para build independente de banco. | SvelteKit ou React Router v7 — menor ecossistema pronto com shadcn/Better Auth. |
| **UI e Estilização** | **Tailwind CSS + shadcn/ui (Radix UI)** | `RNF01`, `DEC-25` (≥ 360px) | Mobile-first leve, acessibilidade por teclado/leitor de tela nativa, zero dependência visual pesada. *Trade-off:* disciplinar alvos de toque ≥ 44px. | MUI / Chakra UI — bundle JS maior em 4G. |
| **Banco de Dados** | **PostgreSQL 16+** | `RN02`–`RN12`, `TP-RVW-010`, `TP-RVW-014` | Transações ACID, índices únicos parciais (`is_correct`, `in_progress`, `pending`), `UNIQUE NULLS NOT DISTINCT`, `rate_limit_buckets` sem custo extra e portabilidade via `DATABASE_URL`. *Trade-off:* requer container Docker local (já instalado) ou gerenciado em prod. | SQLite (Turso/LibSQL) — menor aderência para locks concorrentes e constraints parciais. |
| **ORM e Validação** | **Drizzle ORM + Zod** | `RN08`, `DEC-23`, `RNF02`, `RNF03` | Migrations SQL puras versionadas, projeção explícita de colunas (reforça sigilo de gabarito), runtime leve e schemas Zod compartilhados. *Trade-off:* menos abstração mágica em joins profundos. | Prisma ORM — engine mais pesada em containers/serverless. |
| **Autenticação** | **Better Auth (adapter Drizzle/PostgreSQL)** | `DEC-21`, `DEC-22`, `DEC-24`, `TP-RVW-011` | Sessões no próprio PostgreSQL (zero custo por usuário, zero sincronização de `auth.users`, invalidação imediata de 1 sessão simultânea com `cookieCache` desabilitado, `requireEmailVerification`, `changeEmail` verificado e anonimização LGPD em transação SQL). *Trade-off:* disciplina de configuração de cookies/segurança (Seção 7). | Supabase Auth — acoplamento ao provedor e fricção para sessão única imediata e LGPD. |
| **Formatação de Questões** | **Markdown sanitizado (`react-markdown` + `remark-gfm` + `rehype-sanitize`)** | `DEC-16`, `RNF03` | Negrito, itálico, listas e tabelas simples com allowlist anti-XSS, compatível com importação CSV/JSON. *Trade-off:* edição em Markdown com preview ao vivo no admin. | TipTap HTML — maior superfície XSS e complexidade de importação. |
| **Importação em Lote** | **`csv-parse` (ou `papaparse`) + Zod** | `DEC-23` | Parsing UTF-8 robusto de CSV (aspas/quebras de linha) e JSON no servidor com validação linha a linha antes de gravar em `in_review`. | `.xlsx` — fora do escopo do MVP (`DEC-23`). |
| **Testes** | **Vitest + Playwright** | `RNF01`–`RNF06`, Seção 18 do PRD | Vitest rápido para unitários e integração com PostgreSQL 16; Playwright para E2E mobile `360×800`. | Jest + Cypress — mais lentos com ESM/Next.js App Router. |

- **Nível de confiança:** Alto.
- **Validação pendente:** nenhuma (espelhar em `docs/inputs/ARCHITECTURE_STANDARDS.md` após `INC0`).

---

## 6. Dados e armazenamento

### Classificação: `Decisão confirmada` (Modelo relacional lógico, política de mídia e backups) + `Pendência` (escolha do provedor gerenciado em produção no Bloco Interno 4 — `ADR-004`)

### 6.1. Modelo relacional lógico (PostgreSQL 16+ / Drizzle)
Todas as alterações de schema são aplicadas exclusivamente via migrations SQL versionadas (`drizzle/`).

#### A. Identidade, Sessão Única e LGPD (`auth`)
- `users`: `id` (UUID PK), `name`, `email` (UNIQUE), `email_verified` (boolean NOT NULL default `false`), `role` (`'candidate' | 'admin'`, default `'candidate'`, `input: false` em payloads públicos), `status` (`'active' | 'suspended' | 'deleted'`, `input: false`), `suspended_reason` (nullable), `suspended_at` (nullable), `anonymized_at` (nullable), `created_at`, `updated_at`.
- `sessions`: `id`, `user_id` (FK `users`), `token` (UNIQUE), `token_hash` (indexado), `expires_at`, `ip_address`, `user_agent`, `created_at`.
- `accounts` e `verifications`: credenciais com hash seguro e tokens temporários com expiração para **verificação obrigatória de e-mail**, **confirmação de alteração de e-mail** e recuperação de senha.
- `revoked_session_notices`: `token_hash` (PK), `reason` (`'concurrent_login' | 'account_suspended' | 'account_deleted'`), `expires_at` (TTL 24h) — exibe aviso amigável único ao dispositivo desconectado.

#### B. Catálogo, Pré-Edital, Pesos e Amostra Grátis (`catalog`)
- `exam_boards`: `id`, `name`, `slug` (UNIQUE), `created_at`.
- `contests`: `id`, `organ_name`, `slug` (UNIQUE), `city`, `state`, `board_id` (FK `exam_boards`, nullable em Pré-Edital sem banca definida), `status` (`'pre_edital' | 'inscricoes_abertas' | 'inscricoes_encerradas' | 'adiado' | 'prova_realizada' | 'resultado_publicado' | 'encerrado'`), `is_pre_edital` (boolean NOT NULL default `false`), `pre_edital_reference_note` (nullable), `edital_date` (date nullable), `exam_date` (date nullable), `description`, `cover_image_key` (nullable), `published` (boolean default `false`), `created_at`, `updated_at`.
- `positions`: `id`, `contest_id` (FK `contests`), `name`, `slug`, `education_level` (`'fundamental' | 'medio' | 'tecnico' | 'superior'`), `salary_cents` (nullable), `workload` (nullable), `exam_duration_minutes` (int NOT NULL), `price_cents` (int NOT NULL default `1990`), `min_access_days` (int NOT NULL default `180`), `access_grace_days` (int NOT NULL default `30`), `min_questions_for_sale` (int NOT NULL default `100`), `accept_other_boards` (boolean NOT NULL default `false` — `TP-RVW-013`), `sales_enabled` (boolean NOT NULL default `false`), `active` (boolean NOT NULL default `true`), `created_at`, `updated_at` — `UNIQUE(contest_id, slug)`.
- `subjects`: `id`, `name`, `slug` (UNIQUE).
- `topics`: `id`, `subject_id` (FK `subjects`), `name`, `slug` — `UNIQUE(subject_id, slug)`.
- `position_subjects`: `position_id` (FK), `subject_id` (FK), `exam_question_count` (int NOT NULL), `weight` (numeric(6,2) NOT NULL default `1.00`), `sort_order` — PK `(position_id, subject_id)`.
- `position_topics`: `position_id`, `topic_id` — PK `(position_id, topic_id)`.
- `position_question_overrides`: `position_id`, `question_id`, `action` (`'include' | 'exclude'`) — PK `(position_id, question_id)`.
- `position_sample_questions`: `position_id` (FK), `question_id` (FK), `sort_order` (SMALLINT `1..5`) — PK `(position_id, question_id)` e `UNIQUE(position_id, sort_order)`. Consultas públicas sempre filtram `JOIN questions ... WHERE questions.status = 'published'`, e o painel admin exibe alerta visual sempre que um cargo publicado tiver `< 5` amostras válidas (`TP-RVW-015`).

#### 6.1.1. Fórmula determinística de elegibilidade do banco compartilhado (`Decisão confirmada` — `ADR-003` / `TP-RVW-013`)
Um único serviço compartilhado (`getEligibleQuestionsQuery(positionId)`) alimenta **simultaneamente** o verificador de prontidão de venda (`min_questions_for_sale`), o Modo Estudo e os Simulados. Uma questão `q` é elegível para o cargo `p` (do concurso `c`) se e somente se:
1. `q.status = 'published'` (nunca `in_review`, `rejected`, `annulled` ou `removed`);
2. **Overrides sempre prevalecem:** se existir `(p.id, q.id, 'exclude')`, a questão é excluída; se existir `(p.id, q.id, 'include')`, a questão é incluída independentemente de banca, escolaridade ou assunto;
3. **Escopo (`q.scope`):**
   - `'position'`: elegível somente se `q.position_scope_id = p.id`;
   - `'contest'`: elegível somente se `q.contest_scope_id = c.id` e `q.subject_id` estiver em `position_subjects(p.id)`;
   - `'general'`: exige simultaneamente:
     - **Disciplina:** `q.subject_id` pertence a `position_subjects(p.id)`;
     - **Assunto:** se existir ao menos um registro em `position_topics` para `(p.id, q.subject_id)`, exige `q.topic_id` nessa lista; se **não existir** nenhum registro em `position_topics` para essa disciplina, **todos os assuntos** da disciplina são aceitos;
     - **Banca:** se `c.board_id IS NULL` (Pré-Edital sem banca definida) ou `p.accept_other_boards = true`, aceita qualquer banca; caso contrário, exige `(q.board_id = c.board_id OR q.board_id IS NULL)` (mesma banca oficial + questões autorais/IA);
     - **Escolaridade:** correspondência exata `q.education_level = p.education_level`.
4. **Prontidão de venda (`sales_enabled`):** para **ativar** `sales_enabled = true`, o cargo precisa possuir `>= p.min_questions_for_sale` questões elegíveis **e** ao menos `1` questão elegível em cada disciplina de `position_subjects(p.id)`. Se após ativado o volume cair abaixo do mínimo (anulação/takedown), o painel admin exibe **alerta destacado** para reposição sem pausar automaticamente a vitrine comercial.

#### C. Acervo Compartilhado, Ciclo Editorial, Revisões e Qualidade (`questions`)
- `question_passages`: `id`, `title` (nullable), `content_md`, `image_key` (nullable), `image_alt` (nullable), `source_reference` (nullable), `created_at`, `updated_at`.
- `questions`: `id`, `subject_id` (FK), `topic_id` (FK), `board_id` (FK nullable), `passage_id` (FK nullable), `scope` (`'general' | 'contest' | 'position'`), `contest_scope_id` (FK nullable), `position_scope_id` (FK nullable), `question_type` (`'multiple_choice_4' | 'multiple_choice_5' | 'true_false'`), `education_level`, `difficulty` (`'facil' | 'medio' | 'dificil'`), `statement_md`, `image_key` (nullable), `image_alt` (nullable), `general_explanation_md`, `origin` (`'official' | 'authorial' | 'ai_validated'`), `source_organ` (nullable), `source_position` (nullable), `source_year` (SMALLINT nullable), `source_reference` (nullable), `status` (`'in_review' | 'published' | 'rejected' | 'annulled' | 'removed'`, default `'in_review'`), `version` (int NOT NULL default `1`), `answer_key_updated_at` (timestamp nullable), `annulled_at` (timestamp nullable), `removed_at` (timestamp nullable), `removed_reason` (nullable), `reviewed_by` (FK `users` nullable), `reviewed_at` (timestamp nullable), `created_at`, `updated_at`.
- `alternatives`: `id`, `question_id` (FK `questions` ON DELETE CASCADE), `label` (`'A'..'E'` ou `'C'/'E'`), `content_md`, `is_correct` (boolean NOT NULL default `false`), `explanation_md` (nullable), `sort_order` — **índice único parcial `UNIQUE (question_id) WHERE is_correct = true`**.
- `question_revisions`: `id`, `question_id` (FK), `version` (int), `change_type` (`'cosmetic' | 'content_update' | 'answer_key_fix' | 'annulment' | 'takedown'`), `snapshot_json` (JSONB), `reason`, `changed_by` (FK `users`), `created_at`.
- `question_reports` (`DEC-05`): `id`, `question_id` (FK), `user_id` (FK), `position_id` (FK nullable), `reason_category` (`'gabarito_incorreto' | 'enunciado_confuso' | 'desatualizada' | 'direito_autoral' | 'outro'`), `comment`, `status` (`'open' | 'resolved' | 'dismissed'`), `resolution_note` (nullable), `resolved_by` (FK nullable), `resolved_at` (nullable), `created_at`.
- `position_ratings` (`DEC-05`): `id`, `user_id` (FK), `position_id` (FK), `rating` (SMALLINT `CHECK (rating BETWEEN 1 AND 5)`), `comment` (nullable), `created_at`, `updated_at` — `UNIQUE(user_id, position_id)`.

#### D. Estudo Livre, Simulados Cronometrados e Revisão Completa — RF08 (`study` e `review`)
- `mock_exams`: `id`, `position_id` (FK), `title`, `description`, `exam_kind` (`'admin_bundle' | 'previous_exam'`), `duration_minutes`, `uses_position_weights` (boolean default `false`), `published` (boolean default `false`), `created_at`, `updated_at`.
- `mock_exam_questions`: `mock_exam_id` (FK), `question_id` (FK), `sort_order`, `weight` (numeric(6,2) default `1.00`) — PK `(mock_exam_id, question_id)`.
- `attempts`: `id`, `user_id` (FK), `position_id` (FK), `mock_exam_id` (FK nullable), `attempt_type` (`'complete_mock' | 'custom_mock' | 'admin_mock'`), `filters_json` (JSONB nullable), `status` (`'in_progress' | 'completed' | 'abandoned'`), `started_at`, `expires_at` (NOT NULL), `finished_at` (nullable), `auto_finished` (boolean default `false`), `total_questions` (int), `correct_count` (int nullable), `wrong_count` (int nullable), `blank_count` (int nullable), `raw_score` (numeric(8,2) nullable), `max_weighted_score` (numeric(8,2) nullable), `weighted_score` (numeric(8,2) nullable), `accuracy_percent` (numeric(5,2) nullable) — **índice único parcial `UNIQUE (user_id, position_id) WHERE status = 'in_progress'`**.
- `attempt_questions`: `attempt_id` (FK), `question_id` (FK), `sort_order` (int), `weight` (numeric(6,2) default `1.00`), `question_version_snapshot` (int), `correct_alternative_id_snapshot` (UUID nullable), `selected_alternative_id` (UUID nullable), `marked_for_review` (boolean default `false`), `is_correct_frozen` (boolean nullable), `updated_at` — PK `(attempt_id, question_id)`.
- `user_answers`: `id`, `user_id` (FK), `position_id` (FK), `question_id` (FK), `attempt_id` (FK nullable), `source_mode` (`'study' | 'mock_exam' | 'review_retry'`), `selected_alternative_id` (FK nullable), `question_version_snapshot` (int), `correct_alternative_id_snapshot` (UUID), `is_correct` (boolean), `answered_at`.
- `user_favorites` (`RF08`): `user_id` (FK), `question_id` (FK), `created_at` — PK `(user_id, question_id)`.
- `review_lists` (`RF08`): `id`, `user_id` (FK), `position_id` (FK), `name`, `created_at`, `updated_at` — `UNIQUE(user_id, position_id, name)`.
- `review_list_items` (`RF08`): `review_list_id` (FK ON DELETE CASCADE), `question_id` (FK), `added_at` — PK `(review_list_id, question_id)`.

*Histórico congelado (`DEC-19`, `RN09`):* após `status = 'completed'`, pontuações em `attempts` e `is_correct_frozen` em `attempt_questions` nunca são sobrescritas. Na revisão de tentativa antiga, a consulta sinaliza **"Questão anulada"** (`questions.status = 'annulled'`), oculta conteúdo removido (`questions.status = 'removed'`) ou sinaliza **"Gabarito atualizado"** (`correct_alternative_id_snapshot != current_correct_alternative_id` ou `answer_key_updated_at > finished_at`).

#### E. Comercial, Pagamentos, Acessos, Rate Limiting, Erros e Auditoria (`billing`, `security`, `admin`)
- `orders` *(atualizado para `TP-RVW-009`)*: `id`, `user_id` (FK), `position_id` (FK), `amount_cents` (int NOT NULL), `last_payment_method` (`'pix' | 'credit_card'`, nullable — apenas informativo; método ativo vive por tentativa em `payments`), `status` (`'pending' | 'paid' | 'expired' | 'cancelled' | 'refunded' | 'chargeback'`), `expires_at` (timestamp NOT NULL), `receipt_code` (UNIQUE), `utm_source`, `utm_medium`, `utm_campaign`, `created_at`, `updated_at` — **índice único parcial `UNIQUE (user_id, position_id) WHERE status = 'pending'`**.
- `payments` *(atualizado para `TP-RVW-009`)*: `id`, `order_id` (FK `orders`), `provider` (`'mercadopago' | 'mock'`), `provider_payment_id` (UNIQUE nullable), `provider_checkout_url` (nullable), `payment_method` (`'pix' | 'credit_card'`), `status` (`'pending' | 'approved' | 'rejected' | 'expired' | 'cancelled' | 'refunded' | 'chargeback' | 'refunded_duplicate' | 'duplicate_refund_pending'`), `pix_qr_code` (nullable), `pix_copy_paste` (nullable), `pix_expires_at` (nullable), `paid_at` (nullable), `refunded_at` (nullable), `chargeback_at` (nullable), `raw_status_detail` (nullable), `created_at`, `updated_at`. *(Uma `order` `pending` pode conter múltiplas tentativas em `payments`, permitindo troca Pix ↔ Cartão ou retentativa após recusa no cartão sem travamento.)*
- `webhook_events` *(atualizado para `TP-RVW-014`)*: `id`, `provider`, `external_event_id`, `event_type`, `payload_json` (JSONB **estritamente filtrado por allowlist técnica — zero PII do pagador**), `processed_at`, `processing_status` (`'processed' | 'ignored' | 'failed'`) — `UNIQUE(provider, external_event_id)`.
- `access_grants`: `id`, `user_id` (FK), `position_id` (FK), `order_id` (FK `orders` nullable), `grant_type` (`'paid' | 'courtesy' | 'pre_edital_exchange'`), `status` (`'active' | 'expired' | 'revoked'`), `granted_by` (FK `users` nullable), `grant_reason` (nullable), `granted_at`, `expires_at` (NOT NULL), `sync_with_contest_exam_date` (boolean NOT NULL default `true`), `revoked_at` (nullable), `revoked_reason` (nullable), `created_at`, `updated_at`.
- `audit_logs` *(atualizado para `TP-RVW-014`)*: `id`, `actor_id` (FK `users` nullable), `action`, `entity_type`, `entity_id`, `reason` (nullable), `diff_json` (JSONB contendo **apenas IDs e estados técnicos — sem PII bruta**), `created_at`.
- `rate_limit_buckets` *(adicionada para `TP-RVW-010`)*: `key` (text PK — ex.: `login:<ip_hash>`), `count` (int NOT NULL), `window_reset_at` (timestamp NOT NULL) — estado compartilhado de rate limiting no PostgreSQL.
- `platform_error_events` *(adicionada para `TP-RVW-015`)*: `id` (UUID PK), `request_id`, `module`, `event`, `error_code` (nullable), `message_sanitized`, `severity` (`'warn' | 'error' | 'critical'`), `resolved` (boolean default `false`), `created_at` (retenção de 30 dias com limpeza periódica/lazy).
- `public_page_views_daily` *(atualizado para `TP-RVW-014`)*: `date`, `contest_id` (nullable), `position_id` (nullable), `unique_visits_estimate` (int NOT NULL default `0`) — **`UNIQUE NULLS NOT DISTINCT (date, contest_id, position_id)`** (PostgreSQL 15+).

### 6.2. Armazenamento de mídia e backups (`Decisão confirmada` — `ADR-002`)
- **Desenvolvimento local:** `LocalDiskStorageProvider` salvando imagens fora de `public/`, servido por `GET /api/media/[...key]` com validação estrita anti-Path Traversal (`TP-RVW-001`).
- **Produção:** `S3CompatibleStorageProvider` (Cloudflare R2 recomendado por egresso zero; alternativa S3/Supabase Storage). O banco armazena apenas chaves relativas (`public/contests/<uuid>.webp` ou `questions/<uuid>.webp`).
- **Política de visibilidade confirmada (2026-12-29):** separação de prefixos `public/` (capas/amostras) e `questions/` com **chaves UUIDv4 não enumeráveis entregues via CDN com cache imutável**, priorizando velocidade em conexões móveis 4G (risco residual aceito de compartilhamento manual da URL de uma figura avulsa sem texto/alternativas).
- **Backups confirmados (`RNF05`, `DEC-25`, `LAC-OP-02`):** cópia de segurança automática **diária** do PostgreSQL (retenção mínima 14–30 dias), **`RPO <= 24h`**, **`RTO <= 4h`**, com ensaio real de restauração homologado antes da liberação externa única.

---

## 7. Identidade, autenticação e autorização

### Classificação: `Decisão confirmada` (`ADR-001` e garantias `TP-RVW-011` confirmadas em 2026-12-29)

- **Requisitos atendidos:** `RF01`, `RF10`, `RN03`, `RN11`, `RN12`, `RNF03`, `DEC-21`, `DEC-22`, `DEC-24`.
- **Estratégia adotada:** **Better Auth** com **sessões persistidas no PostgreSQL**, cookies `HttpOnly`, `SameSite=Lax` e `Secure` em HTTPS, hash de senha resistente (Scrypt/Argon2) e **verificação obrigatória de e-mail** (`requireEmailVerification: true`).
- **Garantias obrigatórias de configuração do Better Auth (`TP-RVW-011`):**
  1. **`session.cookieCache` explicitamente desabilitado:** toda requisição autenticada valida a sessão ativa contra o PostgreSQL, garantindo efeito imediato para revogação de sessão simultânea (`DEC-21`), suspensão administrativa (`RN11`) e exclusão LGPD (`DEC-24`).
  2. **Proteção de campos privilegiados e bootstrap de `admin`:** `users.role` e `users.status` configurados como `input: false` (server-only — jamais aceitos em signup ou atualização de perfil); criação/promoção do primeiro `admin` (já com `email_verified = true`) executada exclusivamente via script CLI server-side protegido (`scripts/seed-admin.ts`).
  3. **Edição de perfil e troca de e-mail (`RF01`):** candidato edita `name` e senha diretamente; alteração de `email` utiliza obrigatoriamente o fluxo de **confirmação do novo endereço** (envio de link ao novo e-mail via `EmailProvider`, mantendo o endereço anterior ativo até confirmação).
  4. **Validação segura do cookie assinado para `revoked_session_notices`:** o guard de sessão extrai e verifica a assinatura HMAC do cookie do Better Auth — suportando tanto o nome de desenvolvimento (`better-auth.session_token`) quanto o prefixo HTTPS de produção (`__Secure-better-auth.session_token`) — antes de derivar `token_hash` para consultar e consumir o aviso único em `revoked_session_notices`.
- **Limite estrito de 1 sessão ativa simultânea (`DEC-21`, `RN11`):** no hook pós-login em transação SQL, todas as sessões anteriores do `user_id` em `sessions` são removidas e seus `token_hash` são gravados em `revoked_session_notices` (`reason = 'concurrent_login'`, TTL 24h). No próximo acesso, o dispositivo antigo é redirecionado para `/login?notice=concurrent_login` com mensagem clara.
- **Autorização obrigatória no servidor (dupla camada):**
  1. **RBAC (exatamente 2 perfis no MVP — `DEC-22`):** `requireAdmin()` exige sessão válida em banco, `email_verified = true`, `status === 'active'` e `role === 'admin'` em `/admin/*`, Route Handlers e Server Actions administrativas.
  2. **ABAC por cargo (`requireActivePositionAccess(userId, positionId)`):** exige sessão válida em banco, `email_verified = true`, `users.status === 'active'` e `access_grants` ativo (`status = 'active'` e `expires_at > NOW()`).
- **Suspensão administrativa imediata:** revoga todas as `sessions` na mesma transação gravando `revoked_session_notices` (`account_suspended`) e `audit_logs` com motivo obrigatório.
- **Proteção de segredos:** `BETTER_AUTH_SECRET`, `DATABASE_URL` e credenciais externas residem apenas em variáveis de ambiente server-side (`.env` fora do Git, nunca `NEXT_PUBLIC_`).
- **Cenários mínimos de teste de acesso:**
  1. Visitante anônimo acessa catálogo e apenas as 5 questões `published` em `position_sample_questions`; demais questões/ações pagas retornam `401/403`.
  2. Conta com `email_verified = false` não obtém acesso autenticado nem inicia checkout; tentativa de enviar `role: 'admin'` no cadastro é ignorada/rejeitada.
  3. Candidato sem `access_grant` ativo (ou expirado/revogado) é bloqueado em Modo Estudo, Simulados, Revisão e Desempenho.
  4. Candidato tentando invocar `/admin/*` ou Server Actions administrativas recebe `403`.
  5. Segundo login invalida imediatamente o primeiro dispositivo (sem atraso de cache) e exibe o aviso de sessão simultânea tanto em dev quanto com prefixo `__Secure-`.
  6. Usuário suspenso ou anonimizado pela LGPD perde sessão na requisição seguinte e fica impedido de novo login; troca de e-mail só efetiva após clicar no link enviado ao novo endereço.

---

## 8. Contratos e APIs

### Classificação: `Decisão confirmada`

Fluxos internos da aplicação utilizam **Server Components + Server Actions validadas com Zod**; **Route Handlers HTTP (`/api/*`)** atendem apenas autenticação, webhooks externos, polling de pedido, healthcheck e mídia local.

### 8.1. Endpoints HTTP (`/api/*`)
- `ALL /api/auth/[...all]` — manipulador Better Auth (cadastro, verificação de e-mail, troca de e-mail verificada, login, logout, recuperação de senha).
- `POST /api/webhooks/payments/mercadopago` (rota parametrizada `/api/webhooks/payments/[provider]` via `PaymentProvider`) — recebimento de notificações de pagamento, estorno e chargeback (validação HMAC + idempotência `webhook_events` + consulta ativa na API do Mercado Pago).
- `GET /api/orders/[orderId]/status` — polling autenticado (escopo do dono do pedido) para acompanhar confirmação de Pix ou retorno de checkout Cartão.
- `GET /api/health` — verificação de saúde da aplicação e PostgreSQL (`200 OK` / `503`), sem expor detalhes internos sensíveis.
- `GET /api/media/[...key]` — entrega controlada de mídia em desenvolvimento local (hardening anti-Path Traversal obrigatório).

### 8.2. Portas internas plugáveis (`src/lib/*`)
- **`PaymentProvider`** (`src/lib/payments/types.ts` — implementação oficial: **`MercadoPagoAdapter`**, dev: `MockPaymentAdapter`):
  - `createCheckout(input: { orderId, paymentAttemptId, amountCents, method: 'pix' | 'credit_card', description, payer: { name, email, document? }, returnUrls, expiresAt }): Promise<CheckoutCreationResult>`
  - `cancelPendingPayment(providerPaymentId): Promise<void>` *(melhor esforço ao trocar Pix → Cartão)*
  - `verifyWebhookSignature(headers, rawBody): boolean`
  - `parseWebhookEvent(rawBody): NormalizedWebhookEvent`
  - `fetchPaymentStatus(providerPaymentId): Promise<ExternalPaymentSnapshot>`
  - `refundPayment(providerPaymentId, reason?): Promise<RefundResult>`
- **`StorageProvider`** (`src/lib/storage/types.ts`): `uploadImage`, `deleteObject`, `getPublicUrl`.
- **`EmailProvider`** (`src/lib/email/types.ts`): `sendEmailVerification`, `sendEmailChangeVerification`, `sendPasswordReset`, `sendPurchaseReceipt`.
- **`RateLimiter`** (`src/lib/security/rate-limit.ts` — implementação padrão: **`PostgresRateLimiter`**): `consume(key, limit, windowSeconds): Promise<{ allowed, remaining, resetAt }>`.

### 8.3. Contratos e máquinas de estado críticas de domínio
1. **Máquina de estados de `orders` / `payments` e webhook tardio (`TP-RVW-009` — `Decisão confirmada`):**
   - **Criação / troca de método no checkout:** executa lock transacional por `(user_id, position_id)` (`pg_advisory_xact_lock`); verifica se existe qualquer `access_grant` ativo (`paid`, `courtesy` ou `pre_edital_exchange` com `expires_at > NOW()`) bloqueando recompra ativa (`RN02`); transita pedidos `pending` com `expires_at <= NOW()` para `expired` antes de criar/reaproveitar a `order` `pending`.
   - **Troca Pix ↔ Cartão e retentativa após recusa:** ocorre sob a **mesma `order` `pending`**, gerando novo registro em `payments` (e solicitando `cancelPendingPayment` na tentativa Pix anterior quando suportado pelo Mercado Pago).
   - **Webhook `payment.approved` (incluindo webhook tardio em pedido `expired`/`cancelled`):** após validar HMAC, registrar evento idempotente em `webhook_events` e confirmar via `fetchPaymentStatus` (`status`, `amount_cents`, `order_id`):
     - se **não existir** `access_grant` ativo pago para `(user_id, position_id)`: conclui `order.status = 'paid'`, marca `payment.status = 'approved'` e cria o `access_grant` atomicamente;
     - se **já existir** `access_grant` ativo pago para o mesmo cargo (**pagamento duplicado tardio**): não cria segundo acesso; grava auditoria e dispara **estorno automático via `PaymentProvider.refundPayment`**. Se o estorno concluir, marca `payment.status = 'refunded_duplicate'`; se falhar, marca `payment.status = 'duplicate_refund_pending'`, grava em `platform_error_events` (`critical`) e exibe **alerta prioritário no painel admin** para estorno manual.
2. **Reconciliação idempotente de simulados expirados (`reconcileExpiredAttempts(userId, positionId?)` — `TP-RVW-012`):**
   - Invocada obrigatoriamente dentro de transação antes de: (a) iniciar um novo simulado (liberando o índice único parcial `in_progress` caso o anterior já tenha vencido `expires_at <= NOW()`); (b) carregar tela de simulado ativo, histórico de simulados ou painel de desempenho do candidato; e (c) consolidar KPIs administrativos de simulados.
   - Para cada tentativa vencida (`status = 'in_progress' AND expires_at <= NOW()`), congela `correct_alternative_id_snapshot` e `is_correct_frozen` em `attempt_questions`, computa pontuação (ponderada no Completo; simples no Personalizado), marca `status = 'completed'`, `auto_finished = true`, `finished_at = expires_at` e consolida em `user_answers` as questões respondidas.
3. **`QuestionBatchImportSchema` (JSON e CSV — `DEC-23`):** normaliza ambos os formatos para o mesmo contrato Zod (4/5 alternativas ou Certo/Errado, 1 correta, origem `official` com créditos, explicação própria obrigatória, `status` forçado para `in_review`) com preview detalhado de erros por linha antes de persistir.
4. **`QuestionForSolvingDTO` vs. `QuestionFeedbackDTO` (`RN09`):** `QuestionForSolvingDTO` nunca expõe `is_correct` nem explicações durante resolução ou simulado `in_progress`.
5. **`CustomMockExamConfigSchema` (`DEC-02`):** valida filtros pertencentes ao cargo, quantidade (`1..120`), dificuldade, `includeAnswered` e duração usando exclusivamente o pool de `getEligibleQuestionsQuery(positionId)`.

---

## 9. Segurança, privacidade e dados sensíveis

### Classificação: `Decisão confirmada`

- **Sigilo de gabarito (`RN09`, `DEC-18`):** projeção explícita Drizzle excluindo gabarito/explicações durante simulados; correção, cronômetro e `reconcileExpiredAttempts` exclusivamente server-side.
- **Segurança financeira e PCI-DSS SAQ-A (`RN04`, `DEC-09`, `DEC-12`, `TP-RVW-009`):**
  - Captura de cartão exclusivamente via Mercado Pago Checkout Pro / Bricks (SAQ-A — sem PAN/CVV no servidor).
  - Webhooks com verificação HMAC + idempotência em `webhook_events` + consulta ativa (`fetchPaymentStatus`) + estorno automático de duplicata tardia + revogação automática de `access_grant` em `refunded`/`chargeback`.
  - Coleta mínima no checkout: caso o Mercado Pago exija CPF na cobrança, repassá-lo diretamente à API sem armazená-lo em `users`.
- **Rate limiting independente de topologia (`TP-RVW-010` — `Decisão confirmada`):** `PostgresRateLimiter` sobre `rate_limit_buckets` aplicado a login, cadastro, reenvio de verificação/troca de e-mail, recuperação de senha, criação/troca de checkout e leitura de questões/demo — efetivo em Vercel serverless, Railway e VPS a custo extra zero.
- **Mídia e prevenção a XSS/Injeção (`TP-RVW-001`, `RNF03`):**
  - Queries 100% parametrizadas (Drizzle) e validação Zod em todas as fronteiras.
  - Markdown sanitizado com `rehype-sanitize` (allowlist estrita).
  - Uploads validados por *magic bytes* (`jpeg`, `png`, `webp`), limite `2 MB`, chaves UUIDv4 geradas no servidor.
  - `GET /api/media/[...key]` (dev local): regex estrita da chave, `path.resolve` contido no diretório base (sem `..`, `\` ou symlinks), `X-Content-Type-Options: nosniff` e `Content-Security-Policy: default-src 'none'`.
- **Privacidade, LGPD e anti-vazamento em JSONB (`RNF06`, `DEC-24`, `TP-RVW-014`):**
  - Coleta mínima (`name`, `email`, hash de senha) e páginas permanentes de Privacidade, Termos de Uso, aviso de independência das bancas e canais de suporte/contestação.
  - **Allowlist anti-PII obrigatória (`TP-RVW-014`):** `webhook_events.payload_json` persiste somente campos técnicos (IDs externos, tipo, status, método, `amount_cents`, timestamps — **jamais** `payer.email`, nome, telefone ou CPF); `audit_logs.diff_json` armazena somente IDs e transições técnicas sem PII bruta.
  - **Exclusão de conta com anonimização automática:** exige confirmação explícita + senha atual; em transação atômica revoga `sessions` (gravando notice `account_deleted`), revoga `access_grants` ativos (`user_lgpd_deletion`), anonimiza `users` (`name = 'Usuário anonimizado'`, `email = 'anon-' + uuid + '@deleted.invalid'`, `status = 'deleted'`, `anonymized_at = NOW()`), remove `accounts`/`verifications`, limpa comentários livres identificáveis em `position_ratings`/`question_reports` e preserva de forma anonimizada `orders`, `payments` e `audit_logs`.
- **Remoção rápida autoral 24h–48h (`DEC-20`, `RN08`):** ação administrativa de *takedown* define `questions.status = 'removed'`, exclui mídia associada (melhor esforço), registra `audit_logs` e oculta imediatamente o item de todas as vitrines, demos, estudos e novos simulados.

---

## 10. Logs, observabilidade e auditoria

### Classificação: `Decisão confirmada` (`TP-RVW-015` fechado em 2026-12-29)

- **Requisitos atendidos:** `RNF03`, `RNF05`, `RN11`, PRD Seção 12.2.
- **Logs estruturados:** logger JSON (`src/lib/logger`) com `timestamp`, `level`, `requestId`, `module`, `event` e mascaramento estrito (nunca logar senhas, tokens de sessão, CPF, e-mail em mensagens públicas ou segredos de webhook).
- **Indicador de erros da plataforma no painel admin (`platform_error_events`):** falhas críticas server-side (erros 5xx inesperados, falhas de webhook/estorno automático, falhas de envio de e-mail) são gravadas de forma sanitizada em `platform_error_events` (retenção automática de 30 dias) e exibidas diretamente na aba de Qualidade do painel administrativo — dispensando conta externa obrigatória no MVP (Sentry opcional na Fase 2).
- **Trilha de auditoria (`audit_logs`):** obrigatória para cortesia/teste, suspensões/reativações, trocas pré-edital, reconciliação manual, estornos/chargebacks/duplicatas, adiamento de provas, ações editoriais/gabarito/anulação/*takedown* e anonimização LGPD — sempre sem PII bruta (`TP-RVW-014`).
- **Monitoramento externo de disponibilidade (`RNF05`, `DEC-25`):** monitor gratuito de `/api/health` (ex.: UptimeRobot / Better Stack) alertando indisponibilidade em produção.

---

## 11. Integrações externas

| Integração | Obrigatória no MVP? | Classificação | Provedor confirmado / Alternativa | Limites de falha, retry e fallback |
|---|---|---|---|---|
| **Gateway de Pagamentos (Pix + Cartão)** | Sim (`DEC-09`) | `Decisão confirmada` (`ADR-005`) + dependência comercial `D03`/`D04` | **Confirmado:** **Mercado Pago** (Checkout Pro / Payment Bricks — Pix + Cartão, SAQ-A). **Alternativa preservada via porta:** Asaas. | Encapsulado em `PaymentProvider`. Timeout HTTP 8–10s; reaproveitamento de `order` `pending` com múltiplas tentativas em `payments`; webhook idempotente (`200` em duplicata, `5xx` em erro transitório); estorno automático para pagamento duplicado tardio; **fallback admin:** botão *"Reconsultar no Mercado Pago"* + alerta `duplicate_refund_pending`. |
| **E-mail Transacional** | Sim (`DEC-21`, `DEC-24`) | `Decisão recomendada` | **Recomendado:** **Resend** (com domínio próprio SPF/DKIM/DMARC). **Alternativa:** Amazon SES / SMTP autenticado. (Dev: `ConsoleEmailAdapter`). | Encapsulado em `EmailProvider`. Reenvio protegido por `PostgresRateLimiter`. Falha no recibo pós-compra nunca reverte `access_grant` (grava `platform_error_events` e recibo permanece em "Minhas Compras"). |
| **Armazenamento de Objetos (Imagens)** | Sim (`DEC-16`) | `Decisão recomendada` (`ADR-002` / `ADR-004`) | **Recomendado:** **Cloudflare R2** (S3-compatível, egresso zero). **Alternativa:** AWS S3 / Supabase Storage. (Dev: `LocalDiskStorageProvider`). | Encapsulado em `StorageProvider`. Falha no upload retorna erro claro sem chave órfã no banco; exclusão em *takedown* com tolerância a erro logado. |
| **Suporte (WhatsApp e E-mail)** | Sim (`DEC-24`) | `Decisão confirmada` | Links diretos `https://wa.me/...` e `mailto:...` via variáveis de ambiente (`D06`). | Zero dependência de API externa em runtime. |
| **NFS-e automática / IA ao vivo** | Não (`DEC-04`, `DEC-24`) | `Não aplicável` | Explicitamente fora do MVP. | Sem impacto em runtime. |

---

## 12. Ambientes, deploy e infraestrutura

### Classificação: `Decisão confirmada` (Ambiente local + portabilidade) + `Pendência` (Topologia definitiva de produção reservada para o Bloco Interno 4 — `ADR-004`)

- **Requisitos atendidos:** `RNF01`, `RNF02`, `RNF04`, `RNF05`, `DEC-25`, `LAC-OP-02`.
- **Ambientes previstos:**
  1. **Desenvolvimento Local (`Decisão confirmada`):** `Node.js v24.19.0` (`npm run dev`), PostgreSQL 16 via `docker-compose.yml` (`Docker v29.9.3` verificado), `MockPaymentAdapter`, `LocalDiskStorageProvider`, `ConsoleEmailAdapter` e `PostgresRateLimiter`.
  2. **Homologação / Preview (Bloco Interno 4):** ambiente isolado com banco próprio e **sandbox oficial do Mercado Pago** (Pix e Cartão de teste) para validar webhooks, estornos, duplicatas tardias, chargebacks, e-mails e ensaio de backup/restore.
  3. **Produção (obrigatória antes da liberação externa única — `DEC-26`):** HTTPS obrigatório, domínio próprio com SPF/DKIM/DMARC, PostgreSQL 16 com **backup automático diário**, storage S3-compatível e monitor `/api/health`.
- **Alternativas de produção mantidas 100% compatíveis até o Bloco Interno 4 (`ADR-004`):**
  - *Opção A — Railway (plano comercial enxuto) + Neon PostgreSQL (SP) + Cloudflare R2 + Resend:* menor custo comercial sem gerenciamento de SO e com backups automáticos do Neon.
  - *Opção B — Vercel Pro + Neon PostgreSQL (SP) + Cloudflare R2 + Resend:* máxima conveniência Next.js (100% compatível com `PostgresRateLimiter`, sem limitação de memória serverless).
  - *Opção C — VPS (Docker/Coolify) + PostgreSQL gerenciado (Neon/Supabase) ou Postgres local com backup diário off-site para R2:* custo fixo baixo caso já exista VPS, exigindo manutenção básica de servidor.
- **Portabilidade garantida:** `next.config` mantém compatibilidade com `output: "standalone"` e zero dependência de APIs proprietárias de hospedagem.

---

## 13. CI/CD e automação

### Classificação: `Decisão recomendada`

- **Pipeline CI (GitHub Actions — em todo push e PR):**
  1. `lint` + `typecheck` (`tsc --noEmit`).
  2. Testes unitários (`vitest`).
  3. Testes de integração contra service container **`postgres:16`** (aplicando migrations Drizzle reais + suíte de segurança, auth, simulados, billing e LGPD).
  4. `next build` seguro sem banco conectado (rotas com leitura de banco marcadas com `export const dynamic = "force-dynamic"`).
  5. Testes E2E críticos (`Playwright` em viewport `360×800`) em PRs para `main` / workflow de homologação.
- **CD (Deploy contínuo):** `Pendência` vinculada à definição final da `ADR-004` no Bloco Interno 4 (aplicando `drizzle-kit migrate` antes de ativar nova versão).

---

## 14. Estratégia de testes

### Classificação: `Decisão recomendada` (a detalhar em `docs/testing/QUALITY_PLAN.md` no `pda:quality`)

1. **Testes Unitários (Vitest):**
   - Fórmula determinística de elegibilidade `getEligibleQuestionsQuery` (`board_id` nulo em Pré-Edital, mesma banca + `board_id = null`, `accept_other_boards`, escolaridade exata, `position_topics` vazio, escopos e overrides `include`/`exclude` — `TP-RVW-013`).
   - Cálculo de pontuação: Simulado Completo (ponderado por `position_subjects.weight`, branco = 0) vs. Simulado Personalizado (simples).
   - Cálculo de validade (`GREATEST(validade_atual, compra + 180d, prova + 30d)` inclusive com `exam_date = NULL`) e trava mínima para venda pública vs. cortesia manual + alerta de queda pós-takedown (`PRD-RVW-012`, `TP-RVW-013`).
   - Schema Zod do importador **JSON e CSV** (`in_review` forçado, 4/5 alternativas, Certo/Errado, créditos `official`, explicação obrigatória).
   - Sanitização Markdown (`rehype-sanitize`), validação anti-Path Traversal de mídia (`TP-RVW-001`) e filtro *allowlist* anti-PII de webhooks (`TP-RVW-014`).
2. **Testes de Integração (Vitest + PostgreSQL 16 real):**
   - **Auth/Better Auth (`TP-RVW-011`):** `email_verified = true` obrigatório, `session.cookieCache` desabilitado, 1 sessão simultânea com `revoked_session_notices` validando assinatura e prefixos dev/`__Secure-`, rejeição de `role`/`status` em signup, troca de e-mail exigindo confirmação, suspensão imediata e **exclusão LGPD** verificando ausência de PII também em `webhook_events`/`audit_logs` (`TP-RVW-014`).
   - **Catálogo/Acesso:** `requireAdmin`, `requireActivePositionAccess`, demonstração restrita às 5 questões `published` em `position_sample_questions` + alerta `< 5` pós-takedown (`TP-RVW-015`), e `UNIQUE NULLS NOT DISTINCT` em `public_page_views_daily` (`TP-RVW-014`).
   - **Estudo/Simulados/Revisão (`TP-RVW-012`):** sigilo de gabarito em `in_progress`, constraint única parcial de 1 simulado ativo, `reconcileExpiredAttempts` liberando novo simulado e consolidando `user_answers`/KPIs, histórico congelado com selos (`DEC-19`), favoritas, Caderno de Erradas e listas pessoais (`RF08`).
   - **Billing Mercado Pago (`TP-RVW-009`) e Rate Limiting (`TP-RVW-010`):** bloqueio de recompra ativa, lock transacional na expiração de `pending`, troca Pix ↔ Cartão sob a mesma `order`, webhook HMAC idempotente com consulta ativa, **estorno automático de pagamento duplicado tardio** (e fallback `duplicate_refund_pending` + `platform_error_events`), revogação automática em estorno/chargeback, troca de cargo em Pré-Edital, isolamento de cortesia no faturamento e `PostgresRateLimiter`.
3. **Testes E2E Mobile (Playwright `360×800` e desktop):**
   - Catálogo público, SEO/OG, 5 questões grátis sem login e ausência de overflow horizontal em 360px.
   - Jornada completa do candidato: cadastro verificado → checkout Pix/Cartão simulado → Modo Estudo → Simulado Completo (interromper/retomar/auto-finalizar) → Revisão RF08 → Desempenho/recomendações → reporte/avaliação 1–5 → troca de e-mail verificada → exclusão LGPD.
   - Jornada Admin: importação CSV/JSON → aprovação em lote → verificação da trava de 100 questões → cortesia manual → adiamento de prova → *takedown* autoral (verificando alertas de `< 5` amostras e `< 100` questões) → painel de KPIs e `platform_error_events`.
4. **Verificação Não Funcional (Bloco Interno 4):** auditoria Lighthouse Mobile 4G (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`) e ensaio real de **backup e restauração** (`RTO <= 4h`).

---

## 15. Performance e escalabilidade

### Classificação: `Decisão confirmada` (Orçamentos 4G, disponibilidade e recuperação — `LAC-OP-02`, confirmados em 2026-12-29)

- **Orçamentos verificáveis pactuados (`RNF02`, `RNF05`, `LAC-OP-02`):**
  - Páginas públicas (Lighthouse Mobile 4G): **`LCP <= 2,5s`**, **`INP <= 200ms`**, **`CLS <= 0,1`**, **`TTFB <= 800ms`**.
  - Operações autenticadas principais (próxima questão, salvar resposta, paginar): **`p95 <= 500ms`** no servidor.
  - Paginação obrigatória (`20` a `50` itens/página) em acervos, histórico, pedidos e tabelas admin.
  - Disponibilidade operacional alvo em produção: **`>= 99,5%` mensal**; recuperação: **`RPO <= 24h`** e **`RTO <= 4h`**.
- **Otimizações e índices PostgreSQL obrigatórios nas migrations:**
  - SSR enxuto nas páginas públicas com revalidação sob demanda após edição no admin; imagens em WebP via CDN (UUIDv4) com `loading="lazy"` abaixo da dobra.
  - Índices principais:
    - `questions (status, subject_id, topic_id, education_level)` e `questions (scope, contest_scope_id, position_scope_id)`
    - `alternatives (question_id)` + parcial único `(question_id) WHERE is_correct = true`
    - `access_grants (user_id, position_id, status, expires_at)`
    - `attempts (user_id, position_id, status)` + parcial único `(user_id, position_id) WHERE status = 'in_progress'`
    - `user_answers (user_id, position_id, question_id, answered_at DESC)`
    - `orders (user_id, position_id, status)` + parcial único `(user_id, position_id) WHERE status = 'pending'`
    - `payments (order_id, created_at DESC)` e `webhook_events (provider, external_event_id)` único
    - `rate_limit_buckets (window_reset_at)`, `platform_error_events (created_at DESC)` e `public_page_views_daily` com `UNIQUE NULLS NOT DISTINCT (date, contest_id, position_id)`
- **Escalabilidade esperada (`RNF04`):** atende com folga Fases 1 e 2 sem Redis, filas ou microserviços; na Fase 3, `RateLimiter` e caches de catálogo podem migrar para Redis mantendo intacto o código de domínio.

---

## 16. Migração e rollback

### Classificação: `Decisão confirmada`

- **Migração de dados legados:** `Não aplicável` (projeto greenfield sem base legada).
- **Migração de schema:** exclusivamente via migrations SQL versionadas do Drizzle (`drizzle/`), seguindo padrão retrocompatível (*expand-and-contract*) em produção.
- **Rollback de código:** reversão imediata para a versão/imagem anterior na plataforma de deploy escolhida na `ADR-004`.
- **Rollback de dados (`RNF05`, `LAC-OP-02`):** backup automático diário do PostgreSQL + snapshot pré-migration em alterações sensíveis, atendendo **`RPO <= 24h`** e **`RTO <= 4h`**, comprovado em ensaio de restauração no Bloco Interno 4.

---

## 17. Implementação incremental e backlog técnico inicial

Respeitando a **`Restrição` `DEC-26` (entrega única externa)** e mitigando o risco de densidade funcional (`PRD-RVW-010`), a construção interna no `DEVELOPMENT_PLAN.md` (`pda:roadmap`) organiza-se em 5 incrementos ordenados e verificáveis:

- **Incremento 0 — Fundação do Projeto (`INC0`):**
  - Monólito Next.js 15+ + TypeScript strict + Tailwind/shadcn + `app/manifest.ts`, `docker-compose.yml` (`postgres:16`), Drizzle ORM + schema base, Better Auth configurado com `requireEmailVerification` e **`session.cookieCache` desabilitado** + `role`/`status` `input: false` + `scripts/seed-admin.ts`, `ConsoleEmailAdapter`, `LocalDiskStorageProvider` (anti-Path Traversal), logger JSON + `platform_error_events`, `/api/health`, estrutura `src/modules/*`, Vitest + Playwright e CI GitHub Actions com `postgres:16` e `next build` seguro sem banco. *(Sem `PaymentProvider` no `INC0`.)*
- **Bloco Interno 1 — Identidade Completa, Catálogo Público e Backoffice Editorial:**
  - `FEAT` Conta segura: verificação obrigatória de e-mail, sessão única simultânea com `revoked_session_notices` (assinatura + `__Secure-`), troca de e-mail verificada, recuperação de senha, suspensão auditada e exclusão LGPD com anonimização automática.
  - `FEAT` Catálogo administrativo e elegibilidade: bancas, concursos (Pré-Edital), cargos (disciplinas, pesos, `accept_other_boards`, preço, validade, trava mínima com alerta de queda) e `position_sample_questions` (com alerta `< 5` pós-takedown).
  - `FEAT` Banco compartilhado de questões: cadastro manual (4/5 alternativas, Certo/Errado, Markdown sanitizado com tabelas, imagem UUIDv4 no enunciado, texto-base), importação em lote **JSON e CSV** (`in_review`), ciclo editorial, correção/anulação (`question_revisions`) e remoção rápida autoral (24h–48h).
  - `FEAT` Vitrine pública mobile-first (≥ 360px), SEO/Open Graph, `public_page_views_daily` (`UNIQUE NULLS NOT DISTINCT`), páginas legais, links WhatsApp/e-mail e demonstração gratuita de 5 questões sem login.
- **Bloco Interno 2 — Estudo Livre, Simulados, Revisão RF08 e Qualidade:**
  - `FEAT` Modo Estudo livre (filtros + feedback imediato).
  - `FEAT` Simulados cronometrados (Completo ponderado, Personalizado e cadernos admin): sigilo de gabarito, salvamento contínuo, limite 1 ativo/cargo, `reconcileExpiredAttempts` e histórico congelado com selos (`DEC-19`).
  - `FEAT` Revisão completa (RF08): favoritas, Caderno de Erradas e listas pessoais.
  - `FEAT` Desempenho individual, recomendações por regras, reporte de erro em questão e avaliação 1–5 estrelas.
- **Bloco Interno 3 — Comercialização (Mercado Pago Pix + Cartão), Acessos, Rate Limiting e Indicadores:**
  - `FEAT` Checkout **Mercado Pago (Pix + Cartão, SAQ-A)** via `PaymentProvider`, bloqueio de recompra ativa, lock transacional na expiração, troca Pix ↔ Cartão sob a mesma `order`, webhooks HMAC idempotentes com *allowlist* anti-PII, estorno automático de pagamento duplicado tardio, reconciliação manual e recibos.
  - `FEAT` Ciclo de vida de acesso: validade dinâmica (Pré-Edital 180d → recálculo em `exam_date`/adiamento), revogação automática em estorno/chargeback, troca de cargo/reembolso pré-edital e cortesia manual auditada (isolada do faturamento).
  - `FEAT` `PostgresRateLimiter` (`rate_limit_buckets`) nos endpoints sensíveis + painel administrativo completo de KPIs comerciais, uso, qualidade e `platform_error_events`.
- **Bloco Interno 4 — Infraestrutura de Produção (`ADR-004`) e Homologação Única:**
  - `FEAT` Fechamento de `ADR-004` (escolha definitiva de hospedagem comercial), provisionamento HTTPS/domínio/SPF-DKIM-DMARC/PostgreSQL com backup diário/R2/Resend/monitor `/api/health`, ensaio real de restauração (`RTO <= 4h`), homologação Mercado Pago (Pix + Cartão + estorno + duplicata), auditoria Lighthouse 4G e carga revisada do acervo inicial de Itaberaí – GO.

---

## 18. Critérios técnicos de pronto e aceite

1. **Execução local reproduzível:** `docker compose up -d` + migrations Drizzle + `npm run dev` sobe localmente respondendo `200 OK` em `/api/health` sem contas pagas.
2. **Pipeline CI verde:** `lint`, `typecheck`, unitários, integração contra `postgres:16`, `next build` (sem banco ativo) e E2E mobile (`360×800`) passam integralmente.
3. **Isolamento de provedores:** zero imports diretos de SDKs de pagamento, storage ou e-mail dentro de `src/modules/*`.
4. **Segurança e domínio comprovados por testes automatizados:**
   - verificação obrigatória de e-mail, `cookieCache` desabilitado, sessão única com aviso (`__Secure-`), bloqueio de `role` no signup, troca de e-mail verificada e anonimização LGPD sem PII residual em `webhook_events`/`audit_logs`;
   - bloqueio server-side de conteúdo pago e `/admin`, `PostgresRateLimiter` ativo, anti-Path Traversal em mídia, Markdown anti-XSS e SAQ-A (zero PAN/CVV);
   - elegibilidade única do banco compartilhado (`accept_other_boards` e alertas pós-takedown), sigilo de gabarito, `reconcileExpiredAttempts` e histórico congelado com selos;
   - checkout Mercado Pago (Pix ↔ Cartão sem travamento, expiração sob lock, webhook HMAC idempotente, estorno automático de duplicata tardia, revogação em estorno/chargeback, validade Pré-Edital/adiamento e separação de cortesia).
5. **Desempenho e operação em produção (Bloco Interno 4):** Lighthouse Mobile 4G dentro dos orçamentos (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`), disponibilidade monitorada (`/api/health`), `platform_error_events` operacional, **backup automático diário** e **ensaio real de restauração (`RTO <= 4h`) comprovado**.
6. **Rastreabilidade:** 100% do schema em migrations Drizzle e zero segredos no Git.

---

## 19. Riscos, pendências e ADRs sugeridas

### 19.1. Riscos técnicos
| Severidade | Classificação | Risco técnico | Mitigação planejada |
|---|---|---|---|
| **Alta** | `Risco` | **Densidade funcional em entrega única externa (`DEC-26` / `PRD-RVW-010`)** pressionando prazo frente ao edital de Itaberaí – GO. | Fatiamento interno em 5 incrementos (Seção 17), fronteiras estritas de módulos e CI contínuo. |
| **Alta** | `Risco` | **Vazamento de gabarito ou bypass de acesso/sessão.** | DTOs separados (`QuestionForSolvingDTO`), `cookieCache` desabilitado, guards server-side e suíte de integração obrigatória. |
| **Alta** | `Risco` | **Falha, atraso ou pagamento duplicado em webhooks do Mercado Pago (Pix/Cartão/estorno/chargeback).** | HMAC + `webhook_events` + `fetchPaymentStatus` + estorno automático de duplicata com alerta `duplicate_refund_pending` + botão de reconciliação manual. |
| **Média** | `Risco` | **Escopo PCI ou retenção indevida de PII em eventos/auditoria.** | Checkout SAQ-A (Mercado Pago), zero persistência de CPF em `users` e *allowlist* técnica obrigatória em `webhook_events`/`audit_logs`. |
| **Média** | `Risco` | **Inconsistência em importação em lote CSV/JSON.** | Parser dedicado + validação Zod com preview linha a linha e status inicial forçado para `in_review`. |
| **Média** | `Risco` | **Degradação de desempenho em smartphones 4G.** | Imagens WebP ≤ 2 MB via CDN (UUIDv4), `loading="lazy"`, SSR enxuto, paginação e auditoria Lighthouse 4G. |
| **Média** | `Risco` | **Falha na restauração de backup em incidente.** | Backup automático diário + ensaio real de restauração (`RTO <= 4h`) obrigatório no Bloco Interno 4. |

### 19.2. Pendências remanescentes (nenhuma bloqueia `pda:roadmap`, `pda:quality` ou `INC0`)
1. **`Pendência` (Gate: Bloco Interno 4 — `ADR-004`):** escolher a topologia comercial final de hospedagem (Railway vs. Vercel Pro vs. VPS), domínio e provedores gerenciados de PostgreSQL/R2/Resend (código já nasce 100% portável com `PostgresRateLimiter` e `output: "standalone"`).
2. **`Pendência` (Dependências externas de negócio — PRD `D01`–`D06`):** credenciais comerciais do Mercado Pago alinhadas ao enquadramento contábil/fiscal externo, textos legais definitivos, canais oficiais de WhatsApp/e-mail e acervo inicial revisado de Itaberaí – GO.
3. **`Pendência` (Pós-`INC0`):** espelhar a stack confirmada e comandos reais em `docs/inputs/ARCHITECTURE_STANDARDS.md` e gerar `README.md`/`AGENTS.md` via `pda:bootstrap`.

### 19.3. ADRs (status consolidado)
- **ADR-001 (`Decidida` — pronta para registro):** Monólito Modular Full-Stack em Next.js 15+ App Router, TypeScript, PostgreSQL 16 (Docker local), Drizzle ORM e Better Auth (sem `cookieCache`, sessão única + `revoked_session_notices`).
- **ADR-002 (`Decidida` — pronta para registro):** Isolamento por portas plugáveis (`PaymentProvider`, `StorageProvider`, `EmailProvider`, `PostgresRateLimiter`) e política de mídia em chaves UUIDv4 via CDN.
- **ADR-003 (`Decidida` — pronta para registro):** Fórmula determinística de elegibilidade do banco compartilhado (`accept_other_boards`), ciclo editorial, `reconcileExpiredAttempts` e histórico congelado com selos (`DEC-19`).
- **ADR-004 (`Em aberto` — Gate Bloco Interno 4):** Topologia comercial de produção, domínio/e-mail transacional e plano validado de backup diário (`RPO <= 24h`, `RTO <= 4h`).
- **ADR-005 (`Decidida` — pronta para registro):** Mercado Pago (Pix + Cartão, SAQ-A), máquina de estados `orders`/`payments` com troca de método, *allowlist* anti-PII em webhooks e estorno automático de pagamento duplicado tardio.
