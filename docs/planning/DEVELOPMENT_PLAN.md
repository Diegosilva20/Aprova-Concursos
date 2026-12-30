# Development Plan — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `repositories.pda.path: "."`, `repositories.app.path: "."`)
- **Status:** Planejado e alinhado à arquitetura aprovada (pronto para `/pda-quality`, design no Paper e `/pda-increment-zero`)
- **Versão:** 2.0 (reemissão integral sobre `PRD.md` v3.0, `TECHNICAL_PLAN.md` v2.1 e `TECHNICAL_PLAN_REVIEW.md` `aprovado`)
- **Data:** 2026-12-29
- **Histórico e evolução da v1.0 → v2.0:**
  - `v1.0` (2026-12-23): planejada sobre o PRD descartado (`v1.0` de 2026-12-22) com liberação externa fatiada (`Bloco 1A` cortesia → `Bloco 1B` Pix), sem Cartão, sem RF08 completo, sem Certo/Errado, sem verificação obrigatória de e-mail e com `FEAT-006` (CLI IA) e recálculo retroativo Nível 2.
  - `v2.0` (2026-12-29): reemissão completa respeitando a **entrega única externa (`DEC-26`)** organizada em **5 incrementos internos de construção (`INC-000` a `INC-004`)**, contendo **3 fundações (`FND-001`–`FND-003`)** e **10 features verticais (`FEAT-001`–`FEAT-005`, `FEAT-007`–`FEAT-011`)**:
    - *Preservados e atualizados:* `FND-001`–`FND-003`, `FEAT-001` (elegibilidade `accept_other_boards` + trava mínima), `FEAT-002` (Certo/Errado, JSON+CSV, ciclo editorial, takedown 24h–48h), `FEAT-003` (verificação de e-mail, sessão única + notices, troca de e-mail, LGPD, cortesia/suspensão), `FEAT-004` (Modo Estudo, evolução temporal, recomendações por regras, reporte e avaliação 1–5 estrelas), `FEAT-005` (Simulado Completo ponderado + Personalizado + cadernos admin, `reconcileExpiredAttempts` e histórico congelado com selos), `FEAT-007` (antecipada para `INC-001`: vitrine SEO/OG, Pré-Edital, 5 questões grátis sem login, páginas legais e `public_page_views_daily`), `FEAT-008` (ampliada para **Mercado Pago Pix + Cartão SAQ-A**, troca na mesma `order`, webhook tardio com estorno automático fora de transação e troca/reembolso Pré-Edital), `FEAT-009` (reestruturada para `PostgresRateLimiter` + painel admin de indicadores e `platform_error_events`) e `FEAT-010` (movida para `INC-004` como gate de produção e homologação única).
    - *Incluída:* **`FEAT-011`** (Módulo Completo de Revisão — RF08: favoritas, Caderno de Erradas e listas pessoais, obrigatório por `DEC-03`).
    - *Removidas do escopo de software do MVP:* antiga `FEAT-006` (Script CLI local de IA — removida porque no PRD v3.0 `DEC-23` o painel importa diretamente arquivos JSON/CSV preparados externamente) e recálculo retroativo Nível 2 (substituído por histórico congelado com selos conforme `DEC-19`).
- **Fontes lidas:**
  1. `docs/product/PRD.md` (v3.0, 2026-12-29) — requisitos (`RF01`–`RF10`), regras (`RN01`–`RN12`), RNFs (`RNF01`–`RNF06`), `DEC-PROD-01`–`13` e critérios da Seção 18.
  2. `docs/product/PRD_REVIEW.md` (2026-12-29) — gate P-02 concluído como `aprovado com ressalvas` (`PRD-RVW-010`–`PRD-RVW-014`, 0 bloqueios).
  3. `docs/architecture/TECHNICAL_PLAN.md` (v2.1, 2026-12-29) — arquitetura, stack confirmada (`ADR-001`, `ADR-002`, `ADR-003`, `ADR-005`), modelo relacional completo, máquinas de estado, orçamentos 4G/RPO/RTO e backlog macro da Seção 17.
  4. `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (2026-12-29) — gate P-04 concluído como **`aprovado`** (0 críticos/altos/médios; lembretes `TP-RVW-016` e `TP-RVW-017` incorporados abaixo).
  5. `.pda-workspace.yaml` (`single-repo`, `project_id: aprova-concursos`).
- **Estado atual do projeto:** `pre-codebase` (PRD v3.0 e Plano Técnico v2.1 aprovados; ambiente local verificado com `Node.js v24.19.0` e `Docker v29.9.3`; nenhum código-fonte ou `PROJECT_STATE.md` criado ainda).
- **Nível de confiança:** **Alto** para `INC-000`, `INC-001`, `INC-002` e `INC-003` (todas as decisões técnicas pré-`INC0` confirmadas e arquitetura aprovada); **Médio-Alto** para `INC-004` por depender do fechamento da hospedagem comercial (`ADR-004`) e das dependências externas de negócio (`D01`–`D06`).

---

## 1. Sumário executivo

Este Development Plan transforma o escopo do **Aprova Concursos** (`PRD.md` v3.0 + `TECHNICAL_PLAN.md` v2.1) em **5 incrementos internos curtos, ordenados e verificáveis (`INC-000` a `INC-004`)** — contendo **3 fundações de planejamento (`FND-001`–`FND-003`)** e **10 features verticais coesas (`FEAT-001`–`FEAT-005`, `FEAT-007`–`FEAT-011`)** — que convergem para a **entrega única externa do MVP completo** (`DEC-26`) no concurso da **Prefeitura de Itaberaí – GO**:

1. **`INC-000` — Fundação do Projeto:** monólito Next.js 15+ + TS strict + Tailwind/shadcn + Manifest PWA, PostgreSQL 16 via Docker local, Drizzle ORM, Better Auth (`cookieCache` desabilitado, `requireEmailVerification`, `role` travado, `scripts/seed-admin.ts`), storage/e-mail locais, `platform_error_events`, `/api/health` e CI com `postgres:16`.
2. **`INC-001` — Identidade Completa, Catálogo, Acervo Editorial e Vitrine Pública:** conta verificada com sessão única e LGPD, gestão de concursos/cargos/pesos/elegibilidade, banco compartilhado com JSON/CSV + ciclo editorial + takedown 24h–48h, e vitrine pública SEO/OG + 5 questões grátis sem login.
3. **`INC-002` — Estudo Livre, Simulados Cronometrados, Revisão RF08 e Qualidade:** Modo Estudo, Simulado Completo ponderado + Personalizado + cadernos admin com `reconcileExpiredAttempts` e histórico congelado com selos, Revisão completa (favoritas, erradas e listas pessoais), painel de desempenho + recomendações por regras, reporte de erro e avaliação 1–5 estrelas.
4. **`INC-003` — Comercialização (Mercado Pago Pix + Cartão), Acessos, Rate Limiting e Indicadores Admin:** checkout Mercado Pago SAQ-A com troca Pix ↔ Cartão e estorno automático de duplicata tardia, validade dinâmica Pré-Edital/adiamento, revogação automática em estorno/chargeback, troca de cargo Pré-Edital, `PostgresRateLimiter` e painel completo de KPIs/erros.
5. **`INC-004` — Produção (`ADR-004`) e Homologação Única de Lançamento:** fechamento de hospedagem comercial, adaptadores cloud (R2/Resend), HTTPS/domínio, backup diário com ensaio de restauração (`RTO <= 4h`), auditoria Lighthouse 4G, homologação Mercado Pago e carga inicial revisada de Itaberaí – GO.

> **Contrato canônico de IDs:** `INC-*` e `FND-*` organizam o roadmap e **nunca** podem ser usados como argumentos de `$pda-run`. Toda tarefa executável futura criada em `$pda-increment-zero` ou `$pda-prepare` usará obrigatoriamente prefixo `TASK-*` (`TASK-INC0-###` ou `TASK-FEAT###-###`).

---

## 2. Estratégia geral

- **Mitigação da densidade da entrega única (`DEC-26` / `PRD-RVW-010`):** embora a liberação aos testadores reais ocorra apenas após concluir todo o MVP (`INC-004`), cada incremento interno (`INC-000` a `INC-003`) entrega fatias verticais completas e demonstráveis localmente (banco + domínio + serviços/ações + UI mobile-first ≥ 360px + testes integrados), impedindo acúmulo de integração para o final.
- **Alinhamento visual pré-código (Paper + `apple-design`):** antes de executar `INC-000`, os Design Tokens e telas-chave do candidato serão criados no Paper (sobre `PRD.md` v3.0 + `TECHNICAL_PLAN.md` v2.1 + este Roadmap), permitindo que `FND-001` já nasça com paleta, tipografia, contrastes e raios configurados no Tailwind/shadcn e que cada `FEATURE_SPEC.md` de `INC-001`–`INC-003` referencie as telas aprovadas.
- **Portabilidade integral até `INC-004`:** o código de `INC-000` a `INC-003` roda 100% em ambiente local via Docker + adaptadores locais + `PostgresRateLimiter`, preservando independência total da hospedagem definitiva (`ADR-004`) até a reta final.
- **Incorporação obrigatória dos achados de revisão (`TP-RVW-001` a `TP-RVW-017`):** cada salvaguarda arquitetural e os 2 lembretes finais (`TP-RVW-016` e `TP-RVW-017`) estão alocados diretamente nas features responsáveis.

