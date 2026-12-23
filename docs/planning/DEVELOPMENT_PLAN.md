# Development Plan — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `pda: "."`, `app: "."`)
- **Status:** Planejado (pronto para `pda:quality` e, após confirmação humana, `pda:increment-zero`)
- **Versão:** 1.0
- **Data:** 2026-12-23
- **Fontes lidas:**
  - `docs/product/PRD.md` (v1.0, 2026-12-22) — requisitos, regras de negócio, jornadas e critérios de aceite.
  - `docs/architecture/TECHNICAL_PLAN.md` (v1.0, 2026-12-23) — arquitetura modular, stack recomendada, modelo lógico e fatiamento 1A → 1B → 1C.
  - `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (2026-12-23) — gate P-04 concluído como `aprovado com ressalvas` (`TP-RVW-001` a `TP-RVW-008`, 0 bloqueios).
  - `docs/product/PRD_REVIEW.md` (2026-12-22) — gate P-02 concluído como `aprovado com ressalvas`.
- **Estado atual do projeto:** Documentação de produto e arquitetura concluída; nenhum código-fonte ou `PROJECT_STATE.md` criado ainda (`pre-codebase`).
- **Nível de confiança:** Alto para `INC-000` e `INC-001` (Bloco 1A — escopo local claro e autocontido); médio-alto para `INC-002` (Bloco 1B — depende de credenciais/regras do Mercado Pago); condicionado à decisão humana de topologia (`ADR-004`) para `INC-003` (Bloco 1C — produção).

---

## 1. Sumário executivo

Este Development Plan organiza a construção do **Aprova Concursos** em **4 incrementos verticais e validáveis** (`INC-000` a `INC-003`), contendo **3 fundações de planejamento (`FND-001` a `FND-003`)** e **10 features verticais (`FEAT-001` a `FEAT-010`)**, projetados para colocar usuários reais estudando o mais rápido possível sem bloquear o desenvolvimento pela escolha da hospedagem de produção:

1. **`INC-000` (Fundação Local):** estrutura mínima Next.js + PostgreSQL local + Drizzle + Better Auth + storage/e-mail locais + testes/CI.
2. **`INC-001` (Bloco 1A — Estudo, Curadoria e Acesso Cortesia):** menor incremento validável com usuários reais (modo pré-edital, cadastro/importação JSON de questões, acesso cortesia, Modo Estudo, Modo Simulado e Painel de Desempenho).
3. **`INC-002` (Bloco 1B — Vitrine Pública, Degustação e Vendas Pix):** páginas públicas SEO/Open Graph, 5 questões grátis sem login, pagamento único de R$ 19,90 via Pix (Mercado Pago) com webhooks seguros, limite de sessões simultâneas e conformidade LGPD.
4. **`INC-003` (Bloco 1C — Infraestrutura e Deploy em Produção):** fechamento da topologia de produção (`ADR-004`), adaptadores cloud, HTTPS, backups/restore testados, monitoramento e homologação comercial ponta a ponta.

> **Nota sobre IDs canônicos:** `INC-*` e `FND-*` organizam o roadmap e **nunca** são argumentos executáveis de `$pda-run`. Na decomposição futura (`$pda-increment-zero` e `$pda-prepare`), toda tarefa executável compatível com `$pda-run` (P-15) receberá obrigatoriamente ID no formato `TASK-*` (`TASK-INC0-###` ou `TASK-FEAT###-###`).

---

## 2. Estratégia geral

- **Entrega vertical orientada a valor real:** cada `FEAT-###` entrega banco/domínio, serviços/ações, interface mobile-first e validação integrada para um fluxo completo — sem criar features separadas apenas por camada técnica (backend vs. frontend).
- **Validação prática antes de complexidade comercial:** `INC-001` viabiliza uso real imediato com acesso cortesia (validando legibilidade mobile, qualidade das questões e simulados) antes de introduzir integração financeira externa em `INC-002`.
- **Infraestrutura de produção desacoplada (`INC-003`):** todo o código até `INC-002` usa interfaces plugáveis (`StorageProvider`, `EmailProvider`, `PaymentProvider`) e roda 100% localmente, preservando liberdade total para escolher entre VPS + Neon + R2, 100% VPS ou PaaS gerenciada ao final.
- **Incorporação preventiva das ressalvas de arquitetura (`P-04`):** `TP-RVW-001` (anti-Path Traversal em mídia), `TP-RVW-002` (`attempt_questions` e `position_sample_questions`), `TP-RVW-003` (aviso de sessão revogada), `TP-RVW-004` (proteção contra corrida no Pix), `TP-RVW-006` (CI seguro sem banco e Lighthouse 4G), `TP-RVW-007` (`INC-000` sem antecipar `PaymentProvider`) e `TP-RVW-008` (índice único parcial de alternativa correta) estão alocados diretamente nas features correspondentes.

---

## 3. Princípios e restrições

- **Repositório único (`single-repo`):** papel lógico `app` (`.`) para código e `pda` (`.`) para `docs/`; cada feature armazena seus artefatos exclusivamente em `docs/features/<FEAT-ID>/`.
- **Escopo estritamente alinhado ao PRD aprovado:** combos, cupons, cartão de crédito, login social, favoritas/listas, filtro dedicado por prova anterior, Certo/Errado, avaliações, modo offline e tutoria de IA ao vivo permanecem fora destes incrementos (`futuro`).
- **Segurança por padrão:** autorização server-side obrigatória (`requireActivePositionAccess` e guard `admin`), gabarito jamais exposto antes da resposta/finalização (`RN08`) e segredos fora do Git.
- **Sem sobre-engenharia prematura:** sem microserviços, sem Redis/filas no MVP, apenas 2 perfis ativos inicialmente (`student` e `admin`, extensível a `reviewer`) e IA restrita ao script CLI local offline (`FEAT-006`).
- **Gate de exposição pública:** nenhuma exposição à internet com pagamentos reais antes da conclusão de `INC-003` (`FEAT-010`).

---

## 4. Estado atual

- **Concluído:** `.pda-workspace.yaml`, `docs/inputs/ARCHITECTURE_STANDARDS.md`, `docs/inputs/prd.md`, `docs/product/PRD.md`, `docs/product/PRD_REVIEW.md`, `docs/architecture/TECHNICAL_PLAN.md` e `docs/architecture/TECHNICAL_PLAN_REVIEW.md`.
- **Pendente no fluxo PDA:** `docs/testing/QUALITY_PLAN.md` (próximo passo imediato P-08), decomposição do Incremento 0 (`$pda-increment-zero`) e inicialização de `docs/implementation/PROJECT_STATE.md`.
- **Codebase:** ainda não iniciado (nenhum `package.json`, schema ou código-fonte existente).

---

## 5. Incremento 0 (`INC-000` — Fundação Local)

Contém **exclusivamente** as fundações indispensáveis para executar `INC-001` localmente (respeitando `TP-RVW-007`: sem `PaymentProvider` nem rate limiter comercial nesta etapa).

### `FND-001` — Scaffold da Aplicação, Estrutura Modular e Harness de Qualidade
- **ID:** `FND-001` | **Tipo:** Fundação de planejamento (não executável diretamente via `$pda-run`; será decomposta em `TASK-INC0-###`) | **Trilha:** `média` | **Incremento:** `INC-000`
- **Objetivo e justificativa:** inicializar Next.js (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui, estrutura de módulos `src/modules/*` e `src/lib/*`, logger estruturado, scripts de lint/typecheck/build/Vitest e workflow de CI mínimo seguro sem banco (`TP-RVW-006`).
- **PRD / Arquitetura:** base para `RNF01`–`RNF05`; `TECHNICAL_PLAN.md` Seções 4, 5, 13 e `TP-RVW-006`/`TP-RVW-007`.
- **Alvo / Módulos afetados:** repositório `app` (`.`) — raiz de configuração, `src/app/`, `src/components/`, `src/lib/logger/`, `.github/workflows/`.
- **Dependências:** confirmação humana da stack base recomendada (`TECHNICAL_PLAN.md` Seção 19.2, item 1).
- **Recortes técnicos:** configuração de projeto, UI base mobile-first, harness de testes unitários e CI básico.
- **Artefatos de feature:** `Feature Spec`: `dispensável`; `IMPLEMENTATION_PLAN`: `dispensável` (decomposto diretamente via `$pda-increment-zero` em `TASK-INC0-###`).
- **Risco reduzido:** elimina risco de estrutura desorganizada e garante validação automatizada (`lint`, `typecheck`, `test`, `build`) desde o primeiro commit de código.
- **Menor resultado aceitável / Critérios macro de aceite:** app Next.js inicia localmente, exibe página inicial mínima responsiva (360px+), e `lint`, `typecheck`, `vitest` e `next build` (sem exigir `DATABASE_URL`) passam com sucesso.
- **Testes esperados / Rollback:** teste smoke unitário Vitest + execução de CI; rollback via reversão de commit.
- **Riscos, bloqueios e pendências:** depende de confirmação da stack local.
- **Status:** `planejado` (`necessário`)

### `FND-002` — Banco PostgreSQL Local, Drizzle ORM, Healthcheck e Portas Locais de Mídia/E-mail
- **ID:** `FND-002` | **Tipo:** Fundação de planejamento | **Trilha:** `média` | **Incremento:** `INC-000`
- **Objetivo e justificativa:** configurar ambiente PostgreSQL local (`docker-compose.yml` ou conexão nativa configurável via `.env.example`), Drizzle ORM com fluxo de migrations, endpoint `/api/health`, `ConsoleEmailProvider` e `LocalDiskStorageProvider` + `GET /api/media/[...key]` protegido contra Path Traversal (`TP-RVW-001`).
- **PRD / Arquitetura:** base para persistência, mídia de enunciados e `RNF03`/`RNF04`; `TECHNICAL_PLAN.md` Seções 6, 8, 12 e `TP-RVW-001`/`TP-RVW-006`.
- **Alvo / Módulos afetados:** repositório `app` (`.`) — `docker-compose.yml`, `drizzle.config.ts`, `src/lib/db/`, `src/lib/storage/`, `src/lib/email/`, `src/app/api/health/`, `src/app/api/media/`.
- **Dependências:** `FND-001` e verificação de Docker/PostgreSQL na máquina local (`TP-RVW-006`).
- **Recortes técnicos:** persistência/migrations, contratos `StorageProvider`/`EmailProvider`, Route Handlers `/api/health` e `/api/media`, testes de segurança anti-Path Traversal.
- **Artefatos de feature:** `Feature Spec`: `dispensável`; `IMPLEMENTATION_PLAN`: `dispensável` (decomposto em `TASK-INC0-###`).
- **Risco reduzido:** garante portabilidade futura de banco/storage/e-mail e elimina vulnerabilidade de leitura arbitrária de arquivos desde o dia 1.
- **Menor resultado aceitável / Critérios macro de aceite:** banco local sobe e aplica migration inicial com Drizzle; `/api/health` responde `200 OK` verificando conexão SQL; upload/leitura local funciona e tentativas de Path Traversal (`../`) são rejeitadas com `400/403` em teste automatizado.
- **Testes esperados / Rollback:** testes de integração de `/api/health` e testes de segurança de `LocalDiskStorageProvider`/`/api/media`; rollback via reversão de migration/commit.
- **Riscos, bloqueios e pendências:** confirmar disponibilidade de Docker Desktop ou PostgreSQL local no Windows.
- **Status:** `planejado` (`necessário`)

### `FND-003` — Autenticação Base (Better Auth), Perfis e Guards de Servidor
- **ID:** `FND-003` | **Tipo:** Fundação de planejamento | **Trilha:** `média` | **Incremento:** `INC-000`
- **Objetivo e justificativa:** configurar Better Auth sobre Drizzle/PostgreSQL com cadastro, login, logout, recuperação de senha via `ConsoleEmailProvider`, papéis `student`/`admin` (campo extensível a `reviewer`), tabelas `users`/`sessions`/`accounts`/`verifications`, helpers server-side `requireAuth` e `requireAdmin`, e seed de primeiro administrador local.
- **PRD / Arquitetura:** `RF01`, `RNF03`; `TECHNICAL_PLAN.md` Seção 7.
- **Alvo / Módulos afetados:** repositório `app` (`.`) — `src/modules/auth/`, `src/app/(auth)/`, `src/app/api/auth/[...all]/`, `src/lib/db/schema/auth.ts`.
- **Dependências:** `FND-002`.
- **Recortes técnicos:** schema/migrations auth, configuração Better Auth + guards server-side, telas mobile-first de login/cadastro/recuperação, testes de integração de autenticação e RBAC.
- **Artefatos de feature:** `Feature Spec`: `dispensável`; `IMPLEMENTATION_PLAN`: `dispensável` (decomposto em `TASK-INC0-###`).
- **Risco reduzido:** assegura controle real de identidade e proteção das rotas `/admin` no servidor antes de qualquer feature de negócio.
- **Menor resultado aceitável / Critérios macro de aceite:** usuário cria conta, faz login/logout, recebe link de recuperação no console local e altera senha; rotas `/admin` bloqueiam anônimos e `student` com `401/403` e permitem `admin`.
- **Testes esperados / Rollback:** testes de integração cobrindo credencial inválida, acesso sem sessão, `student` bloqueado em `/admin` e `admin` autorizado; rollback via migration/commit.
- **Riscos, bloqueios e pendências:** nenhum bloqueio além da confirmação da stack.
- **Status:** `planejado` (`necessário`)

---

## 6. Mapa e sequência de incrementos

| Incremento | Bloco / Foco | Conteúdo | Valor validável entregue |
|---|---|---|---|
| **`INC-000`** | Fundação Local | `FND-001`, `FND-002`, `FND-003` | Ambiente local rodando com banco, migrations, storage/e-mail locais, auth/RBAC e testes base. |
| **`INC-001`** | **Bloco 1A — Estudo, Curadoria e Cortesia** | `FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-006` | Primeiros candidatos reais estudando no celular com acesso cortesia (pré-edital Itaberaí), banco populado via JSON/CLI, Modo Estudo, Modo Simulado e painel de desempenho. |
| **`INC-002`** | **Bloco 1B — Vitrine, Degustação e Pix** | `FEAT-007`, `FEAT-008`, `FEAT-009` | Plataforma comercialmente pronta em ambiente local/homologação: SEO, 5 questões grátis sem login, Pix R$ 19,90 (Mercado Pago) com webhooks seguros, limite de sessões e LGPD. |
| **`INC-003`** | **Bloco 1C — Infraestrutura e Produção** | `FEAT-010` | Decisão definitiva da hospedagem (`ADR-004`), deploy HTTPS, adaptadores cloud (storage/e-mail), backup/restore testados, monitoramento e homologação comercial com Pix real. |

---

## 7. Catálogo de features (`FEAT-###`)

### `FEAT-001` — Catálogo Administrativo de Bancas, Concursos (Pré-Edital) e Matriz de Cargos
- **ID:** `FEAT-001` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** permitir ao administrador cadastrar e manter bancas, concursos (com suporte ao estado `pre_edital` e `exam_date` opcional), cargos, disciplinas, assuntos e a matriz do edital (`position_subjects` com nº de questões e pesos; `position_topics`).
- **Requisitos do PRD atendidos:** `RF02` (dados do concurso), `RF08` (concursos, bancas, cargos e matriz), `RN09`, `CONF-01`/`PRD-RVW-004`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seção 6.1 (`exam_boards`, `contests`, `positions`, `subjects`, `topics`, `position_subjects`, `position_topics`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/catalog/`, `src/lib/db/schema/catalog.ts`, `src/app/(admin)/admin/catalog/`.
- **Dependências:** `INC-000` (`FND-003`).
- **Recortes técnicos:** migrations/repositórios `catalog`, Server Actions validadas por Zod, interface administrativa de cadastro/edição da matriz, testes unitários e de integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-001/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** admin cadastra banca, concurso em modo `pre_edital` (sem data de prova obrigatória), cargos com escolaridade/preço/duração e matriz de disciplinas com quantidade e pesos; todas as operações respeitam guard `admin` e validações de unicidade de slug.
- **Testes esperados / Rollback:** testes de integração de CRUD/permissão e validação de pesos/slugs; rollback via migration.
- **Riscos, bloqueios e pendências:** confirmar lista inicial de cargos/disciplinas prováveis de Itaberaí para seed/dados reais (não bloqueia desenvolvimento).
- **Status:** `planejado`

### `FEAT-002` — Acervo de Questões, Importador JSON, Curadoria Editorial e Versionamento Base
- **ID:** `FEAT-002` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** implementar o banco de questões compartilhado (4 ou 5 alternativas, Markdown sanitizado, texto-base compartilhado, imagem via `StorageProvider`), o motor de vínculo em 2 camadas + overrides, a seleção de 5 questões de degustação por cargo (`position_sample_questions`), o importador em lote JSON com pré-visualização de erros como `draft`, o gate humano de 6 critérios e o versionamento base (Nível 1 cosmético + Nível 3 arquivamento/anulação com histórico em `question_revisions`).
- **Requisitos do PRD atendidos:** `RF04`, `RF08` (gestão/importação/curadoria), `RN09`, `RN10` (Níveis 1 e 3), `RN11`, `RN12`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1, 8.3 e achados `TP-RVW-001`, `TP-RVW-002` (`position_sample_questions`), `TP-RVW-008` (índice único parcial `is_correct = true`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/questions/`, `src/lib/db/schema/questions.ts`, `src/lib/security/markdown.ts`, `src/app/(admin)/admin/questions/`.
- **Dependências:** `FEAT-001`.
- **Recortes técnicos:** migrations de questões/passagens/revisões/amostras + índice único de alternativa correta, motor puro de seleção por cargo em 2 camadas, importador JSON Zod, UI admin de edição/importação/aprovação/anulação, testes unitários/integração.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-002/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (múltiplas tabelas críticas, vínculo em 2 camadas, versionamento e sanitização/upload).
- **Critérios macro de aceite:** lote JSON válido é pré-visualizado e importado como `draft` (erros de schema apontados por item); apenas questões aprovadas nos 6 critérios com `reviewed_by`/`reviewed_at` viram `published`; motor de vínculo seleciona corretamente questões gerais + municipais + cargo + overrides; edição cosmética grava `question_revisions`; mudança substancial arquiva e cria nova versão; anulação retira de novos treinos; exatamente 1 alternativa correta garantida no banco.
- **Testes esperados / Rollback:** testes unitários do vínculo em 2 camadas, sanitização XSS e schema JSON; integração de importação, publicação, versionamento e índice único; rollback via migration.
- **Riscos, bloqueios e pendências:** confirmação da regra exata vs. hierárquica de escolaridade (default adotado: exata + override manual).
- **Status:** `planejado`

### `FEAT-003` — Gestão de Usuários e Acesso Cortesia por Cargo
- **ID:** `FEAT-003` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** disponibilizar o controle de direitos de acesso por cargo (`access_grants`), a gestão administrativa de usuários/concessão/revogação de **acesso cortesia** com trilha em `audit_logs`, a proteção central `requireActivePositionAccess` e a tela do aluno com seus preparatórios ativos e edição básica de perfil.
- **Requisitos do PRD atendidos:** `RF01` (perfil e consulta de acessos), `RF08` (acesso cortesia e gestão de usuários), `RN06`, `RNF03`, `PRD-RVW-001`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1 (`access_grants`, `audit_logs`) e 7 (ABAC server-side).
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/billing/` (submódulo de `access_grants`), `src/modules/admin/`, `src/app/(admin)/admin/users/`, `src/app/(student)/conta/`.
- **Dependências:** `FEAT-001`.
- **Recortes técnicos:** migrations `access_grants`/`audit_logs`, helper central `requireActivePositionAccess`, ações admin de cortesia/revogação/suspensão, UI admin e UI "Meus Preparatórios / Conta" do aluno, testes de autorização.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-003/`
- **`IMPLEMENTATION_PLAN`:** `recomendado` (núcleo de autorização ABAC reutilizado por todas as features pagas).
- **Critérios macro de aceite:** admin localiza usuário, concede acesso cortesia (livre ou com data de expiração manual) e pode revogar com motivo auditado em `audit_logs`; aluno autenticado vê apenas cargos com `access_grant` ativo; tentativas de acessar cargo sem grant ativo, expirado ou revogado são bloqueadas no servidor (`403`).
- **Testes esperados / Rollback:** testes de integração de `requireActivePositionAccess` (ativo pago/cortesia, ausente, expirado, revogado, usuário suspenso) e auditoria; rollback via migration.
- **Riscos, bloqueios e pendências:** regra de interação entre cortesia ativa e compra futura (`PRD-RVW-001`, revisada novamente em `FEAT-008`).
- **Status:** `planejado`

### `FEAT-004` — Modo Estudo, Reporte de Erros e Painel de Desempenho Individual
- **ID:** `FEAT-004` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** entregar o núcleo diário de estudo no celular: resolução de questões avulsas com filtros (disciplina, assunto, *"todas" / "não respondidas" / "somente que errei"*), retorno imediato de gabarito/explicações mantendo sigilo antes do envio (`RN08`), eliminação visual de alternativas, reporte de erro (`question_reports`) + fila simples no Admin e painel de desempenho destacando os 3 assuntos mais fracos.
- **Requisitos do PRD atendidos:** `RF05`, `RF07`, `RF08` (fila de reportes), `RN08`, `RN13`, `RNF01`, `PRD-RVW-005` (`AMB-03`).
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4 (DTOs `QuestionForSolving` vs. `AnswerFeedbackDTO`), 6.1 (`user_answers`, `question_reports`) e 9.
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/study/`, `src/modules/questions/` (reportes), `src/components/study/`, `src/app/(student)/estudar/[positionId]/`, `src/app/(admin)/admin/reports/`.
- **Dependências:** `FEAT-002`, `FEAT-003`.
- **Recortes técnicos:** migrations `user_answers`/`question_reports`, serviços de filtro/resposta/desempenho com projeção segura sem gabarito, UI mobile-first (360px+) de resolução/reporte/painel e fila admin de reportes, testes de sigilo e E2E mobile.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-004/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (sigilo de gabarito, consultas de desempenho e filtro de erros).
- **Critérios macro de aceite:** antes do envio da resposta, payload não contém `is_correct` nem explicações; após responder, exibe feedback imediato e explicação de cada alternativa; filtro *"somente que errei"* retorna questões cuja última resposta foi incorreta (saindo ao acertar); painel lista aproveitamento geral, por disciplina/assunto e os 3 assuntos mais fracos com link direto para treino; aluno reporta erro e admin visualiza/resolve na fila; layout utilizável sem rolagem horizontal em 360px.
- **Testes esperados / Rollback:** testes de integração de sigilo de gabarito, filtro de erros e cálculo de estatísticas + Playwright E2E em viewport 360px; rollback via migration.
- **Riscos, bloqueios e pendências:** default adotado para *"somente que errei"* = última resposta (`AMB-03`).
- **Status:** `planejado`

### `FEAT-005` — Modo Simulado Cronometrado (Oficial com Pesos e Rápido por Disciplina)
- **ID:** `FEAT-005` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-001` | **Classificação:** `necessário`
- **Objetivo e justificativa:** permitir realizar **Simulado Oficial do Cargo** (montado/curado no Admin seguindo pesos e tempo do edital) e **Simulado Rápido por Disciplina** (10/20/30 questões), com cronômetro e snapshot de questões (`attempt_questions`, `TP-RVW-002`) persistidos no servidor para retomada segura, sigilo absoluto do gabarito até a conclusão, cálculo de pontuação simples e ponderada e histórico revisável.
- **Requisitos do PRD atendidos:** `RF06`, `RF07` (histórico de simulados), `RF08` (simulados oficiais), `RN08`, `RN13`, `PRD-RVW-002`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seção 6.1 (`mock_exams`, `mock_exam_questions`, `attempts`) + ajuste obrigatório `TP-RVW-002` (`attempt_questions`).
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/study/`, `src/app/(student)/simulados/`, `src/app/(admin)/admin/mock-exams/`.
- **Dependências:** `FEAT-004`.
- **Recortes técnicos:** migrations `mock_exams`/`mock_exam_questions`/`attempts`/`attempt_questions`, motor de geração/retomada/finalização/cálculo de pesos (em branco = 0; anulada excluída do denominador), UI de execução/mapa de questões/cronômetro/resultado e CRUD admin de simulados oficiais, testes unitários/integração/E2E.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-005/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (estado distribuído de cronômetro, retomada via snapshot e cálculo ponderado).
- **Critérios macro de aceite:** aluno inicia Simulado Oficial ou Rápido, responde parcialmente, fecha e reabre o navegador retomando exatamente a mesma lista/ordem e tempo restante; gabarito e explicações ficam inacessíveis até finalizar ou expirar o tempo; pontuação simples e ponderada calcula corretamente questões acertadas, erradas, em branco (= 0) e anuladas (excluídas do denominador); histórico preserva todas as tentativas sem sobrescrever.
- **Testes esperados / Rollback:** testes unitários exaustivos do motor de pontuação/pesos/anulação; integração de retomada, expiração de tempo e sigilo de gabarito; E2E mobile; rollback via migration.
- **Riscos, bloqueios e pendências:** confirmar defaults de questão em branco e anulada (`PRD-RVW-002`/`AMB-01`) na Feature Spec.
- **Status:** `planejado`

### `FEAT-006` — Script CLI Local de Apoio Editorial com IA
- **ID:** `FEAT-006` | **Tipo:** Feature de suporte editorial (CLI offline) | **Trilha:** `leve` | **Incremento:** `INC-001` | **Classificação:** `recomendado`
- **Objetivo e justificativa:** prover ferramenta CLI local (`scripts/content-cli/`) fora do bundle web para apoiar o operador na geração de rascunhos de questões autorais (especialmente Legislação Municipal com grounding no texto oficial da lei) e explicações estruturadas, exportando JSON compatível com `QuestionBatchImportSchema` (`FEAT-002`) para revisão humana obrigatória.
- **Requisitos do PRD atendidos:** `RN11`, `RN12`, `DEC-PROD-05`, `PRD.md` Seção 6.3.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4, 5 e 11 (Vercel AI SDK offline, custo marginal R$ 0 por aluno).
- **Componentes e módulos afetados:** `app` (`.`) — `scripts/content-cli/`, reuso de schemas Zod em `src/modules/questions/schemas/`.
- **Dependências:** `FEAT-002` (schema de importação JSON definido).
- **Recortes técnicos:** script CLI Node/TS com entrada de texto legal/tópico, chamada estruturada via Vercel AI SDK, validação de saída pelo schema do importador e gravação de arquivo `.json` com `origin = ia_revisada` e `status = draft`.
- **Feature Spec:** `recomendada` | **Diretório canônico:** `docs/features/FEAT-006/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** comando CLI gera arquivo JSON válido que passa sem erros na validação do importador de `FEAT-002`, preenche obrigatoriamente `origin = ia_revisada`, `status = draft` e referência legal citada, sem nenhuma dependência importada pelo bundle web Next.js.
- **Testes esperados / Rollback:** teste unitário validando conformidade do output (com provider mockado) contra `QuestionBatchImportSchema`; rollback removendo pasta do script.
- **Riscos, bloqueios e pendências:** requer chave de API de LLM configurada localmente apenas quando o operador rodar o script.
- **Status:** `planejado`

### `FEAT-007` — Vitrine Pública SEO, Aviso Pré-Edital, Degustação 5 Questões Sem Login e Páginas Legais
- **ID:** `FEAT-007` | **Tipo:** Feature de produto | **Trilha:** `média` | **Incremento:** `INC-002` | **Classificação:** `necessário`
- **Objetivo e justificativa:** expor páginas públicas otimizadas para busca e compartilhamento social (`/`, `/concursos/[slug]`, `/concursos/[slug]/[cargo]`) com transparência de contagem real de questões, aviso claro quando em `pre_edital`, experiência interativa de **5 questões grátis sem exigir cadastro** (`position_sample_questions`) e páginas legais (Privacidade, Termos, Reembolso CDC 7 dias e canal Notice & Takedown).
- **Requisitos do PRD atendidos:** `RF02`, `DEC-PROD-02`, `RNF05`, `RNF06`, `PRD-RVW-004`, `PRD-RVW-009`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 4, 8, 15 e `TP-RVW-002` (`position_sample_questions`), `TP-RVW-006` (`force-dynamic` seguro no build).
- **Componentes e módulos afetados:** `app` (`.`) — `src/app/(public)/`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/modules/catalog/`, `src/modules/study/` (degustação).
- **Dependências:** `FEAT-002`, `FEAT-004`.
- **Recortes técnicos:** rotas públicas SSR com metadados Open Graph, serviço de degustação anônima restrito exclusivamente às 5 questões de `position_sample_questions` (sem vazar banco pago), páginas legais estáticas, testes de integração e E2E mobile.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-007/`
- **`IMPLEMENTATION_PLAN`:** `dispensável`
- **Critérios macro de aceite:** visitante anônimo navega por concursos/cargos, vê contagem real de questões por disciplina, aviso de pré-edital (quando aplicável), preço R$ 19,90 e regra de validade; conclui as 5 questões grátis vendo nota e explicações; tentativa anônima de acessar 6ª questão ou questão não-amostra falha com `401/403`; Open Graph, `sitemap.xml`, `robots.txt` e páginas legais renderizam corretamente.
- **Testes esperados / Rollback:** testes de integração garantindo isolamento da degustação + E2E Playwright em 360px + validação de `next build` sem banco conectado; rollback via commit.
- **Riscos, bloqueios e pendências:** redação final dos textos legais (Termos/Privacidade/Takedown) antes da abertura comercial (`D05`).
- **Status:** `planejado`

### `FEAT-008` — Checkout Pix (Mercado Pago), Webhooks Dupla Verificação, Reconciliação e Prorrogação em Lote
- **ID:** `FEAT-008` | **Tipo:** Feature de produto | **Trilha:** `completa` | **Incremento:** `INC-002` | **Classificação:** `necessário`
- **Objetivo e justificativa:** implementar a camada plugável `PaymentProvider` + `MercadoPagoPixAdapter` (e `MockPaymentAdapter` para testes locais), checkout Pix de R$ 19,90 por cargo com captura passiva de UTMs, prevenção de compra e cobrança duplicadas (janela de 30 min com lock/índice parcial), webhook com validação HMAC + `webhook_events` idempotente + consulta ativa na API, polling de confirmação na tela, e-mail de confirmação, reconciliação manual no Admin, revogação automática em reembolso/chargeback e prorrogação em lote ao alterar `exam_date`.
- **Requisitos do PRD atendidos:** `RF03`, `RF08` (pedidos, reconciliação, reembolso e prorrogação em lote), `RN01`–`RN05`, `DEC-PROD-01`, `DEC-PROD-03`, `PRD-RVW-009` (validade mínima 180 dias).
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 6.1 (`orders`, `payments`, `webhook_events`), 8.1, 8.2, 11 e `TP-RVW-004`.
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/payments/`, `src/modules/billing/`, `src/app/api/webhooks/payments/mercadopago/`, `src/app/api/orders/[orderId]/status/`, `src/app/(student)/checkout/`, `src/app/(admin)/admin/orders/`.
- **Dependências:** `FEAT-003`, `FEAT-007`.
- **Recortes técnicos:** migrations `orders`/`payments`/`webhook_events` + índice único parcial para Pix pendente (`TP-RVW-004`), interface `PaymentProvider` + adaptador Mercado Pago, rotas de webhook/polling, cálculo de validade (`max(exam_date + 30d, now + 180d)`), UI de checkout Pix e gestão/reconciliação/prorrogação no Admin, testes extensivos de pagamento.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-008/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (transações financeiras, idempotência, concorrência de Pix, validação HMAC e revogação automática).
- **Critérios macro de aceite:** geração de Pix reaproveita cobrança válida de 30 min e bloqueia cargo já ativo; duplo clique concorrente não cria 2 cobranças; webhook inválido (HMAC) retorna `401`; webhook válido duplicado é idempotente; confirmação dupla cria `access_grant` com validade correta (inclusive mínimo de 180 dias sem `exam_date`); reconciliação manual libera pedido pendente pago; reembolso/chargeback revoga acesso imediatamente com `audit_logs`; alteração de `exam_date` permite prorrogar acessos vinculados em lote.
- **Testes esperados / Rollback:** testes unitários de validade/prorrogação + testes de integração de HMAC, idempotência, race condition de Pix, reconciliação e estorno com mock/sandbox Mercado Pago; rollback via feature flag/desativação de checkout e migration.
- **Riscos, bloqueios e pendências:** checar campos obrigatórios de `payer` (CPF opcional/obrigatório) na documentação do Mercado Pago (`TP-RVW-004`) e obter credenciais Sandbox/Produção (`D04`).
- **Status:** `planejado`

### `FEAT-009` — Hardening Comercial, Sessões Simultâneas, Fluxo LGPD e Revisão de Gabarito
- **ID:** `FEAT-009` | **Tipo:** Feature de produto / segurança | **Trilha:** `média` | **Incremento:** `INC-002` | **Classificação:** `necessário` *(com item de recálculo retroativo Nível 2 condicionado à validação humana)*
- **Objetivo e justificativa:** completar os controles comerciais e regulatórios antes de abrir ao público: limite de sessões simultâneas com preservação do motivo para aviso amigável (`TP-RVW-003`), rate limiting em rotas sensíveis (login, recuperação, checkout e questões), fluxo de exclusão/anonimização LGPD preservando registros fiscais, fluxo rápido de Notice & Takedown em 24h no Admin e (se confirmado) recálculo retroativo de gabarito (Nível 2 de versionamento).
- **Requisitos do PRD atendidos:** `RF01` (limite de sessões), `RN07`, `RN10` (Nível 2 — condicional), `RN12` (Takedown), `RNF03`, `RNF06`, `PRD-RVW-009`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 7, 9, 10 e `TP-RVW-003`.
- **Componentes e módulos afetados:** `app` (`.`) — `src/modules/auth/`, `src/lib/security/rate-limit.ts`, `src/modules/questions/` (takedown/revisão de gabarito), `src/app/(student)/conta/`, `src/app/(admin)/admin/`.
- **Dependências:** `FEAT-003`, `FEAT-005`, `FEAT-008`.
- **Recortes técnicos:** hook pós-login + tabela/mecanismo de aviso de sessão revogada (`TP-RVW-003`), middleware/helper de rate limiting, serviço transacional de anonimização LGPD, ação rápida de Takedown auditada e (opcional) rotina de recálculo Nível 2.
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-009/`
- **`IMPLEMENTATION_PLAN`:** `recomendado` (controle de sessão, anonimização de PII e eventual recálculo de tentativas).
- **Critérios macro de aceite:** segundo login acima de `MAX_CONCURRENT_SESSIONS` revoga sessão antiga e exibe aviso específico ao dispositivo desconectado; excesso de requisições em login/checkout/questões retorna `429`; solicitação de exclusão LGPD anonimiza PII do usuário, encerra sessões e mantém registros fiscais de pedidos; takedown despublica questão imediatamente com log de auditoria.
- **Testes esperados / Rollback:** testes de integração de limite de sessão + aviso, rate limiting, anonimização LGPD, takedown e (se ativo) recálculo de gabarito; rollback via commit/migration.
- **Riscos, bloqueios e pendências:** confirmar se Nível 2 (recálculo retroativo automático) entra aqui ou permanece simplificado (`PRD-RVW-008`).
- **Status:** `planejado`

### `FEAT-010` — Infraestrutura, Adaptadores Cloud e Deploy em Produção (Decisão Adiada)
- **ID:** `FEAT-010` | **Tipo:** Feature de infraestrutura / operação | **Trilha:** `completa` | **Incremento:** `INC-003` | **Classificação:** `necessário` (gate para produção pública)
- **Objetivo e justificativa:** formalizar `ADR-004` escolhendo a topologia final de produção (Híbrida VPS + Neon + R2 vs. 100% VPS vs. PaaS gerenciada), implementar adaptadores de produção (`S3CompatibleStorageProvider` e `ResendEmailProvider`), empacotar deploy (`Dockerfile` standalone ou configuração PaaS) com HTTPS/domínio, configurar backups automatizados + teste real de restauração, monitoramento de `/api/health`, verificação de desempenho 4G (Lighthouse) e homologação ponta a ponta com Pix real.
- **Requisitos do PRD atendidos:** `RNF02` (LCP/INP 4G), `RNF03` (HTTPS/hardening), `RNF04` (backup/disponibilidade/monitoramento), `PRD-RVW-009`.
- **Decisões arquiteturais relacionadas:** `TECHNICAL_PLAN.md` Seções 11, 12, 13, 16, 18 (critério 6), `ADR-004` e `TP-RVW-006`.
- **Componentes e módulos afetados:** `app` (`.`) — `src/lib/storage/s3-adapter.ts`, `src/lib/email/resend-adapter.ts`, `Dockerfile` / manifests de deploy, `.github/workflows/`, `docs/architecture/ADR-004.md`.
- **Dependências:** `FEAT-008`, `FEAT-009` e decisão humana sobre hospedagem de produção (`ADR-004`).
- **Recortes técnicos:** adaptadores cloud (`S3`/`Resend`), artefatos de build/deploy e HTTPS, rotina/validação de backup e restore, monitoramento externo e checklist de homologação real (Pix real + reembolso + Lighthouse 4G).
- **Feature Spec:** `obrigatória` | **Diretório canônico:** `docs/features/FEAT-010/`
- **`IMPLEMENTATION_PLAN`:** `obrigatório` (provisionamento de produção, segurança de rede, backups, credenciais reais e rollback).
- **Critérios macro de aceite:** aplicação publicada em HTTPS com domínio próprio e `/api/health` monitorado externamente; upload/exibição de imagens via storage cloud e e-mails reais via `EmailProvider`; execução comprovada de backup e restauração do PostgreSQL; auditoria Lighthouse mobile 4G dentro das metas do PRD; transação Pix real de teste confirmada, liberada e estornada com revogação automática.
- **Testes esperados / Rollback:** smoke tests pós-deploy, teste real de restore de banco, auditoria Lighthouse 4G e teste real de ciclo Pix/reembolso; rollback via reversão de container/release e restauração de snapshot.
- **Riscos, bloqueios e pendências:** depende da decisão humana da topologia de hospedagem (`ADR-004`), aquisição de domínio e credenciais produtivas (Mercado Pago, Resend, storage cloud).
- **Status:** `bloqueado` *(aguardando conclusão de `INC-001`/`INC-002` e decisão humana de hospedagem — bloqueio intencional que não trava `INC-000` nem `INC-001`)*

---

## 8. Componentes e recortes por repositório/módulo

Em `single-repo`, todas as entregas atuam sobre o repositório `app` (`.`) com documentação PDA em `docs/`:

| Módulo interno (`src/`) | Responsabilidade | Features que o alteram |
|---|---|---|
| `src/lib/db`, `src/lib/logger`, `src/lib/storage`, `src/lib/email` | Conexão Postgres/Drizzle, logs e adaptadores locais/cloud | `FND-001`, `FND-002`, `FEAT-010` |
| `src/modules/auth` + `src/app/(auth)` | Identidade Better Auth, guards, sessões simultâneas, LGPD | `FND-003`, `FEAT-003`, `FEAT-009` |
| `src/modules/catalog` + `src/app/(public)` | Bancas, concursos, cargos, matriz do edital e vitrine SEO | `FEAT-001`, `FEAT-007` |
| `src/modules/questions` + `scripts/content-cli` | Questões, passagens, vínculo 2 camadas, importador, curadoria, versionamento, reportes, CLI IA | `FEAT-002`, `FEAT-004`, `FEAT-006`, `FEAT-009` |
| `src/modules/study` + `src/app/(student)` | Degustação, Modo Estudo, Modo Simulado, pontuação/pesos, desempenho | `FEAT-004`, `FEAT-005`, `FEAT-007` |
| `src/modules/billing` + `src/lib/payments` | `access_grants` (cortesia e pago), Pix Mercado Pago, webhooks, reconciliação, prorrogação | `FEAT-003`, `FEAT-008` |
| `src/modules/admin` + `src/app/(admin)/admin` | Backoffice consolidado e trilha `audit_logs` | `FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-008`, `FEAT-009` |

---

## 9. Dependências e caminho crítico

### Matriz de dependências
| Item | Depende de | Desbloqueia |
|---|---|---|
| `FND-001` | Confirmação stack base | `FND-002` |
| `FND-002` | `FND-001`, Docker/Postgres local | `FND-003` |
| `FND-003` | `FND-002` | `FEAT-001`, `FEAT-003` |
| `FEAT-001` | `FND-003` | `FEAT-002`, `FEAT-003` |
| `FEAT-002` | `FEAT-001` | `FEAT-004`, `FEAT-006`, `FEAT-007` |
| `FEAT-003` | `FEAT-001` | `FEAT-004`, `FEAT-008`, `FEAT-009` |
| `FEAT-004` | `FEAT-002`, `FEAT-003` | `FEAT-005`, `FEAT-007` |
| `FEAT-005` | `FEAT-004` | `FEAT-009` |
| `FEAT-006` | `FEAT-002` | Curadoria de lotes JSON (paralelo a `FEAT-004`/`005`) |
| `FEAT-007` | `FEAT-002`, `FEAT-004` | `FEAT-008` |
| `FEAT-008` | `FEAT-003`, `FEAT-007` | `FEAT-009`, `FEAT-010` |
| `FEAT-009` | `FEAT-003`, `FEAT-005`, `FEAT-008` | `FEAT-010` |
| `FEAT-010` | `FEAT-008`, `FEAT-009`, `ADR-004` | Lançamento comercial em produção |

### Caminho crítico
- **Caminho crítico até os primeiros testes reais com usuários (`INC-001`):**
  `FND-001 → FND-002 → FND-003 → FEAT-001 → FEAT-002 → FEAT-004 → FEAT-005` *(com `FEAT-003` e `FEAT-006` executáveis em paralelo após `FEAT-001`/`FEAT-002`)*.
- **Caminho crítico até vendas abertas em produção (`INC-002` + `INC-003`):**
  `FEAT-004 → FEAT-007 → FEAT-008 → FEAT-009 → FEAT-010`.

---

## 10. Infraestrutura e provisionamentos

- **`INC-000` e `INC-001`:** 100% local (PostgreSQL em Docker Compose ou nativo + disco local para mídia + console para e-mails + chave LLM opcional apenas na máquina local para `FEAT-006`). Nenhum provisionamento pago ou em nuvem exigido.
- **`INC-002`:** conta Sandbox do Mercado Pago (para testar webhooks e Pix em homologação local/túnel de teste).
- **`INC-003` (`FEAT-010` — provisionamento adiado até `ADR-004`):** servidor/plataforma de hospedagem (VPS ou PaaS), PostgreSQL de produção com backup automatizado, bucket S3-compatível (ex.: Cloudflare R2), domínio + HTTPS, conta de e-mail transacional (ex.: Resend), monitoramento externo (`/api/health`) e credenciais de produção do Mercado Pago.

---

## 11. Identidade e segurança aplicadas

- **Autenticação base (`FND-003`):** Better Auth com sessões em PostgreSQL (cookies HTTP-only) e hash seguro de senha.
- **Autorização (`FND-003` + `FEAT-003`):** RBAC (`admin` vs. `student`) + ABAC server-side (`requireActivePositionAccess` checando `access_grants`).
- **Segurança de mídia e conteúdo (`FND-002`, `FEAT-002`, `FEAT-004`):** bloqueio de Path Traversal em `/api/media`, sanitização de Markdown contra XSS, UUID não enumerável para imagens de questões e projeção estrita sem `is_correct`/explicações em DTOs de resolução (`RN08`).
- **Segurança financeira e anti-abuso (`FEAT-008`, `FEAT-009`):** validação HMAC + `webhook_events` idempotente + consulta na API do Mercado Pago, lock/índice parcial contra Pix duplicado, limite de sessões simultâneas com aviso amigável e rate limiting.

---

## 12. Contratos e coordenação

- **Fronteiras de porta (`src/lib/*`):** `StorageProvider` e `EmailProvider` definidos em `FND-002` (com adaptadores locais) e estendidos para nuvem apenas em `FEAT-010`; `PaymentProvider` definido apenas na entrada de `FEAT-008` (`TP-RVW-007`).
- **Contrato de importação (`QuestionBatchImportSchema`):** definido em `FEAT-002` e reutilizado diretamente por `FEAT-006` (CLI offline) garantindo zero descompasso entre geração e importação.
- **DTOs de estudo (`QuestionForSolving` vs. `AnswerFeedbackDTO` / `MockExamResultDTO`):** definidos em `FEAT-004` e reutilizados por `FEAT-005` (Simulado) e `FEAT-007` (Degustação).

---

## 13. Testes por incremento

*(Detalhamento completo de comandos e gates será consolidado em `docs/testing/QUALITY_PLAN.md` no `pda:quality`.)*

- **`INC-000`:** smoke unitário Vitest, integração de `/api/health`, segurança anti-Path Traversal em `/api/media`, autenticação/RBAC (`student` vs. `admin`) e CI (`lint`, `typecheck`, `test`, `next build` seguro sem banco).
- **`INC-001`:** testes unitários do vínculo em 2 camadas, schema de importação JSON, cálculo de pontuação/pesos/anulação e output do CLI mockado; integração de `requireActivePositionAccess`, sigilo de gabarito, filtro *"somente que errei"*, versionamento e retomada de simulado via `attempt_questions`; Playwright E2E mobile (360px) de estudo + simulado + admin cortesia.
- **`INC-002`:** integração de isolamento da degustação anônima, validação HMAC/idempotência/corrida de Pix/reconciliação/revogação por reembolso, validade mínima 180 dias, prorrogação em lote, limite de sessões com aviso amigável, rate limiting e anonimização LGPD; E2E da degustação e checkout simulado.
- **`INC-003`:** smoke tests pós-deploy HTTPS, teste comprovado de backup e restauração do banco, auditoria Lighthouse 4G mobile e teste real ponta a ponta com Pix + estorno.

---

## 14. Migração, rollout e rollback

- **Migração de banco:** migrations incrementais do Drizzle aplicadas a cada feature que altera o schema; sem base legada a migrar (`Não aplicável` para migração de legado).
- **Rollout progressivo:**
  1. Uso local/restrito por primeiros testadores com acesso cortesia após `INC-001`.
  2. Validação completa de vitrine, degustação e Pix em Sandbox após `INC-002`.
  3. Abertura pública comercial somente após conclusão e gate de produção de `INC-003`.
- **Rollback:** em `INC-000`–`INC-002`, reversão via Git/migrations locais; em `INC-003` (produção), reversão de release/container + desativação emergencial de checkout + restauração de snapshot/backup validado.

---

## 15. Cortes e controle de escopo

| Item / Capacidade | Classificação | Alocação / Motivo |
|---|---|---|
| Base local, Estudo, Simulado (2 formatos), Curadoria JSON, Acesso Cortesia | `necessário` | `INC-000` + `INC-001` — menor entrega validável com usuários reais |
| Script CLI local com IA para agilizar curadoria | `recomendado` | `INC-001` (`FEAT-006`) — não bloqueia o app, mas acelera carga de questões |
| Vitrine SEO, 5 questões grátis, Pix R$ 19,90, Sessões simultâneas, LGPD | `necessário` | `INC-002` — necessário para venda aberta |
| Infraestrutura, adaptadores cloud, HTTPS, backup/restore | `necessário` (`bloqueado` até `ADR-004`) | `INC-003` — gate obrigatório antes de produção pública |
| Recálculo retroativo automático de gabarito (Nível 2) | `recomendado` (condicional) | Avaliado em `FEAT-009` — adiado do Bloco 1A para evitar complexidade precoce |
| Perfil separado `reviewer` | `futuro` | `role` nasce extensível; `student` + `admin` bastam inicialmente (`PRD-RVW-008`) |
| Combos, cupons, cartão, Google OAuth, favoritas, provas anteriores dedicadas, Certo/Errado, avaliações | `futuro` | Evolução v1.1 pós-validação de 30–50 vendas (`PRD.md` Seção 8) |
| IA sob demanda pro aluno, modo offline, ranking, gamificação, notificações | `futuro` | Evolução v2.0 (`PRD.md` Seção 8) |

---

## 16. Riscos, bloqueios e decisões pendentes

### Riscos principais
- **Disponibilidade de Docker/PostgreSQL local (`TP-RVW-006`):** pode atrasar `FND-002` se não verificado antes de `$pda-increment-zero`.
- **Falta de questões revisadas para teste real:** o sistema em `INC-001` só gera valor real se houver um lote inicial (ex.: 50–100 questões revisadas do cargo prioritário de Itaberaí).
- **Mudança de banca ou conteúdo após saída do edital oficial:** mitigado pela edição livre de banca e matriz em `FEAT-001` sem perda das questões gerais.
- **Atraso na definição da hospedagem de produção:** aceito conscientemente; `INC-003` permanece isolado ao final sem travar `INC-000`, `INC-001` ou `INC-002`.

### Decisões pendentes para validação humana
1. Confirmar disponibilidade de Docker Desktop ou preferência por PostgreSQL nativo local antes de `$pda-increment-zero`.
2. Confirmar se o recálculo retroativo de gabarito (Nível 2) entra em `FEAT-009` ou permanece simplificado (apenas anulação/nova versão).
3. Antes de `FEAT-008`: confirmar credenciais e campos de pagador (CPF) no Mercado Pago e textos legais (`D05`).
4. Antes de `FEAT-010` (`INC-003`): decidir topologia definitiva de produção (`ADR-004`).

---

## 17. Artefatos e prontidão por feature

### Matriz de rastreabilidade PRD → Feature
| Requisito / Regra do PRD | Features responsáveis |
|---|---|
| `RF01` (Auth, perfil, histórico de acessos, sessões simultâneas) | `FND-003`, `FEAT-003`, `FEAT-009` |
| `RF02` (Catálogo público, SEO, Open Graph, degustação 5 questões sem login) | `FEAT-001`, `FEAT-002`, `FEAT-007` |
| `RF03` + `RN01`–`RN05` (Checkout Pix R$ 19,90, webhooks, reconciliação, validade, reembolso) | `FEAT-008` |
| `RF04` + `RN09`–`RN12` (Banco de questões, 2 camadas, curadoria IA 6 critérios, versionamento, compliance) | `FEAT-002`, `FEAT-006`, `FEAT-009` |
| `RF05` + `RN08` (Modo Estudo, filtro de erros, feedback imediato, sigilo de gabarito) | `FEAT-004` |
| `RF06` + `RN13` (Modo Simulado 2 formatos, pesos, retomada, histórico imutável) | `FEAT-005` |
| `RF07` (Painel de desempenho, 3 pontos fracos, reporte de erro) | `FEAT-004`, `FEAT-005` |
| `RF08` + `RN06` (Backoffice, importador JSON, cortesia, fila de reportes, pedidos, prorrogação) | `FEAT-001`, `FEAT-002`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-008` |
| `RNF01`–`RNF06` (Mobile 360px, 4G, segurança, backup/monitoramento, SEO, LGPD/CDC) | `FND-001`, `FND-002`, `FEAT-007`, `FEAT-009`, `FEAT-010` |

### Matriz de artefatos e prontidão
| ID | Incremento | Trilha | `FEATURE_SPEC.md` | `IMPLEMENTATION_PLAN.md` | Diretório canônico | Prontidão |
|---|---|---|---|---|---|---|
| `FND-001`..`003` | `INC-000` | `média` | Dispensável | Dispensável | `docs/implementation/` (`TASK-INC0-*`) | Pronto para `$pda-increment-zero` |
| `FEAT-001` | `INC-001` | `média` | Obrigatória | Dispensável | `docs/features/FEAT-001/` | Aguarda `INC-000` |
| `FEAT-002` | `INC-001` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-002/` | Aguarda `FEAT-001` |
| `FEAT-003` | `INC-001` | `média` | Obrigatória | Recomendado | `docs/features/FEAT-003/` | Aguarda `FEAT-001` |
| `FEAT-004` | `INC-001` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-004/` | Aguarda `FEAT-002`, `FEAT-003` |
| `FEAT-005` | `INC-001` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-005/` | Aguarda `FEAT-004` |
| `FEAT-006` | `INC-001` | `leve` | Recomendada | Dispensável | `docs/features/FEAT-006/` | Aguarda `FEAT-002` |
| `FEAT-007` | `INC-002` | `média` | Obrigatória | Dispensável | `docs/features/FEAT-007/` | Aguarda `FEAT-002`, `FEAT-004` |
| `FEAT-008` | `INC-002` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-008/` | Aguarda `FEAT-003`, `FEAT-007` |
| `FEAT-009` | `INC-002` | `média` | Obrigatória | Recomendado | `docs/features/FEAT-009/` | Aguarda `FEAT-003`, `FEAT-005`, `FEAT-008` |
| `FEAT-010` | `INC-003` | `completa` | Obrigatória | Obrigatório | `docs/features/FEAT-010/` | Bloqueado até `INC-002` + `ADR-004` |

---

## 18. Critérios para detalhamento e conclusão dos incrementos

- **Critério para detalhar uma feature (`$pda-prepare`):** dependências diretas concluídas (ou contrato estável), `FEATURE_SPEC.md` criada (e `IMPLEMENTATION_PLAN.md` quando obrigatório) e decomposição em tarefas executáveis `TASK-FEAT###-###` em `docs/features/<FEAT-ID>/TASK_BREAKDOWN.md`.
- **Conclusão de `INC-000`:** todas as `TASK-INC0-###` validadas (`$pda-validate`), `/api/health` retornando `200 OK`, auth/RBAC e anti-Path Traversal verificados e CI verde.
- **Conclusão de `INC-001`:** `FEAT-001` a `FEAT-006` validadas; usuário com acesso cortesia consegue estudar no celular, responder questões no Modo Estudo (com filtro de erros e reporte), concluir Simulado Oficial e Rápido (retomando após fechar) e consultar seu painel de desempenho.
- **Conclusão de `INC-002`:** `FEAT-007` a `FEAT-009` validadas; vitrine SEO + 5 questões grátis sem login, ciclo completo Pix/webhook/reconciliação/reembolso testado em Sandbox, limite de sessões com aviso e LGPD validados.
- **Conclusão de `INC-003`:** `FEAT-010` validada com `ADR-004` aprovada, HTTPS, backup/restore testados, Lighthouse 4G aprovado e homologação real de Pix/estorno concluída.

---

## 19. Próximas ações

1. Executar **`$pda-quality` (P-08)** para gerar `docs/testing/QUALITY_PLAN.md` alinhado às features `FEAT-001`–`FEAT-010` e aos riscos identificados.
2. Quando o dono do produto autorizar iniciar o código (confirmando Docker/PostgreSQL local), executar **`$pda-increment-zero`** para decompor `INC-000` em tarefas executáveis `TASK-INC0-###` e criar `docs/implementation/PROJECT_STATE.md`.
3. Ao finalizar `INC-000`, preparar e executar sequencialmente o Bloco 1A (`$pda-prepare FEAT-001` → `$pda-run` → `$pda-validate`), avançando até colocar os primeiros usuários estudando com acesso cortesia.