---

## 3. Princípios e restrições

- **Repositório único (`single-repo`):** papel lógico `app` (`.`) e `pda` (`.`); todo artefato de feature reside exclusivamente em `docs/features/<FEAT-ID>/`.
- **Verticalidade obrigatória:** nenhuma feature separa artificialmente backend de frontend; cada `FEAT-###` entrega dados, regra de negócio, interface responsiva (≥ 360px) e testes automatizados do fluxo completo.
- **Autoridade server-side:** controle de acesso (`requireAdmin` / `requireActivePositionAccess`), sigilo de gabarito, cronômetro/reconciliação de simulados, pesos e validação de webhooks ocorrem exclusivamente no servidor.
- **Limites explícitos do MVP (`PRD.md` Seção 8):** IA ao vivo, modo offline, imagens nas alternativas, upload direto de PDF no painel, perfis `Editor`/`Suporte`, tickets internos, emissão automática de NFS-e, combos, cupons, ranking, gamificação, notificações e app nativo ficam classificados como `futuro`.
- **Gate inegociável de lançamento:** nenhuma abertura comercial ou exposição pública de pagamentos reais antes da conclusão e homologação integral de `INC-004` (`FEAT-010`) e das dependências externas `D01`–`D06`.

---

## 4. Estado atual

- **Concluído e aprovado:** `.pda-workspace.yaml`, `docs/inputs/prd.md`, `docs/inputs/PRD_DECISOES_V1.md`, `docs/product/PRD.md` (v3.0), `docs/product/PRD_REVIEW.md` (`aprovado com ressalvas`), `docs/architecture/TECHNICAL_PLAN.md` (v2.1) e `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (`aprovado`).
- **Ambiente local verificado:** `Node.js v24.19.0` e `Docker v29.9.3` instalados na máquina de desenvolvimento (sem `psql` nativo).
- **Pendente imediato:** atualizar `docs/testing/QUALITY_PLAN.md` (`/pda-quality`), criar design/tokens no Paper com `apple-design`, atualizar `docs/planning/TASK_BREAKDOWN.md` (`/pda-increment-zero`) e inicializar `docs/implementation/PROJECT_STATE.md`.
- **Codebase:** não iniciado (`pre-codebase`).

---

## 5. Incremento 0 (`INC-000` — Fundação do Projeto)

Contém **estritamente** as fundações indispensáveis para iniciar `INC-001` localmente com segurança e CI verde — sem antecipar `PaymentProvider` (`TP-RVW-007`) nem features de negócio.

### `FND-001` — Scaffold Next.js 15+, Tokens Visuais, Estrutura Modular e CI Seguro
- **ID:** `FND-001` | **Tipo:** Fundação de planejamento (não executável diretamente via `$pda-run`; será decomposta em `TASK-INC0-###`) | **Trilha:** `média` | **Incremento:** `INC-000` | **Classificação:** `necessário`
- **Objetivo e justificativa:** inicializar Next.js 15+ (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui (incorporando Design Tokens definidos no Paper quando disponíveis) + `app/manifest.ts` (instalabilidade móvel básica `DEC-07`), estrutura `src/modules/*` e `src/lib/*`, logger JSON mascarado, Vitest + Playwright e workflow CI no GitHub Actions com `lint`, `typecheck`, testes unitários, service container `postgres:16` e `next build` seguro sem banco (`force-dynamic`).
- **PRD / Arquitetura:** `RNF01`, `RNF05`, `DEC-07`, `DEC-25`; `TECHNICAL_PLAN.md` Seções 4, 5, 13 (`ADR-001`).
- **Componentes e módulos afetados:** `app` (`.`) — manifests raiz, `src/app/manifest.ts`, `src/app/layout.tsx`, `src/components/`, `src/lib/logger/`, `tests/`, `.github/workflows/ci.yml`.
- **Dependências:** nenhuma técnica (opcionalmente receber Design Tokens do Paper para configurar o tema inicial sem retrabalho).
- **Recortes técnicos:** configuração do projeto e tema mobile-first (≥ 360px), logger JSON, harness Vitest/Playwright e pipeline CI.
- **Artefatos de feature:** `FEATURE_SPEC.md`: `dispensável`; `IMPLEMENTATION_PLAN.md`: `dispensável` (decomposto em `TASK-INC0-###` via `$pda-increment-zero`).
- **Risco reduzido:** evita estrutura acoplada e garante validação automatizada (`lint`, `typecheck`, `test`, `build` sem banco) desde o primeiro commit.
- **Menor resultado aceitável / Critérios macro de aceite:** app Next.js inicia localmente com layout base responsivo sem overflow em 360px, manifest válido para instalação e CI executando `lint`, `typecheck`, smoke test Vitest e `next build` sem exigir `DATABASE_URL`.
- **Testes esperados / Rollback:** teste smoke unitário Vitest + validação do CI; rollback via reversão de commit.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FND-002` — PostgreSQL 16 (Docker Local), Drizzle ORM, Healthcheck, Erros Locais e Portas de Mídia/E-mail
- **ID:** `FND-002` | **Tipo:** Fundação de planejamento | **Trilha:** `média` | **Incremento:** `INC-000` | **Classificação:** `necessário`
- **Objetivo e justificativa:** configurar `docker-compose.yml` (`postgres:16`), Drizzle ORM + `drizzle.config.ts`, tabela `platform_error_events` (`TP-RVW-015`), endpoint `GET /api/health`, interface `EmailProvider` + `ConsoleEmailAdapter` e interface `StorageProvider` + `LocalDiskStorageProvider` + `GET /api/media/[...key]` protegido contra Path Traversal (`TP-RVW-001`) e validação de *magic bytes* / limite 2 MB.
- **PRD / Arquitetura:** `RNF03`, `RNF04`, `RNF05`, `DEC-16`; `TECHNICAL_PLAN.md` Seções 6, 8.1, 8.2, 9, 10 (`ADR-002`).
- **Componentes e módulos afetados:** `app` (`.`) — `docker-compose.yml`, `drizzle.config.ts`, `.env.example`, `src/lib/db/`, `src/lib/storage/`, `src/lib/email/`, `src/app/api/health/`, `src/app/api/media/[...key]/`.
- **Dependências:** `FND-001`.
- **Recortes técnicos:** persistência/migrations iniciais, adaptadores locais, Route Handlers `/api/health` e `/api/media`, testes de segurança anti-Path Traversal e validação de upload.
- **Artefatos de feature:** `FEATURE_SPEC.md`: `dispensável`; `IMPLEMENTATION_PLAN.md`: `dispensável` (decomposto em `TASK-INC0-###`).
- **Risco reduzido:** elimina vulnerabilidade de Path Traversal desde a fundação e assegura portabilidade total de banco, storage e e-mail.
- **Menor resultado aceitável / Critérios macro de aceite:** `docker compose up -d` sobe PostgreSQL 16, migrations aplicam sem erro, `/api/health` responde `200 OK` (e `503` sem DB), `platform_error_events` grava falhas sanitizadas e tentativas `../` / symlinks / MIME inválido em `/api/media` retornam `400/403` em teste automatizado.
- **Testes esperados / Rollback:** testes de integração contra PostgreSQL 16 de `/api/health`, `platform_error_events` e segurança de `LocalDiskStorageProvider`/`/api/media`; rollback via migration/commit.
- **Riscos, bloqueios e pendências:** Docker Desktop já verificado (`v29.9.3`), apenas manter daemon ativo em desenvolvimento.
- **Status:** `planejado`

### `FND-003` — Autenticação Base (Better Auth sem `cookieCache`), Perfis MVP e Bootstrap Admin
- **ID:** `FND-003` | **Tipo:** Fundação de planejamento | **Trilha:** `média` | **Incremento:** `INC-000` | **Classificação:** `necessário`
- **Objetivo e justificativa:** configurar Better Auth sobre Drizzle/PostgreSQL com `requireEmailVerification: true`, **`session.cookieCache` explicitamente desabilitado**, `users.role` (`candidate`/`admin`) e `users.status` travados com `input: false` (`TP-RVW-011`), endpoint `ALL /api/auth/[...all]`, script CLI server-side `scripts/seed-admin.ts` e guards `requireAuth` e `requireAdmin`.
- **PRD / Arquitetura:** `RF01`, `RF10`, `RN11`, `RNF03`, `DEC-21`, `DEC-22`; `TECHNICAL_PLAN.md` Seção 7 (`ADR-001`, `TP-RVW-011`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/auth.ts`, `src/modules/auth/`, `src/app/api/auth/[...all]/`, `src/app/(auth)/`, `scripts/seed-admin.ts`.
- **Dependências:** `FND-002`.
- **Recortes técnicos:** schema/migrations auth, configuração Better Auth com salvaguardas `TP-RVW-011`, guards server-side, telas base mobile-first de login/cadastro/verificação e testes de integração.
- **Artefatos de feature:** `FEATURE_SPEC.md`: `dispensável`; `IMPLEMENTATION_PLAN.md`: `dispensável` (decomposto em `TASK-INC0-###`).
- **Risco reduzido:** garante desde o início que nenhuma rota protegida nasça sem verificação real no banco, bloqueia escalação de privilégio no signup e impede contas não verificadas de autenticar.
- **Menor resultado aceitável / Critérios macro de aceite:** cadastro gera link de verificação no `ConsoleEmailAdapter` e impede login antes de verificar; payload tentando enviar `role: "admin"` é ignorado/rejeitado; `scripts/seed-admin.ts` cria o primeiro admin verificado; `/admin/*` bloqueia anônimos e `candidate` com `401/403` e autoriza `admin`.
- **Testes esperados / Rollback:** integração cobrindo e-mail não verificado, credencial inválida, tentativa de injeção de `role`, sessão real em banco (sem cache) e RBAC `/admin`; rollback via migration/commit.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

---

## 6. Mapa e sequência de incrementos

| Incremento | Foco interno | Itens | Valor validável interno (pré-lançamento único `DEC-26`) |
|---|---|---|---|
| **`INC-000`** | **Fundação do Projeto** | `FND-001`, `FND-002`, `FND-003` | Base local Next.js + Postgres 16 + Drizzle + Better Auth seguro + storage/e-mail locais + CI verde com `postgres:16`. |
| **`INC-001`** | **Bloco Interno 1 — Identidade, Catálogo, Acervo e Vitrine** | `FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-007` | Conta segura completa (sessão única + LGPD + cortesia), backoffice de catálogo/questões (JSON/CSV + ciclo editorial + takedown) e vitrine pública SEO + 5 questões grátis sem login. |
| **`INC-002`** | **Bloco Interno 2 — Estudo, Simulados, Revisão RF08 e Qualidade** | `FEAT-004`, `FEAT-005`, `FEAT-011` | Experiência completa de estudo no celular: Modo Estudo, Simulados Completo ponderado + Personalizado + cadernos admin com histórico congelado, Revisão completa RF08, desempenho/recomendações, reporte e avaliação 1–5 estrelas. |
| **`INC-003`** | **Bloco Interno 3 — Mercado Pago (Pix + Cartão), Acessos e Indicadores** | `FEAT-008`, `FEAT-009` | Ciclo comercial completo (Pix + Cartão SAQ-A, troca na mesma ordem, webhooks + estorno automático de duplicata, validade dinâmica/adiamento/troca Pré-Edital), `PostgresRateLimiter` e painel completo de KPIs/erros. |
| **`INC-004`** | **Bloco Interno 4 — Produção (`ADR-004`) e Homologação Única** | `FEAT-010` | Fechamento de `ADR-004`, deploy HTTPS, adaptadores cloud (R2/Resend), backup diário + ensaio de restauração, Lighthouse 4G, homologação Mercado Pago e carga inicial de Itaberaí – GO para liberação externa única. |

---

## 7. Catálogo de features (`FEAT-###`)

### `FEAT-001` — Catálogo Administrativo, Modo Pré-Edital, Pesos e Motor de Elegibilidade
- **ID:** `FEAT-001` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar a gestão administrativa de bancas, concursos (incluindo modo **Pré-Edital**, nota de referência e datas opcionais), cargos (escolaridade, preço configurável padrão R$ 19,90, duração, `min_access_days`, `access_grace_days`, `min_questions_for_sale` padrão 100 e `accept_other_boards`), matriz de disciplinas/pesos (`position_subjects`), recorte opcional de assuntos (`position_topics`), curadoria das 5 questões de demonstração (`position_sample_questions`) e o serviço compartilhado determinístico `getEligibleQuestionsQuery(positionId)`.
- **Requisitos do PRD atendidos:** `RF02`, `RF03`, `RF10` (concursos, cargos, disciplinas/pesos), `RN06`, `RN07`, `DEC-10`, `DEC-13`, `DEC-15`, `DEC-17`, `DEC-25`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 1.2 (Borda 2), 6.1 (B) e 6.1.1 (`ADR-003`, `PRD-RVW-012`, `TP-RVW-013`, `TP-RVW-015`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/catalog.ts`, `src/modules/catalog/`, `src/app/(admin)/admin/catalog/`.
- **Dependências:** `INC-000` (`FND-003`).
- **Recortes técnicos:** migrations de catálogo/pesos/amostras, serviço puro/SQL `getEligibleQuestionsQuery(positionId)`, trava de ativação de `sales_enabled` (com alerta de queda sem pausa automática e alerta `< 5` amostras válidas), UI admin responsiva e testes unitários/integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-001/`
- **`IMPLEMENTATION_PLAN`:** `recomendado` (motor único de elegibilidade reutilizado por prontidão de venda, estudo e simulados).
- **Critérios macro de aceite:** admin cadastra concursos (inclusive Pré-Edital com `exam_date` e `board_id` nulos), cargos com pesos configuráveis e assuntos; `getEligibleQuestionsQuery` aplica fielmente `ADR-003` (mesma banca + `board_id = null`, `accept_other_boards`, escolaridade exata, `position_topics` vazio = todos, escopos e overrides); sistema impede ativar `sales_enabled = true` abaixo de `min_questions_for_sale` ou com disciplina sem questão elegível, e exibe alerta sem pausar venda caso caia depois ou se amostras válidas `< 5`.
- **Testes esperados / Rollback:** testes unitários exaustivos da fórmula de elegibilidade + integração de CRUD, trava de venda, alertas e RBAC admin; rollback via migration/commit.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico (dados finais de Itaberaí – GO `D01` podem entrar em modo Pré-Edital e ser atualizados depois).
- **Status:** `planejado`

### `FEAT-002` — Banco Compartilhado de Questões, Importador JSON/CSV, Ciclo Editorial e Remoção Rápida
- **ID:** `FEAT-002` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar o acervo compartilhado de questões suportando múltipla escolha (4 ou 5 alternativas), **Certo/Errado**, Markdown sanitizado (negrito, itálico, listas e tabelas simples), imagem no enunciado (via `StorageProvider` em chaves UUIDv4) e texto-base compartilhado; índice único parcial de gabarito (`is_correct = true`); **importação em lote JSON e CSV** com preview de erros linha a linha forçando `status = 'in_review'`; ciclo editorial explícito (`in_review` → `published` / `rejected` / `annulled`, aprovação individual ou em lote); correção de gabarito com registro em `question_revisions` e `answer_key_updated_at`; e **remoção rápida autoral 24h–48h** (`status = 'removed'` + audit + exclusão de mídia).
- **Requisitos do PRD atendidos:** `RF05`, `RF10` (questões, importação, aprovação, correção/anulação, remoção), `RN07`, `RN08`, `RN10`, `DEC-15`, `DEC-16`, `DEC-19`, `DEC-20`, `DEC-23`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 5, 6.1 (C), 6.2, 8.3 e 9 (`ADR-002`, `ADR-003`, `TP-RVW-001`, `TP-RVW-008`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/questions.ts`, `src/lib/security/markdown.ts`, `src/modules/questions/`, `src/app/(admin)/admin/questions/`.
- **Dependências:** `FEAT-001`.
- **Recortes técnicos:** migrations de `questions`/`alternatives`/`question_passages`/`question_revisions` + índice único parcial de gabarito, parser JSON/CSV + `QuestionBatchImportSchema`, sanitizador Markdown (`remark-gfm` + `rehype-sanitize`), UI admin de edição/preview/importação/fila editorial/takedown, testes unitários e integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-002/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (múltiplas tabelas críticas, parser CSV/JSON, ciclo editorial, versionamento e segurança de upload/XSS).
- **Critérios macro de aceite:** admin cadastra manualmente ou importa lotes JSON e CSV (erros apontados linha a linha; questões válidas entram obrigatoriamente como `in_review`, invisíveis aos candidatos); aprovação individual/em lote exige origem identificada (`official` com créditos completos, `authorial` ou `ai_validated`), gabarito único (garantido também no PostgreSQL) e explicação própria; XSS em Markdown é neutralizado; correção de gabarito e anulação gravam `question_revisions` sem apagar histórico; *takedown* (`removed`) oculta imediatamente a questão e dispara alertas de amostra/trava quando aplicável.
- **Testes esperados / Rollback:** unitários de parser JSON/CSV, Zod, Markdown anti-XSS e validação de origem; integração de constraint de alternativa única, ciclo editorial, versionamento, takedown e upload; rollback via migration.
- **Riscos, bloqueios e pendências:** curadoria do lote inicial de Itaberaí – GO (`D02`) corre em paralelo após a feature pronta.
- **Status:** `planejado`

### `FEAT-003` — Conta Segura do Candidato, Sessão Única, Exclusão LGPD e Gestão de Acessos/Cortesia
- **ID:** `FEAT-003` | **Tipo:** Feature de produto / segurança | **Trilha:** `completa` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** completar o ciclo de vida da conta e do controle de acesso: **limite estrito de 1 sessão ativa simultânea** gravando `revoked_session_notices` com validação HMAC de cookie assinado (prefixos dev e `__Secure-` + *pruning* lazy `TP-RVW-017`), recuperação de senha, edição de nome/senha e **troca de e-mail exigindo confirmação do novo endereço**, **exclusão de conta LGPD com anonimização automática** (sem PII residual em `audit_logs`), controle central ABAC `requireActivePositionAccess` (`access_grants`), gestão admin de usuários com **concessão manual de acesso cortesia/teste auditada** (com motivo/validade e separada das métricas comerciais) e suspensão imediata justificada.
- **Requisitos do PRD atendidos:** `RF01`, `RF10` (usuários, cortesia, suspensão), `RN03`, `RN11`, `RN12`, `RNF03`, `RNF06`, `DEC-14`, `DEC-21`, `DEC-22`, `DEC-24`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1 (A e E), 7 e 9 (`ADR-001`, `TP-RVW-003`, `TP-RVW-011`, `TP-RVW-014`, `TP-RVW-017`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/auth/`, `src/modules/billing/` (`access_grants`), `src/modules/admin/` (`audit_logs`), `src/app/(candidate)/conta/`, `src/app/(admin)/admin/users/`.
- **Dependências:** `FEAT-001`.
- **Recortes técnicos:** migrations `revoked_session_notices`, `access_grants` e `audit_logs`, hook pós-login de sessão única + guard com validação HMAC/`__Secure-` + pruning lazy, fluxo `changeEmail` verificado, transação de anonimização LGPD, helper `requireActivePositionAccess`, UI "Minha Conta" + "Meus Preparatórios" e UI admin de usuários/cortesia/suspensão, testes de integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-003/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (núcleo ABAC reutilizado por todo o sistema, invalidação de sessão Better Auth sem cache, LGPD transacional e auditoria anti-PII).
- **Critérios macro de aceite:** segundo login revoga imediatamente a sessão anterior e exibe aviso amigável no dispositivo desconectado (dev e `__Secure-`); troca de e-mail mantém endereço antigo até clicar no link enviado ao novo; exclusão LGPD (com confirmação + senha) encerra sessões, revoga acessos, anonimiza `users`, limpa comentários identificáveis e preserva registros financeiros/auditoria sem PII bruta; admin concede cortesia (`grant_type = 'courtesy'`, motivo + validade obrigatórios, mesmo abaixo da trava de 100 questões) e suspende contas derrubando sessões na hora; `requireActivePositionAccess` bloqueia `403` sem acesso ativo/expirado/revogado/suspenso.
- **Testes esperados / Rollback:** integração cobrindo sessão única (dev + `__Secure-`), pruning, troca de e-mail, anonimização LGPD (verificando `audit_logs`), suspensão imediata, cortesia e ABAC; rollback via migration.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FEAT-007` — Vitrine Pública Mobile-First, SEO/Open Graph, Páginas Legais e Demonstração 5 Questões Sem Login
- **ID:** `FEAT-007` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar toda a experiência pública sem login: página inicial, catálogo de concursos e página do cargo (disciplinas, **pesos**, contagem real de questões, preço, aviso legal de independência das bancas e aviso explícito de **Pré-Edital** quando aplicável), metadados SEO/Open Graph otimizados para buscadores e WhatsApp/redes sociais (`sitemap.xml`, `robots.txt`), contador agregado `public_page_views_daily` (`UNIQUE NULLS NOT DISTINCT`), páginas legais (Privacidade, Termos, CDC 7 dias, canal de contestação autoral) + links de suporte WhatsApp/e-mail, e **demonstração interativa de 5 questões gratuitas por cargo sem login** com correção e explicação imediatas (sem persistência de histórico).
- **Requisitos do PRD atendidos:** `RF02`, `RF03`, `RN03`, `RN06`, `RN08`, `RN12`, `RNF01`, `RNF02`, `RNF06`, `DEC-06`, `DEC-08`, `DEC-13`, `DEC-20`, `DEC-24`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4, 6.1 (B e E), 8.3 e 15 (`TP-RVW-002`, `TP-RVW-006`, `TP-RVW-014`, `TP-RVW-015`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/app/(public)/`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/modules/catalog/`, `src/modules/study/` (demo anônima).
- **Dependências:** `FEAT-001`, `FEAT-002`.
- **Recortes técnicos:** migration `public_page_views_daily` (`UNIQUE NULLS NOT DISTINCT`), rotas públicas SSR (`force-dynamic` seguro no build) + `generateMetadata`/OG, serviço de demonstração isolado a `position_sample_questions` (`status = 'published'`, `QuestionForSolvingDTO` antes da resposta), páginas legais + links configuráveis, testes de integração e E2E mobile `360×800`.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-007/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** visitante anônimo navega por concursos e cargos vendo disciplinas, pesos, preço, aviso Pré-Edital e aviso de independência das bancas; responde até 5 questões da amostra vendo gabarito e explicação imediatos (sem salvar histórico); tentativa anônima de ler qualquer questão fora de `position_sample_questions` retorna `401/403`; tags SEO/OG, `sitemap.xml`, `robots.txt` e páginas legais renderizam sem overflow em `360px`; `next build` passa sem banco conectado.
- **Testes esperados / Rollback:** integração de isolamento da amostra, `UNIQUE NULLS NOT DISTINCT` e sigilo antes do envio; E2E Playwright em `360×800`; rollback via commit/migration.
- **Riscos, bloqueios e pendências:** textos finais de Termos/Privacidade (`D05`) e links finais de WhatsApp/e-mail (`D06`) configuráveis por conteúdo/env antes do lançamento.
- **Status:** `planejado`

### `FEAT-004` — Modo Estudo Livre, Painel de Desempenho, Recomendações por Regras, Reporte e Avaliação (1–5 Estrelas)
- **ID:** `FEAT-004` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-002` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar o ambiente diário do candidato com acesso ativo: **Modo Estudo livre** (filtros por disciplina, assunto, dificuldade e status, suporte a múltipla escolha 4/5, Certo/Errado, texto-base e imagem no enunciado, correção e explicação imediatas com sigilo absoluto antes do envio), histórico persistente em `user_answers`, **painel individual de desempenho** (questões respondidas, acertos, erros, aproveitamento geral, por disciplina, por assunto e **evolução no tempo**), **recomendações objetivas de revisão por regras** (disciplinas/assuntos com menor aproveitamento e CTAs diretos), botão **"Reportar erro na questão"** (motivo + observação + fila de resolução no Admin) e **avaliação do preparatório (1 a 5 estrelas + comentário opcional)**.
- **Requisitos do PRD atendidos:** `RF05`, `RF06` (modo estudo), `RF07`, `RF10` (fila de reportes e avaliações), `RN08`, `RN09`, `RN10`, `RNF01`, `DEC-01`, `DEC-04`, `DEC-05`, `DEC-16`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4 (`QuestionForSolvingDTO`), 6.1 (C e D), 8.3 e 9.
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/study.ts`, `src/modules/study/`, `src/modules/questions/` (`question_reports`, `position_ratings`), `src/components/study/`, `src/app/(candidate)/estudar/`, `src/app/(candidate)/desempenho/`, `src/app/(admin)/admin/quality/`.
- **Dependências:** `FEAT-002`, `FEAT-003`.
- **Recortes técnicos:** migrations `user_answers`, `question_reports`, `position_ratings`, projeção estrita sem gabarito, consultas agregadas de desempenho/evolução e motor de recomendações por regras, UI mobile-first (≥ 360px) de estudo/desempenho/reporte/avaliação + fila admin, testes unitários/integração/E2E.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-004/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (blindagem de DTOs/gabarito, agregações de desempenho/evolução e compatibilidade com todos os formatos de questão).
- **Critérios macro de aceite:** apenas candidatos com `access_grant` ativo acessam o cargo; antes do envio, payload nunca contém `is_correct` nem explicação; após responder, exibe feedback imediato e origem da questão; painel exibe totais, aproveitamento por disciplina/assunto, evolução temporal e recomendações ordenadas pelas maiores dificuldades; candidato envia reporte de erro (aparece na fila admin) e avalia o preparatório (1–5 estrelas, refletindo na média admin); interface sem overflow em `360px`.
- **Testes esperados / Rollback:** unitários de recomendações/estatísticas; integração de ABAC, sigilo de gabarito, reporte e avaliação; E2E Playwright `360×800`; rollback via migration.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FEAT-005` — Simulados Cronometrados (Completo Ponderado, Personalizado e Cadernos Admin) e Histórico Congelado
- **ID:** `FEAT-005` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-002` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar os três formatos de simulado cronometrado: **Simulado Completo** (espelho do edital aplicando pesos de `position_subjects` + nota ponderada + %), **Simulado Personalizado** (filtros de disciplina, assunto, quantidade, dificuldade, incluir/excluir já respondidas e tempo, com nota simples + %) e **cadernos pré-montados / provas anteriores publicados pelo admin** (`mock_exams`); execução uma questão por vez, navegação, marcação para revisão, salvamento contínuo em `attempt_questions`, **gabarito 100% sigiloso durante a prova**, cronômetro contínuo autoritativo no servidor, limite de **1 simulado em andamento por cargo**, serviço idempotente **`reconcileExpiredAttempts`** (`TP-RVW-012`) e **histórico congelado com selos "Gabarito atualizado" / "Questão anulada"** (`DEC-19`).
- **Requisitos do PRD atendidos:** `RF06`, `RF07` (histórico de simulados), `RF10` (gestão de simulados), `RN09`, `RNF01`, `RNF05`, `DEC-01`, `DEC-02`, `DEC-17`, `DEC-18`, `DEC-19`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1 (D), 8.3 (item 2 e 5) e 9 (`ADR-003`, `TP-RVW-002`, `TP-RVW-012`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/mock-exams.ts`, `src/modules/study/`, `src/app/(candidate)/simulados/`, `src/app/(admin)/admin/mock-exams/`.
- **Dependências:** `FEAT-004`.
- **Recortes técnicos:** migrations `mock_exams`, `mock_exam_questions`, `attempts` (índice único parcial `status = 'in_progress'`) e `attempt_questions`, motor de sorteio sobre `getEligibleQuestionsQuery`, `reconcileExpiredAttempts` nos 3 gatilhos obrigatórios, cálculo de nota ponderada/simples, UI mobile-first de execução/cronômetro/revisão congelada com selos e CRUD admin de cadernos/provas, testes unitários/integração/E2E.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-005/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (concorrência de 1 simulado ativo, cronômetro autoritativo, `reconcileExpiredAttempts`, snapshot e histórico congelado com detecção de divergência).
- **Critérios macro de aceite:** candidato cria e executa os 3 tipos de simulado; gabarito e explicações são 100% bloqueados no servidor enquanto `status = 'in_progress'`; tentar iniciar 2º simulado ativo no mesmo cargo é impedido (salvo se o anterior já expirou, quando `reconcileExpiredAttempts` o finaliza automaticamente primeiro); fechar e reabrir dentro do prazo retoma exatamente `attempt_questions` e o tempo contínuo restante; ao zerar o tempo, auto-finaliza computando salvas e deixando não respondidas em branco (= 0); corrigir gabarito ou anular questão depois mantém nota antiga congelada exibindo selo claro na revisão e já atualiza novas tentativas.
- **Testes esperados / Rollback:** unitários de nota ponderada/simples/branco; integração de sigilo, constraint `in_progress`, retomada, `reconcileExpiredAttempts` e histórico congelado com selos; E2E Playwright `360×800`; rollback via migration.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FEAT-011` — Módulo Completo de Revisão (RF08 — Favoritas, Caderno de Erradas e Listas Pessoais)
- **ID:** `FEAT-011` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-002` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar integralmente o módulo de revisão exigido no MVP por `DEC-03` (RF08): marcar/desmarcar **questões favoritas** (`user_favorites`), consultar explicações e **refazer questões no Caderno de Erradas** (derivado de `user_answers`, mantendo histórico imutável e registrando `source_mode = 'review_retry'`), e criar/renomear/excluir/praticar **listas pessoais de revisão** (`review_lists`, `review_list_items`) por cargo, tudo persistido entre sessões.
- **Requisitos do PRD atendidos:** `RF08`, `RNF01`, `DEC-03`, `DEC-PROD-06`, Critério 6 da Seção 18.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4 (`src/modules/review/`), 6.1 (D: `user_favorites`, `review_lists`, `review_list_items`) e 7 (ABAC `requireActivePositionAccess`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/review.ts`, `src/modules/review/`, `src/app/(candidate)/revisao/`, integração de botões de favoritar/adicionar à lista nas telas de `FEAT-004` e `FEAT-005`.
- **Dependências:** `FEAT-004`, `FEAT-005`.
- **Recortes técnicos:** migrations `user_favorites`, `review_lists`, `review_list_items`, consultas de Caderno de Erradas respeitando escopo do cargo e ocultando `removed` (com aviso para `annulled`), UI mobile-first (≥ 360px) de Favoritas/Erradas/Listas Pessoais + ação de refazer, testes de integração e E2E.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-011/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** candidato com acesso ativo marca/desmarca favoritas no Modo Estudo e na revisão de Simulados, consulta e refaz questões no Caderno de Erradas (atualizando status de acerto sem sobrescrever respostas antigas), cria/edita/exclui listas pessoais e adiciona/remove questões; tudo persiste após logout/login; questões removidas por *takedown* não são exibidas; usuário sem acesso ao cargo é bloqueado (`403`).
- **Testes esperados / Rollback:** testes de integração de CRUD de favoritas/listas, Caderno de Erradas, persistência e ABAC; E2E Playwright `360×800`; rollback via migration.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FEAT-008` — Checkout Mercado Pago (Pix + Cartão SAQ-A), Webhooks, Validade Dinâmica e Pós-Venda
- **ID:** `FEAT-008` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-003` | **Classificação:** `necessário`
- **Objetivo e justificativa:** implementar o ciclo comercial completo sobre `PaymentProvider` + **`MercadoPagoAdapter`** (e `MockPaymentAdapter` para dev/CI): checkout único por cargo em **Pix e Cartão de crédito (SAQ-A)**, captura de UTMs, **bloqueio de recompra ativa** (`RN02`), lock transacional `pg_advisory_xact_lock(user_id, position_id)` na expiração e no webhook (`TP-RVW-009`, `TP-RVW-016`), **troca Pix ↔ Cartão sob a mesma `order` `pending`**, webhooks HMAC idempotentes com ***allowlist* anti-PII** (`TP-RVW-014`) + consulta ativa na API, **estorno automático de pagamento duplicado tardio fora da transação SQL** (`TP-RVW-009`, `TP-RVW-016`), polling `/api/orders/[orderId]/status`, recibos em "Minhas Compras" + e-mail, reconciliação manual admin, **validade dinâmica (`GREATEST(validade_atual, compra + 180d, prova + 30d)` inclusive com `exam_date` nula em Pré-Edital + prorrogação automática em adiamento)**, **revogação automática em estorno CDC 7 dias ou chargeback**, e **rotina admin de troca de cargo ou reembolso por cancelamento em Pré-Edital** (`DEC-13`, `PRD-RVW-014`).
- **Requisitos do PRD atendidos:** `RF01` (histórico/recibos de compras), `RF04`, `RF10` (vendas, estornos, adiamentos, troca Pré-Edital), `RN01`–`RN06`, `DEC-09`–`DEC-13`, `DEC-24`, `PRD-RVW-012`, `PRD-RVW-014`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 1.2 (Borda 1), 6.1 (E), 8.1, 8.2, 8.3 (item 1), 9 e 11 (`ADR-005`, `TP-RVW-004`, `TP-RVW-009`, `TP-RVW-014`, `TP-RVW-016`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/payments/`, `src/lib/db/schema/billing.ts`, `src/modules/billing/`, `src/app/api/webhooks/payments/[provider]/`, `src/app/api/orders/[orderId]/status/`, `src/app/(candidate)/checkout/`, `src/app/(candidate)/minhas-compras/`, `src/app/(admin)/admin/orders/`.
- **Dependências:** `FEAT-003`, `FEAT-007`.
- **Recortes técnicos:** migrations `orders` (índice único parcial `pending`), `payments`, `webhook_events`; `PaymentProvider` + `MercadoPagoAdapter` (Checkout Pro / Payment Bricks SAQ-A) + `MockPaymentAdapter`; máquina de estados com `pg_advisory_xact_lock`, allowlist anti-PII e estorno externo pós-commit; recálculo automático de validade ao alterar `exam_date`; rotina de troca de cargo Pré-Edital; UI mobile-first de checkout/Minhas Compras/recibo e gestão admin de pedidos/estornos; testes unitários/integração/contrato/E2E.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-008/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (transações financeiras, PCI SAQ-A, concorrência de checkout/webhooks, allowlist LGPD, estorno automático fora de transação e recálculo em lote).
- **Critérios macro de aceite:** compra só é liberada após webhook HMAC + `fetchPaymentStatus` (jamais pelo redirect do navegador); bloqueio de recompra impede nova cobrança para cargo ativo; troca Pix ↔ Cartão e retentativa após recusa funcionam na mesma `order` sem erro `23505`; pagamento duplicado tardio aciona `refundPayment` fora da transação SQL (marcando `refunded_duplicate` ou `duplicate_refund_pending` + erro crítico em `platform_error_events`); `webhook_events.payload_json` não armazena PII do pagador; estorno/chargeback revoga acesso automaticamente preservando registros financeiros; alteração/adiamento de `exam_date` recalcula validades ativas (piso 180d, sem encurtar); troca de cargo Pré-Edital transfere acesso sem duplicar venda; recibo aparece em "Minhas Compras" e e-mail.
- **Testes esperados / Rollback:** unitários de validade/adiamento e filtro anti-PII; integração/contrato de lock, troca Pix↔Cartão, HMAC, idempotência, duplicata concorrente + estorno fora de transação, revogação em estorno/chargeback e troca Pré-Edital; E2E mobile com `MockPaymentAdapter` + validação manual em Sandbox Mercado Pago; rollback via desativação de checkout e migration.
- **Riscos, bloqueios e pendências:** conta Sandbox do Mercado Pago (para homologação) e credenciais comerciais vinculadas ao enquadramento fiscal externo (`D03`/`D04`) antes de produção.
- **Status:** `planejado`

### `FEAT-009` — Rate Limiting em PostgreSQL e Painel Administrativo de Indicadores e Erros
- **ID:** `FEAT-009` | **Tipo:** Feature de segurança e operação administrativa | **Trilha:** `média` | **Incremento:** `INC-003` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar a proteção anti-abuso independente de topologia (**`PostgresRateLimiter`** sobre `rate_limit_buckets` com *pruning* lazy `TP-RVW-017` — aplicado a login, cadastro, reenvio/troca de e-mail, recuperação de senha, checkout e leitura de questões/demo) e o **painel administrativo consolidado de indicadores** (`PRD.md` Seção 12.2): **comerciais** (usuários, compradores pagos, vendas pagas, faturamento bruto, ticket médio, conversão via `public_page_views_daily`, vendas por concurso/cargo e, em bloco separado, acessos manuais de cortesia/teste), **de utilização** (simulados iniciados/finalizados com `reconcileExpiredAttempts`, questões respondidas, média de acertos, usuários ativos e frequência) e **de qualidade** (fila de reportes, corrigidas/anuladas, média/comentários de avaliações 1–5 estrelas, estornos/chargebacks/duplicatas `duplicate_refund_pending` e listagem/resolução de **`platform_error_events`**).
- **Requisitos do PRD atendidos:** `RF10` (indicadores e monitoramento), `RNF03`, `RNF05`, Seção 12.2 do PRD, `DEC-05`, `DEC-14`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1 (E), 8.2, 9 e 10 (`ADR-002`, `TP-RVW-010`, `TP-RVW-015`, `TP-RVW-017`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/db/schema/security.ts`, `src/lib/security/rate-limit.ts`, `src/modules/admin/`, `src/app/(admin)/admin/dashboard/`, `src/app/(admin)/admin/errors/`.
- **Dependências:** `FEAT-003`, `FEAT-005`, `FEAT-008`.
- **Recortes técnicos:** migration `rate_limit_buckets`, implementação `PostgresRateLimiter` com pruning lazy integrada aos endpoints/actions sensíveis, queries agregadas de indicadores comerciais/uso/qualidade (estritamente separando `grant_type = 'courtesy'` do faturamento), UI do dashboard admin e visualização/gestão de `platform_error_events` (retenção 30d), testes de integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-009/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** rajadas acima do limite nos endpoints sensíveis retornam `429` usando estado compartilhado no PostgreSQL (sem memória de processo) e registros vencidos são limpos automaticamente; painel admin exibe todos os indicadores da Seção 12.2 do PRD com cortesia 100% isolada do faturamento bruto/vendas pagas/ticket médio e lista falhas gravadas em `platform_error_events` + alertas de duplicata/amostra/trava.
- **Testes esperados / Rollback:** integração de `PostgresRateLimiter` (estouro `429`, reset de janela, pruning) e de precisão dos KPIs (verificando isolamento de cortesia e exibição de `platform_error_events`); rollback via commit/migration.
- **Riscos, bloqueios e pendências:** nenhum bloqueio técnico.
- **Status:** `planejado`

### `FEAT-010` — Infraestrutura de Produção (`ADR-004`), Adaptadores Cloud, Backup/Restore e Homologação Única
- **ID:** `FEAT-010` | **Tipo:** Feature de infraestrutura / lançamento | **Trilha:** `completa` | **Incremento:** `INC-004` | **Classificação:** `necessário` (gate final para liberação externa única `DEC-26`)
- **Objetivo e justificativa:** fechar formalmente a **`ADR-004`** (Railway vs. Vercel Pro vs. VPS), implementar adaptadores cloud de produção (`S3CompatibleStorageProvider` para Cloudflare R2 e `ResendEmailProvider` com SPF/DKIM/DMARC), configurar deploy HTTPS + domínio próprio + monitoramento externo de `/api/health`, ativar **backup automático diário do PostgreSQL** com **ensaio real documentado de restauração (`RPO <= 24h`, `RTO <= 4h`)**, executar auditoria **Lighthouse Mobile 4G** (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`), homologar ponta a ponta Pix + Cartão + estorno no Mercado Pago e carregar/revisar o acervo inicial de Itaberaí – GO para abrir o MVP aos primeiros testadores e vendas.
- **Requisitos do PRD atendidos:** `RNF01`–`RNF06`, `DEC-25`, `DEC-26`, Critério 10 da Seção 18, dependências `D01`–`D06`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.2, 11, 12, 13, 15, 16 e 18 (`ADR-004`, `LAC-OP-02`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/storage/s3-adapter.ts`, `src/lib/email/resend-adapter.ts`, `Dockerfile` / configuração de deploy, `.github/workflows/`, `docs/architecture/ADR-004.md`.
- **Dependências:** `FEAT-008`, `FEAT-009`, `FEAT-011`, decisão humana `ADR-004` e dependências externas `D01`–`D06`.
- **Recortes técnicos:** adaptadores R2 e Resend, artefatos de deploy/CD com `drizzle-kit migrate` seguro, DNS/HTTPS/SPF-DKIM-DMARC, rotina e teste real de restore de backup, auditoria Lighthouse 4G, homologação Mercado Pago (Pix + Cartão + estorno) e checklist de abertura comercial.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-010/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (provisionamento produtivo, segurança DNS/TLS/segredos, backup/restore real e plano de rollback).
- **Critérios macro de aceite:** app em HTTPS com domínio próprio e `/api/health` monitorado externamente (`>= 99,5%` alvo); imagens via R2 (chaves UUIDv4) e e-mails reais (verificação, troca, reset, recibo) entregues via Resend; backup automático diário configurado e **ensaio real de restauração concluído em `<= 4h`**; Lighthouse Mobile 4G dentro das metas (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`); transações reais de teste no Mercado Pago (Pix + Cartão + estorno com revogação automática) comprovadas; preparatórios iniciais de Itaberaí – GO revisados e validados ponta a ponta.
- **Testes esperados / Rollback:** smoke tests pós-deploy, teste real de restore de backup, auditoria Lighthouse 4G, validação real de Pix + Cartão + estorno; rollback via reversão de release/container + desativação emergencial de checkout + restore de snapshot.
- **Riscos, bloqueios e pendências:** depende da decisão humana da `ADR-004` e fechamento externo de `D01`–`D06` (enquadramento fiscal, conta comercial Mercado Pago, textos legais, canais WhatsApp/e-mail e acervo revisado).
- **Status:** `bloqueado` *(bloqueio intencional de produção até concluir `INC-001`–`INC-003`, `ADR-004` e `D01`–`D06`; não bloqueia nenhum incremento anterior)*

---

## 8. Componentes e recortes por repositório/módulo

Em `single-repo`, toda implementação ocorre no repositório `app` (`.`) com documentação canônica em `docs/`:

| Módulo interno (`src/`) | Responsabilidade | Itens que o alteram |
|---|---|---|
| `src/lib/db`, `src/lib/logger`, `src/lib/storage`, `src/lib/email` | PostgreSQL/Drizzle, logs mascarados, `platform_error_events`, mídia local/R2 e e-mail local/Resend | `FND-001`, `FND-002`, `FEAT-010` |
| `src/modules/auth` + `src/app/(auth)` + `src/app/(candidate)/conta` | Better Auth (sem `cookieCache`), verificação/troca de e-mail, sessão única + notices, LGPD | `FND-003`, `FEAT-003` |
| `src/modules/catalog` + `src/app/(public)` | Bancas, concursos Pré-Edital, cargos/pesos, elegibilidade `ADR-003`, amostras, vitrine SEO/OG | `FEAT-001`, `FEAT-007` |
| `src/modules/questions` + `src/lib/security/markdown.ts` | Acervo compartilhado (4/5 + Certo/Errado), JSON/CSV, ciclo editorial, revisões, takedown, reportes, avaliações | `FEAT-002`, `FEAT-004` |
| `src/modules/study` + `src/app/(candidate)/{estudar,simulados,desempenho}` | Demo 5 questões, Modo Estudo, 3 formatos de Simulado, `reconcileExpiredAttempts`, histórico congelado, desempenho/regras | `FEAT-007`, `FEAT-004`, `FEAT-005` |
| `src/modules/review` + `src/app/(candidate)/revisao` | RF08 completo: favoritas, Caderno de Erradas e listas pessoais | `FEAT-011` |
| `src/modules/billing` + `src/lib/payments` | `access_grants` (cortesia/pago/troca Pré-Edital), Mercado Pago Pix+Cartão SAQ-A, webhooks, estorno duplicata, recibos | `FEAT-003`, `FEAT-008` |
| `src/lib/security/rate-limit.ts` + `src/modules/admin` + `src/app/(admin)/admin` | `PostgresRateLimiter`, backoffice, auditoria `audit_logs`, KPIs comerciais/uso/qualidade e erros | `FEAT-001`–`FEAT-005`, `FEAT-008`, `FEAT-009` |

---

## 9. Dependências e caminho crítico

### Matriz de dependências
| Item | Depende de | Desbloqueia |
|---|---|---|
| `FND-001` | Arquitetura aprovada *(Design Tokens do Paper recomendados antes)* | `FND-002` |
| `FND-002` | `FND-001` | `FND-003` |
| `FND-003` | `FND-002` | `FEAT-001`, `FEAT-003` |
| `FEAT-001` | `FND-003` | `FEAT-002`, `FEAT-003`, `FEAT-007` |
| `FEAT-002` | `FEAT-001` | `FEAT-004`, `FEAT-007` |
| `FEAT-003` | `FEAT-001` | `FEAT-004`, `FEAT-008`, `FEAT-009` |
| `FEAT-007` | `FEAT-001`, `FEAT-002` | `FEAT-008` |
| `FEAT-004` | `FEAT-002`, `FEAT-003` | `FEAT-005`, `FEAT-011` |
| `FEAT-005` | `FEAT-004` | `FEAT-011`, `FEAT-009` |
| `FEAT-011` | `FEAT-004`, `FEAT-005` | `FEAT-010` |
| `FEAT-008` | `FEAT-003`, `FEAT-007` | `FEAT-009`, `FEAT-010` |
| `FEAT-009` | `FEAT-003`, `FEAT-005`, `FEAT-008` | `FEAT-010` |
| `FEAT-010` | `FEAT-008`, `FEAT-009`, `FEAT-011`, `ADR-004`, `D01`–`D06` | Liberação externa única do MVP (`DEC-26`) |

### Caminho crítico
- **Caminho crítico principal do MVP:**
  `FND-001 → FND-002 → FND-003 → FEAT-001 → FEAT-002 → FEAT-004 → FEAT-005 → FEAT-009 → FEAT-010`
- **Trilhas paralelizáveis sem bloqueio:**
  - `FEAT-003` pode avançar em paralelo a `FEAT-002` (logo após `FEAT-001`);
  - `FEAT-007` pode avançar em paralelo a `FEAT-004` (logo após `FEAT-002`);
  - `FEAT-008` pode avançar em paralelo a `FEAT-005`/`FEAT-011` (assim que `FEAT-003` e `FEAT-007` fecharem).

---

## 10. Infraestrutura e provisionamentos

- **`INC-000`, `INC-001` e `INC-002`:** 100% local (Docker `postgres:16` já instalado + disco local + `ConsoleEmailAdapter` + `PostgresRateLimiter`), sem nenhum custo de nuvem.
- **`INC-003` (`FEAT-008`):** `MockPaymentAdapter` no CI/local + conta **Sandbox do Mercado Pago** para homologação de webhooks Pix/Cartão/estorno.
- **`INC-004` (`FEAT-010` — `ADR-004`):** hospedagem comercial (Railway, Vercel Pro ou VPS), PostgreSQL 16 gerenciado/produção com backup automático diário, Cloudflare R2 (ou S3), Resend com domínio próprio (SPF/DKIM/DMARC), HTTPS, monitor externo de `/api/health` e credenciais comerciais do Mercado Pago (`D03`/`D04`).

---

## 11. Identidade e segurança aplicadas

- **Identidade (`FND-003`, `FEAT-003`):** Better Auth sobre PostgreSQL com `session.cookieCache` desabilitado, `requireEmailVerification: true`, troca de e-mail verificada, `role`/`status` `input: false`, `scripts/seed-admin.ts`, 1 sessão simultânea + `revoked_session_notices` (cookie assinado + `__Secure-` + pruning), suspensão imediata e anonimização LGPD.
- **Autorização (`FND-003`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-011`):** RBAC (`admin` vs `candidate`) + ABAC server-side (`requireActivePositionAccess`).
- **Segurança de conteúdo e mídia (`FND-002`, `FEAT-002`, `FEAT-004`, `FEAT-005`, `FEAT-007`):** anti-Path Traversal + *magic bytes* + UUIDv4 CDN, Markdown sanitizado, projeção estrita `QuestionForSolvingDTO` sem gabarito e isolamento da amostra de 5 questões.
- **Segurança financeira e anti-abuso (`FEAT-008`, `FEAT-009`):** Mercado Pago SAQ-A (zero PAN/CVV no servidor), HMAC + `webhook_events` com *allowlist* anti-PII + `fetchPaymentStatus`, `pg_advisory_xact_lock` em checkout e webhook, estorno externo fora de transação e `PostgresRateLimiter` (com pruning lazy).

---

## 12. Contratos e coordenação

- **Portas (`src/lib/*`):** `StorageProvider` e `EmailProvider` criados em `FND-002` (adaptadores cloud só em `FEAT-010`); `PaymentProvider` criado apenas na entrada de `FEAT-008` (`TP-RVW-007`); `RateLimiter` (`PostgresRateLimiter`) criado em `FEAT-009`.
- **Serviço de elegibilidade (`getEligibleQuestionsQuery`):** contrato único definido em `FEAT-001` e consumido por `FEAT-002` (contagem/alertas), `FEAT-004` (Modo Estudo), `FEAT-005` (Simulados) e `FEAT-007` (vitrine).
- **DTOs de resolução (`QuestionForSolvingDTO` vs `QuestionFeedbackDTO`):** definidos em `FEAT-007`/`FEAT-004` e reutilizados integralmente por `FEAT-005` e `FEAT-011`.
- **Reconciliação de simulados (`reconcileExpiredAttempts`):** definida em `FEAT-005` e consumida nos KPIs de `FEAT-009`.

---

## 13. Testes por incremento

*(Detalhamento de riscos `QRSK-###`, comandos `QCMD-###` e homologação `QHML-###` consolidado em `docs/testing/QUALITY_PLAN.md` no `/pda-quality`.)*

- **`INC-000`:** smoke Vitest, integração `/api/health`, `platform_error_events`, anti-Path Traversal/upload em `/api/media`, Better Auth (sem cache, `email_verified`, `role` travado, RBAC) e CI verde (`lint`, `typecheck`, integração com `postgres:16`, `next build` sem banco).
- **`INC-001`:** unitários de elegibilidade `ADR-003`, parser JSON/CSV e XSS; integração de trava de venda/alertas, índice único de gabarito, ciclo editorial, takedown, sessão única (dev + `__Secure-`), troca de e-mail, LGPD anti-PII, cortesia/suspensão, isolamento da demo 5 questões e `UNIQUE NULLS NOT DISTINCT`; E2E Playwright `360×800` da vitrine + demo.
- **`INC-002`:** unitários de recomendações e pontuação ponderada/simples; integração de sigilo de gabarito, reporte, avaliação 1–5, limite 1 simulado ativo, `reconcileExpiredAttempts`, histórico congelado com selos e RF08 completo (favoritas, erradas, listas pessoais); E2E Playwright `360×800` de estudo + simulado + revisão.
- **`INC-003`:** unitários de validade/adiamento e *allowlist* anti-PII; integração/contrato de `pg_advisory_xact_lock` (checkout + webhook), troca Pix↔Cartão, HMAC, idempotência, duplicata tardia + estorno fora da transação, revogação estorno/chargeback, troca Pré-Edital, `PostgresRateLimiter` (com pruning) e precisão de KPIs com cortesia isolada; E2E checkout simulado + Sandbox Mercado Pago.
- **`INC-004`:** smoke HTTPS pós-deploy, adaptadores R2/Resend reais, **ensaio real de restauração de backup (`RTO <= 4h`)**, auditoria **Lighthouse Mobile 4G** e teste real de Pix + Cartão + estorno no Mercado Pago.

---

## 14. Migração, rollout e rollback

- **Migração de dados legados:** `Não aplicável` (projeto greenfield).
- **Migração de schema:** migrations incrementais Drizzle aplicadas a cada feature; padrão *expand-and-contract* em produção.
- **Rollout (`DEC-26` — entrega única externa):** construção e validação interna por incremento (`INC-000` → `INC-003`) em ambiente local/homologação, culminando na **liberação externa única** após aprovação integral de `INC-004` (iniciando validação prática em modo Pré-Edital com testadoras de Itaberaí – GO e abrindo vendas comerciais após `D01`–`D06`).
- **Rollback:** em `INC-000`–`INC-003`, reversão via Git/migrations locais; em `INC-004` (produção), reversão de release/container + desativação emergencial de checkout + restauração de backup validado (`RPO <= 24h`, `RTO <= 4h`).

---

## 15. Cortes e controle de escopo

| Item / Capacidade | Classificação | Alocação / Motivo |
|---|---|---|
| Fundação local, Auth verificado + sessão única + LGPD, Catálogo/Elegibilidade, Questões JSON/CSV + ciclo editorial + takedown, Vitrine SEO + 5 grátis | `necessário` | `INC-000` + `INC-001` — base operacional e descoberta pública |
| Modo Estudo, 3 formatos de Simulado + histórico congelado, Revisão completa RF08, Desempenho/regras, Reporte e Avaliação 1–5 | `necessário` | `INC-002` — proposta de valor pedagógica completa do MVP (`DEC-01`–`DEC-05`) |
| Mercado Pago Pix + Cartão SAQ-A, validade Pré-Edital/adiamento, estorno/chargeback, troca Pré-Edital, `PostgresRateLimiter`, KPIs/erros | `necessário` | `INC-003` — monetização segura e governança operacional (`DEC-09`–`DEC-14`) |
| Infraestrutura produção (`ADR-004`), R2/Resend, HTTPS, backup/restore, Lighthouse 4G, carga Itaberaí | `necessário` (`bloqueado` até `INC-003` + `ADR-004`/`D01`–`D06`) | `INC-004` — gate obrigatório da entrega única externa (`DEC-26`) |
| Script CLI dedicado de IA (`FEAT-006` antiga) e recálculo retroativo Nível 2 | `removido` | Removidos por `DEC-23` (import direto JSON/CSV) e `DEC-19` (histórico congelado com selos) |
| Upload direto de PDF no painel, imagens nas alternativas, perfis `Editor`/`Suporte`, tickets internos, NFS-e automática, recomendações/análise avançadas com IA | `futuro` | Fase 2 — expansão regional de municípios de Goiás (`PRD.md` Seção 8.1 e 17) |
| Professor com IA, modo offline, ranking, gamificação, plano automático, notificações, combos/cupons, app nativo | `futuro` | Fase 3 — consolidação estadual/federal (`PRD.md` Seções 8.1, 8.3 e 17) |

---

## 16. Riscos, bloqueios e decisões pendentes

### Riscos principais do roadmap
- **Densidade do MVP sob entrega única externa (`DEC-26` / `PRD-RVW-010`):** 10 features verticais densas até a liberação externa; mitigado por execução estritamente sequencial por incremento interno, sem abrir novas features em paralelo descontrolado, e mantendo visibilidade de prazo frente ao edital de Itaberaí – GO.
- **Acervo inicial revisado (`D02`):** a prontidão de venda pública depende de atingir o mínimo configurável (ref. 100 questões válidas cobrindo todas as disciplinas por cargo) com explicações próprias; mitigado permitindo iniciar a carga em JSON/CSV logo após concluir `FEAT-002` (`INC-001`), em paralelo à construção de `INC-002`/`INC-003`.
- **Dependências comerciais/legais externas (`D01`, `D03`–`D06`):** enquadramento contábil/fiscal, credenciais produtivas do Mercado Pago, textos legais e canais WhatsApp/e-mail podem atrasar `INC-004` se deixados para a última semana; iniciar tratativa paralela já durante `INC-002`.

### Decisões pendentes (nenhuma bloqueia `INC-000`–`INC-003`)
1. **Antes do `INC-000` (opcional mas recomendado):** aprovar o Design Brief e criar Design Tokens + telas-chave no Paper (`apple-design`) para alimentar `FND-001`.
2. **Antes de `INC-004` (`FEAT-010`):** fechar `ADR-004` (Railway vs. Vercel Pro vs. VPS + domínio) e concluir `D01`–`D06`.
3. **Após `INC-000`:** atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` com stack confirmada e comandos reais e rodar `/pda-bootstrap`.

---

## 17. Artefatos e prontidão por feature

### Matriz de rastreabilidade PRD v3.0 → Features
| Requisito / Regra do PRD v3.0 | Itens responsáveis |
|---|---|
| `RF01` + `RN11` + `RN12` (`DEC-21`, `DEC-22`, `DEC-24` — conta verificada, sessão única, troca e-mail, LGPD, Minhas Compras) | `FND-003`, `FEAT-003`, `FEAT-008` |
| `RF02` + `RF03` + `RN06` (`DEC-06`, `DEC-08`, `DEC-13`, `DEC-17`, `DEC-25` — catálogo, pesos, Pré-Edital, SEO/OG, 5 grátis, trava venda) | `FEAT-001`, `FEAT-007` |
| `RF04` + `RN01`–`RN05` (`DEC-09`–`DEC-13` — Pix + Cartão SAQ-A, recompra bloqueada, webhooks, validade/adiamento, estorno/chargeback, troca Pré-Edital) | `FEAT-008` |
| `RF05` + `RN07` + `RN08` + `RN10` (`DEC-15`, `DEC-16`, `DEC-20`, `DEC-23` — banco compartilhado, 4/5 + Certo/Errado, JSON/CSV, ciclo editorial, takedown) | `FEAT-001`, `FEAT-002` |
| `RF06` + `RN09` (`DEC-01`, `DEC-02`, `DEC-17`, `DEC-18`, `DEC-19` — Modo Estudo, 3 formatos de Simulado, sigilo, cronômetro, histórico congelado com selos) | `FEAT-004`, `FEAT-005` |
| `RF07` (`DEC-04`, `DEC-05` — desempenho, evolução temporal, recomendações por regras, reporte de erro e avaliação 1–5 estrelas) | `FEAT-004`, `FEAT-005` |
| `RF08` (`DEC-03` — Revisão completa: favoritas, Caderno de Erradas e listas pessoais) | `FEAT-011` |
| `RF10` + Seção 12.2 (`DEC-14`, `DEC-22`, `DEC-23` — painel admin completo, cortesia auditada isolada do faturamento, KPIs e erros) | `FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-008`, `FEAT-009` |
| `RNF01`–`RNF06` (`DEC-07`, `DEC-25` — mobile ≥ 360px instalável, 4G, segurança, rate limiting, backups diários/restore, LGPD/CDC) | `FND-001`, `FND-002`, `FEAT-003`, `FEAT-007`, `FEAT-009`, `FEAT-010` |

### Matriz de artefatos e prontidão por item
| ID | Incremento | Trilha | `FEATURE_SPEC.md` | `IMPLEMENTATION_PLAN.md` | Diretório canônico | Prontidão |
|---|---|---|---|---|---|---|
| `FND-001`..`003` | `INC-000` | `média` | Dispensável | Dispensável | `docs/planning/TASK_BREAKDOWN.md` (`TASK-INC0-*`) | Pronto para `/pda-increment-zero` |
| `FEAT-001` | `INC-001` | `média` | Obrigatória | Recomendado | `docs/features/FEAT-001/` | Aguarda `INC-000` |
| `FEAT-002` | `INC-001` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-002/` | Aguarda `FEAT-001` |
| `FEAT-003` | `INC-001` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-003/` | Aguarda `FEAT-001` |
| `FEAT-007` | `INC-001` | `média` | Obrigatória | Dispensável | `docs/features/FEAT-007/` | Aguarda `FEAT-001`, `FEAT-002` |
| `FEAT-004` | `INC-002` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-004/` | Aguarda `FEAT-002`, `FEAT-003` |
| `FEAT-005` | `INC-002` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-005/` | Aguarda `FEAT-004` |
| `FEAT-011` | `INC-002` | `média` | Obrigatória | Dispensável | `docs/features/FEAT-011/` | Aguarda `FEAT-004`, `FEAT-005` |
| `FEAT-008` | `INC-003` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-008/` | Aguarda `FEAT-003`, `FEAT-007` |
| `FEAT-009` | `INC-003` | `média` | Obrigatória | Dispensável | `docs/features/FEAT-009/` | Aguarda `FEAT-003`, `FEAT-005`, `FEAT-008` |
| `FEAT-010` | `INC-004` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-010/` | Bloqueado até `INC-003` + `ADR-004`/`D01`–`D06` |
| `FEAT-012` | `Pré-MVP (Validação)` | `média` | Obrigatória | Obrigatório | `docs/features/FEAT-012/` | Pronta para execução (`TASK-INC0-001` concluída; validação Fake Door · Lista VIP sem banco) |

> **Adendo `FEAT-012` (2026-12-29):** Feature enxuta de validação de demanda regional (Landing Page Prefeituras de Goiás · Lista VIP / Fake Door sem cobrança e sem dependência de PostgreSQL/Auth), inserida sobre `TASK-INC0-001` por decisão do dono do produto para validar interesse real antes de investir no restante de `INC-000`–`INC-004`, mantendo intacto o roadmap `FEAT-001`–`FEAT-011`.

---

## 18. Critérios para detalhamento e conclusão dos incrementos

- **Critério para detalhar uma feature (`$pda-prepare`):** dependências diretas concluídas (ou contrato estável), `FEATURE_SPEC.md` criada em `docs/features/<FEAT-ID>/` (referenciando telas aprovadas no Paper quando aplicável), `IMPLEMENTATION_PLAN.md` criado quando obrigatório e decomposição em tarefas `TASK-FEAT###-###` em `docs/features/<FEAT-ID>/TASK_BREAKDOWN.md`.
- **Conclusão de `INC-000`:** todas as `TASK-INC0-###` validadas (`$pda-validate`), Docker Postgres + migrations + `/api/health` (`200 OK`), Better Auth seguro (sem `cookieCache`), anti-Path Traversal e CI verde com `postgres:16` e build sem banco.
- **Conclusão de `INC-001`:** `FEAT-001`, `FEAT-002`, `FEAT-003` e `FEAT-007` validadas — catálogo/elegibilidade, importação JSON/CSV + ciclo editorial + takedown, conta verificada/sessão única/LGPD/cortesia e vitrine SEO + 5 questões grátis operando em 360px.
- **Conclusão de `INC-002`:** `FEAT-004`, `FEAT-005` e `FEAT-011` validadas — Modo Estudo, 3 formatos de Simulado com `reconcileExpiredAttempts` e histórico congelado com selos, Revisão completa RF08, desempenho/regras, reporte e avaliação 1–5 estrelas.
- **Conclusão de `INC-003`:** `FEAT-008` e `FEAT-009` validadas — ciclo completo Mercado Pago Pix + Cartão (troca na mesma `order`, webhook tardio com estorno externo, validade Pré-Edital/adiamento, revogação estorno/chargeback), `PostgresRateLimiter` e painel completo de KPIs/erros.
- **Conclusão de `INC-004` (Gate de Lançamento Único):** `FEAT-010` validada com `ADR-004` fechada, `D01`–`D06` prontas, backup diário + restore comprovado (`RTO <= 4h`), Lighthouse 4G aprovado, homologação real de Pix + Cartão + estorno e acervo inicial de Itaberaí – GO revisado.

---

## 19. Próximas ações

1. Executar **`/pda-quality` (P-08)** para reemitir `docs/testing/QUALITY_PLAN.md` alinhado aos incrementos `INC-000`–`INC-004` e às 10 features deste Development Plan v2.0.
2. Criar o **Design System e as telas-chave no Paper (`apple-design`)** em um novo chat dedicado, lendo `PRD.md` v3.0, `TECHNICAL_PLAN.md` v2.1 e este `DEVELOPMENT_PLAN.md` v2.0 (para alimentar `FND-001` e os `/pda-prepare` futuros).
3. Executar **`/pda-increment-zero`** para reemitir `docs/planning/TASK_BREAKDOWN.md` com as tarefas executáveis `TASK-INC0-###` e inicializar `docs/implementation/PROJECT_STATE.md`.
4. Executar e validar `INC-000` (`/pda-run` + `/pda-validate`), atualizar `docs/inputs/ARCHITECTURE_STANDARDS.md` e rodar `/pda-bootstrap` antes de iniciar `/pda-prepare FEAT-001`.
