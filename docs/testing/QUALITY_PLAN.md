# Quality Plan — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `repositories.pda.path: "."`, `repositories.app.path: "."`)
- **Status:** Planejado e alinhado ao Roadmap v2.0 (aguardando criação do codebase no `INC-000` para substituir `comando a definir` pelos comandos reais comprovados)
- **Versão:** 2.0 (reemissão integral sobre `PRD.md` v3.0, `TECHNICAL_PLAN.md` v2.1 `aprovado` e `DEVELOPMENT_PLAN.md` v2.0)
- **Data:** 2026-12-29
- **Histórico de atualização deste artefato:**
  - `v1.0` (2026-12-23): produzida sobre o PRD/Roadmap antigos (Pix isolado, sem Cartão, sem RF08 completo, sem Certo/Errado, sem verificação obrigatória de e-mail e com rate limiting em memória).
  - `v2.0` (2026-12-29): reemissão completa sobre o PRD v3.0, Plano Técnico v2.1 (`aprovado`) e Development Plan v2.0 (`INC-000`–`INC-004`, 10 features verticais), incorporando todos os cenários de segurança, domínio, privacidade, financeiro e performance (`PRD-RVW-011`–`014` e `TP-RVW-001`–`017`).
- **Fontes obrigatórias e complementares lidas:**
  1. `docs/product/PRD.md` (v3.0, 2026-12-29) — requisitos (`RF01`–`RF10`), regras (`RN01`–`RN12`), RNFs (`RNF01`–`RNF06`), `DEC-01`–`DEC-26` e 10 critérios de aceite da Seção 18.
  2. `docs/architecture/TECHNICAL_PLAN.md` (v2.1, 2026-12-29) — arquitetura confirmada (`ADR-001`, `ADR-002`, `ADR-003`, `ADR-005`), modelo relacional, máquinas de estado, orçamentos 4G/99,5%/RPO/RTO e estratégia de testes.
  3. `docs/planning/DEVELOPMENT_PLAN.md` (v2.0, 2026-12-29) — incrementos `INC-000` a `INC-004`, fundações `FND-001`–`FND-003` e 10 features (`FEAT-001`–`FEAT-005`, `FEAT-007`–`FEAT-011`).
  4. `docs/product/PRD_REVIEW.md` e `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (2026-12-29, `aprovado`) — ressalvas `PRD-RVW-010`–`014` e lembretes `TP-RVW-016`–`017`.
  5. `.pda-workspace.yaml` (`single-repo`, `project_id: aprova-concursos`).
- **Estado atual do projeto:** `pre-codebase` (nenhum `package.json`, código-fonte, pipeline ou `PROJECT_STATE.md` existente; ambiente local verificado com `Node.js v24.19.0` e `Docker v29.9.3`).
- **Nível de confiança:** **Alto** para mapa de riscos, estratégia proporcional por camada/feature e critérios verificáveis de homologação (`QHML-001`–`QHML-012`); todos os comandos (`QCMD-001`–`QCMD-009`) permanecem marcados como `comando a definir` até o `INC-000`.

---

## 1. Sumário executivo

Este Quality Plan define uma estratégia de validação **proporcional aos riscos reais** do **Aprova Concursos**, concentrando automação obrigatória onde defeitos causam impacto financeiro, vazamento de gabarito, violação LGPD/PCI ou quebra da experiência móvel:

1. **Sigilo de gabarito (`RN09`) e controle de acesso (`RBAC`/`ABAC`):** impedir qualquer vazamento de respostas antes do envio/finalização e bloquear acesso indevido a cargos ou ao painel `/admin`.
2. **Identidade segura no Better Auth (`DEC-21`, `DEC-24`, `TP-RVW-011`):** `session.cookieCache` desabilitado, verificação obrigatória de e-mail, troca de e-mail confirmada, 1 sessão simultânea com aviso (`__Secure-` + HMAC), `role` bloqueado em signup e anonimização LGPD sem PII residual.
3. **Acervo compartilhado, importação JSON/CSV e simulados (`ADR-003`, `DEC-02`, `DEC-18`, `DEC-19`):** fórmula única de elegibilidade (`accept_other_boards`), ciclo editorial (`in_review`), *takedown* 24h–48h, `reconcileExpiredAttempts`, nota ponderada, histórico congelado com selos e Revisão completa (`RF08`).
4. **Ciclo financeiro Mercado Pago Pix + Cartão SAQ-A (`ADR-005`, `TP-RVW-009`, `TP-RVW-016`):** troca de método na mesma `order`, `pg_advisory_xact_lock`, webhooks HMAC idempotentes sem PII, estorno automático de duplicata fora da transação SQL, validade dinâmica Pré-Edital/adiamento, revogação automática em estorno/chargeback e separação contábil de cortesia.
5. **Proteção anti-abuso, 4G e operação produtiva (`INC-003`–`INC-004`):** `PostgresRateLimiter`, layout `360px` + Lighthouse 4G (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`), `platform_error_events` e ensaio real de backup/restauração (`RPO <= 24h`, `RTO <= 4h`).

Como o repositório ainda não possui codebase iniciado, **nenhum comando foi inventado**: todos os `QCMD-###` constam como `comando a definir`.

---

## 2. Objetivos, princípios e escopo

### Objetivos
- Prover critérios observáveis (`QHML-001`–`QHML-012`) e quality gates objetivos para `INC-000` a `INC-004`, sustentando a liberação única externa do MVP (`DEC-26`).
- Conectar diretamente cada risco (`QRSK-001`–`QRSK-011`) às features (`FEAT-001`–`FEAT-005`, `FEAT-007`–`FEAT-011`) e às validações independentes do `$pda-validate` (P-16).

### Princípios
- **Orientação a risco real:** automação obrigatória nas regras de segurança, dinheiro, dados, sigilo e fluxos E2E centrais; validação manual/exploratória para usabilidade móvel real, revisão editorial e conformidade textual.
- **Sem metas artificiais de cobertura:** nenhuma meta percentual arbitrária de linhas; o critério é a comprovação automatizada dos cenários críticos de `QRSK-###`.
- **Fidelidade à arquitetura aprovada (`TECHNICAL_PLAN.md` v2.1):** testar exclusivamente tecnologias e recursos aprovados (Better Auth e-mail/senha, PostgreSQL 16, Drizzle, Mercado Pago Pix + Cartão SAQ-A, `PostgresRateLimiter`, Cloudflare R2, Resend).

### Escopo coberto e excluído
- **Coberto:** `INC-000` (`FND-001`–`FND-003`) e `INC-001` a `INC-004` (`FEAT-001`–`FEAT-005`, `FEAT-007`–`FEAT-011`).
- **Excluído (`não aplicável` no MVP):** OAuth/SSO/API key, modo offline/Service Worker de cache, IA ao vivo para aluno, imagens em alternativas, upload direto de PDF no painel, perfis `Editor`/`Suporte`, tickets internos, emissão automática de NFS-e, combos, cupons, ranking, gamificação e testes de carga distribuída (`futuro`).

---

## 3. Fontes e premissas confirmadas

- **Stack e arquitetura confirmadas (`TECHNICAL_PLAN.md` v2.1):** Next.js 15+ (App Router + Manifest PWA) + TypeScript strict + Tailwind/shadcn + PostgreSQL 16 (Docker `v29.9.3` e `Node.js v24.19.0` verificados localmente) + Drizzle ORM + Zod + Better Auth (sem `cookieCache`, papéis `candidate`/`admin`) + Mercado Pago (Pix + Cartão SAQ-A) + `PostgresRateLimiter` + `platform_error_events` + portas `PaymentProvider`, `StorageProvider` e `EmailProvider`.
- **Inspeção de codebase:** raiz do repositório verificada em modo somente leitura; **não existem** `package.json`, `drizzle.config.ts`, `src/`, testes nem `.github/workflows/` (`codebases_inspecionadas: não aplicável`).
- **Orçamentos não funcionais confirmados (`LAC-OP-02`):** 4G mobile (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`, `TTFB <= 800ms`), servidor `p95 <= 500ms`, disponibilidade alvo `>= 99,5%`, backup diário `RPO <= 24h` e restauração `RTO <= 4h`.
- **Regras de borda confirmadas (`PRD-RVW-012`, `ADR-003`):** Pré-Edital sem `exam_date` inicia em 180d e recalcula ao cadastrar/adiar prova; trava de 100 questões bloqueia apenas ativação de venda pública (cortesia livre; queda pós-takedown gera alerta sem pausar vendas); elegibilidade geral exige mesma banca + `board_id = null` (salvo `accept_other_boards`), escolaridade exata e `position_topics` vazio = todos os assuntos.

---

## 4. Mapa de riscos (`QRSK-###`) e rastreabilidade

| ID | Risco e fonte relacionada | Prob. / Impacto | Camada / Incremento / Alvo | Prevenção, tipo de teste e evidência esperada | Risco residual e dependências |
|---|---|---|---|---|---|
| **`QRSK-001`** | **Vazamento de gabarito ou explicações antes da resposta/finalização** (`PRD` `RN09`, `DEC-18`; `TP` Seções 4 e 9) | Média / Crítico | Domínio + DTOs + Server Actions / `INC-001`, `INC-002` / `FEAT-007`, `FEAT-004`, `FEAT-005` | Projeção explícita Drizzle (`QuestionForSolvingDTO`) excluindo `is_correct` e explicações; **teste de integração (`obrigatório`)** inspecionando payloads de demo, Modo Estudo pré-envio e Simulado `in_progress`. | Baixo se mantido no gate de regressão. |
| **`QRSK-002`** | **Bypass de controle de acesso, escalação para `admin` ou sessão revogada ainda válida por cache** (`PRD` `RN03`, `RN11`, `DEC-21`, `DEC-22`; `TP-RVW-011`) | Média / Crítico | Auth + Guards / `INC-000`, `INC-001`, `INC-002` / `FND-003`, `FEAT-003`, `FEAT-004`, `FEAT-005`, `FEAT-011` | `session.cookieCache` desabilitado, `role`/`status` `input: false`, `requireEmailVerification: true`, `requireAdmin` + `requireActivePositionAccess`; **integração (`obrigatório`)** cobrindo anônimo, conta não verificada, injeção de `role`, `candidate` em `/admin`, acesso ausente/expirado/revogado e usuário suspenso. | Baixo com verificação real no PostgreSQL a cada requisição. |
| **`QRSK-003`** | **Path Traversal em `GET /api/media/[...key]` ou upload malicioso de imagem** (`TP-RVW-001`; `TP` Seções 6.2 e 9) | Média / Alto | Storage + Route Handler / `INC-000`, `INC-001` / `FND-002`, `FEAT-002` | Regex estrita de `key`, `path.resolve` contido na base sem symlinks, *magic bytes* (`jpeg`/`png`/`webp`), limite `2 MB`, chaves UUIDv4, `nosniff` + `CSP`; **teste de integração de segurança (`obrigatório`)** com `../`, `%2e%2e`, symlinks e MIME falsificado. | Baixo em local; validar bucket/CORS R2 em `FEAT-010`. |
| **`QRSK-004`** | **Falha na retomada/auto-finalização de simulados, erro de peso ou mutação indevida de histórico congelado** (`PRD` `DEC-02`, `DEC-17`–`DEC-19`; `TP-RVW-002`, `TP-RVW-012`) | Alta / Alto | Domínio + Persistência / `INC-002` / `FEAT-005`, `FEAT-011` | `attempt_questions`, índice único parcial `in_progress`, `reconcileExpiredAttempts` nos 3 gatilhos, congelamento de `is_correct_frozen`; **unitário + integração (`obrigatório`)** testando nota ponderada vs simples, retomada, auto-finalização liberando novo simulado, selos "Gabarito atualizado"/"Questão anulada" e RF08. | Baixo após cobertura determinística. |
| **`QRSK-005`** | **Erro de elegibilidade do banco compartilhado, gabarito duplicado, importação CSV/JSON inválida, XSS ou falha em takedown** (`PRD` `DEC-15`, `DEC-16`, `DEC-20`, `DEC-23`, `DEC-25`; `TP-RVW-008`, `TP-RVW-013`, `TP-RVW-015`) | Média / Alto | Domínio + Banco + UI / `INC-001` / `FEAT-001`, `FEAT-002` | Serviço único `getEligibleQuestionsQuery` (`ADR-003`), índice único parcial `is_correct = true`, parser JSON/CSV forçando `in_review`, `rehype-sanitize`, alertas `< 100` e `< 5` pós-takedown; **unitário + integração (`obrigatório`)**. | Qualidade pedagógica/jurídica das questões permanece dependente de curadoria humana (`RN08`). |
| **`QRSK-006`** | **Fraude, exposição PCI, corrida em troca Pix↔Cartão, pagamento duplicado tardio ou falha na validade/revogação** (`PRD` `RN01`–`RN06`, `DEC-09`–`DEC-13`, `PRD-RVW-012`/`014`; `TP-RVW-009`, `TP-RVW-016`) | Média / Crítico | Billing + Webhooks / `INC-003` / `FEAT-008` | Mercado Pago SAQ-A (sem PAN/CVV), `pg_advisory_xact_lock` em checkout e webhook, múltiplas tentativas em `payments`, HMAC + `webhook_events` + `fetchPaymentStatus`, `refundPayment` **fora da transação SQL**, recálculo Pré-Edital/adiamento e troca de cargo Pré-Edital; **unitário + integração + contrato (`obrigatório`)**. | Médio até homologação real em Sandbox/Produção (`FEAT-010`). Depende de `D03`/`D04`. |
| **`QRSK-007`** | **Falha na sessão única (cookie `__Secure-`), abuso/força bruta sem rate limit efetivo ou acúmulo em tabelas efêmeras** (`PRD` `RN11`, `RNF03`; `TP-RVW-010`, `TP-RVW-011`, `TP-RVW-017`) | Média / Alto | Auth + Security / `INC-001`, `INC-003` / `FEAT-003`, `FEAT-009` | Validação HMAC de cookie assinado (dev e `__Secure-`) em `revoked_session_notices`, `PostgresRateLimiter` em `rate_limit_buckets` (compatível com serverless/VPS) e *pruning* lazy; **integração (`obrigatório`)** validando 2º login derrubando 1º com aviso, `429` sob rajada e limpeza de expirados. | Baixo com estado compartilhado no PostgreSQL. |
| **`QRSK-008`** | **Quebra de layout mobile (`360px`), falha de SEO/Open Graph ou lentidão em 4G** (`PRD` `RNF01`, `RNF02`, `DEC-07`, `DEC-08`, `DEC-25`; `PRD-RVW-011`/`014`) | Média / Médio | UI + SSR / `INC-001`–`INC-004` / `FEAT-007`, `FEAT-004`, `FEAT-005`, `FEAT-011`, `FEAT-008`, `FEAT-010` | Mobile-first com tokens Paper/`apple-design`, Manifest PWA, SSR/OG e imagens WebP UUIDv4 CDN; **E2E Playwright `360×800` (`obrigatório`)** + **auditoria Lighthouse 4G (`obrigatório` em `FEAT-010`)**. | Médio em celulares antigos reais (mitigado por validação exploratória em smartphone físico). |
| **`QRSK-009`** | **Quebra de build no CI sem banco, indisponibilidade ou perda de dados sem restore testado** (`PRD` `RNF05`, `DEC-25`; `TP-RVW-006`, `LAC-OP-02`) | Média / Alto | CI + Infra / `INC-000`, `INC-001`, `INC-004` / `FND-001`, `FEAT-007`, `FEAT-010` | `force-dynamic` em rotas DB, CI com `postgres:16` + `next build` sem banco, backup automático diário e **ensaio real de restauração (`RTO <= 4h`) (`obrigatório` em `FEAT-010`)**. | Bloqueado para produção até fechamento de `ADR-004` em `INC-004`. |
| **`QRSK-010`** | **Vazamento de PII pós-anonimização LGPD (em `webhook_events`/`audit_logs`), falha na troca de e-mail ou descumprimento CDC/takedown** (`PRD` `RN12`, `RNF06`, `DEC-20`, `DEC-24`; `TP-RVW-014`) | Baixa / Alto | Auth + Billing + Admin / `INC-001`, `INC-003` / `FEAT-002`, `FEAT-003`, `FEAT-007`, `FEAT-008` | Anonimização transacional de `users`/comentários preservando registros fiscais, *allowlist* técnica anti-PII em `webhook_events`/`audit_logs`, troca de e-mail verificada e takedown 24h–48h; **integração (`obrigatório`)** + revisão manual dos textos legais (`D05`). | Depende de publicação dos documentos legais definitivos (`D05`). |
| **`QRSK-011`** | **Distorção de KPIs comerciais (misturar cortesia com faturamento), duplicação de `public_page_views_daily` ou perda de visibilidade de erros** (`PRD` Seção 12.2, `DEC-14`; `TP-RVW-014`, `TP-RVW-015`) | Baixa / Médio | Admin + Observabilidade / `INC-000`, `INC-001`, `INC-003` / `FND-002`, `FEAT-007`, `FEAT-009` | Separação estrita `grant_type = 'courtesy'` vs `paid`, `UNIQUE NULLS NOT DISTINCT` em `public_page_views_daily` e tabela `platform_error_events` (30d); **integração (`obrigatório`)**. | Baixo. |

---

## 5. Estratégia por camada e tipos de teste

Estratégia estritamente alinhada às camadas do `TECHNICAL_PLAN.md` v2.1:

| Camada | Tipo de teste / validação | Classificação | Foco principal |
|---|---|---|---|
| **Domínio puro** (`src/modules/*` regras, cálculos, schemas Zod) | Testes unitários (Vitest) | `obrigatório` | Elegibilidade `getEligibleQuestionsQuery` (`ADR-003`), nota ponderada vs simples, validade Pré-Edital/adiamento, parser JSON/CSV + Zod, recomendações por regras, sanitização Markdown XSS, *allowlist* anti-PII. |
| **Persistência e Serviços** (Drizzle + PostgreSQL 16 real) | Testes de integração (Vitest + `postgres:16`) | `obrigatório` | Better Auth (sem `cookieCache`, `email_verified`, `role` travado, sessão única dev/`__Secure-`, troca de e-mail, LGPD anti-PII), ABAC `access_grants`, sigilo de gabarito, índice único de gabarito, `reconcileExpiredAttempts`, histórico congelado com selos, RF08 completo, `PostgresRateLimiter` + pruning, KPIs com cortesia isolada e `UNIQUE NULLS NOT DISTINCT`. |
| **Contratos e Integrações** (`/api/*`, `StorageProvider`, `PaymentProvider`) | Testes de contrato / integração | `obrigatório` (nas fronteiras críticas) | `/api/health`, segurança anti-Path Traversal e *magic bytes* em `/api/media`, webhook Mercado Pago (HMAC, idempotência, `pg_advisory_xact_lock`, troca Pix↔Cartão, estorno de duplicata fora da transação SQL, revogação estorno/chargeback). |
| **Fluxos críticos ponta a ponta (UI + Servidor)** | Testes E2E (Playwright, `360×800` e desktop) | `obrigatório` (4 fluxos críticos enxutos) | (1) Visitante: catálogo/Pré-Edital/pesos → 5 questões grátis sem login → SEO/OG; (2) Candidato: cadastro verificado → checkout Pix/Cartão mock → Modo Estudo → Simulado Completo (retomar/auto-finalizar) → Revisão RF08 → Desempenho/reporte/avaliação 1–5 → troca e-mail → exclusão LGPD; (3) Admin: importar CSV/JSON → aprovar em lote → trava 100 → cortesia → adiamento → takedown (alertas `< 5`/`< 100`) → KPIs/erros; (4) Sessão única derrubando 1º navegador com aviso. |
| **Usabilidade móvel, curadoria e homologação real** | Validação exploratória / manual | `obrigatório` (antes do lançamento em `INC-004`) | Teste em smartphone físico (Android/iOS), prévia real de links no WhatsApp/Instagram, revisão editorial do acervo inicial de Itaberaí – GO, Sandbox/Produção Mercado Pago e ensaio de restauração de backup. |
| **Carga / Stress distribuído** | Testes de carga (k6/Artillery) | `futuro` | `Não aplicável` ao MVP (escala municipal atendida por PostgreSQL 16 indexado); reavaliar na Fase 3. |

---

## 6. Segurança, autenticação, dados e logs

Aderente estritamente ao `TECHNICAL_PLAN.md` v2.1 Seções 7, 9 e 10 (**Better Auth e-mail/senha + sessões em PostgreSQL sem `cookieCache` + cookies `HttpOnly`/`Secure`/`SameSite=Lax` + RBAC `candidate`/`admin` + ABAC `access_grants` + Mercado Pago SAQ-A + `PostgresRateLimiter`** — sem cenários de OAuth, SSO ou API key):

### Cenários mínimos obrigatórios de identidade e autorização
1. **Acesso sem credencial:** rotas `/estudar/*`, `/simulados/*`, `/revisao/*`, `/desempenho/*`, `/conta`, `/minhas-compras`, `/checkout/*`, `/admin/*` e Server Actions protegidas recusam acesso anônimo (`401` ou redirecionamento seguro sem vazar dados).
2. **Credencial inválida / e-mail não verificado:** senha incorreta ou e-mail inexistente retornam mensagem genérica (sem enumeração); conta com `email_verified = false` não obtém sessão nem inicia checkout.
3. **Proteção de escalação e usuário sem permissão:**
   - payload de cadastro tentando enviar `role: "admin"` ou `status` é rejeitado/ignorado (`input: false`);
   - `candidate` acessando `/admin/*` ou Server Actions administrativas recebe `403`;
   - `candidate` sem `access_grant` ativo (ausente, `expired`, `revoked` ou `users.status = 'suspended'`) recebe `403` em Modo Estudo, Simulados, Revisão RF08, Desempenho, reporte e avaliação;
   - visitante anônimo tentando ler questão fora de `position_sample_questions` (`status = 'published'`) recebe `401/403`.
4. **Usuário autorizado:** `candidate` verificado com `access_grant` ativo (`paid`, `courtesy` ou `pre_edital_exchange`) acessa exclusivamente os cargos liberados; `admin` autenticado opera backoffice com registro em `audit_logs`.
5. **Sessão única, troca de e-mail, suspensão e LGPD:** 2º login revoga imediatamente a 1ª sessão (sem atraso de cache) e exibe aviso amigável em dev e `__Secure-`; troca de e-mail exige confirmação no novo endereço; suspensão/LGPD encerram sessão na requisição seguinte.

### Proteção de dados sensíveis, PCI e logs
- **Sigilo de gabarito (`obrigatório`):** teste automatizado verifica ausência de `is_correct` e explicações em `QuestionForSolvingDTO`.
- **PCI SAQ-A (`obrigatório`):** revisão de código e testes garantem que nenhum endpoint/action recebe ou persiste PAN/CVV de cartão e que CPF eventualmente exigido pelo Mercado Pago não é persistido em `users`.
- **Higiene de logs e JSONB (`obrigatório`):** testes verificam que logger JSON, `platform_error_events`, `webhook_events.payload_json` (allowlist técnica) e `audit_logs.diff_json` nunca gravam senhas, tokens, `BETTER_AUTH_SECRET`, `DATABASE_URL`, segredos HMAC ou PII bruta (e-mail/nome/telefone/CPF).

---

## 7. Uploads, UI e acessibilidade

Aplicável ao projeto (upload de imagens de capas/enunciados/textos-base e interface web responsiva mobile-first com Design System Paper/`apple-design`):

- **Validação de uploads e entrega de arquivos (`obrigatório` em `FND-002` e `FEAT-002`):**
  - Aceitar exclusivamente `image/jpeg`, `image/png` e `image/webp` validados por ***magic bytes***, limite máximo `2 MB`, nomes UUIDv4 gerados no servidor;
  - Testar rejeição de arquivos não-imagem, arquivos `> 2 MB` e ataques Path Traversal (`../`, `\`, `%2e%2e`, symlinks) em `GET /api/media/[...key]`, validando cabeçalhos `X-Content-Type-Options: nosniff` e `Content-Security-Policy: default-src 'none'`.
- **Responsividade mobile e instalabilidade (`obrigatório` em `FEAT-007`, `FEAT-004`, `FEAT-005`, `FEAT-011`, `FEAT-008`):**
  - Viewport **`360×800`** (Playwright) e desktop sem rolagem horizontal indevida em enunciados, tabelas Markdown simples, textos-base compartilhados, imagens e controles de alternativa;
  - Conferência do `manifest.webmanifest` (`/manifest.webmanifest`) válido para instalação na tela inicial sem registrar cache offline de provas (`DEC-07`).
- **Estados de interface (`recomendado` / checado nas telas críticas):** todas as telas principais devem tratar explicitamente os estados *carregando (loading)*, *vazio (empty state útil)*, *erro amigável com ação de recuperação* e *sucesso*.
- **Acessibilidade (`recomendado`, alinhado à skill `apple-design`):** contraste mínimo WCAG `>= 4.5:1` em texto normal (`>= 3:1` em texto grande/negrito), áreas de toque mínimas de `44×44px` no mobile, nunca comunicar acerto/erro apenas por cor (sempre ícone + rótulo), navegação por teclado em desktop e `alt` descritivo em imagens de enunciado.

---

## 8. Ambientes, dados de teste e evidências

- **Ambientes previstos:**
  1. **Desenvolvimento Local (`INC-000`–`INC-003`):** Next.js local (`Node.js v24.19.0`) + PostgreSQL 16 via `docker-compose.yml` (`Docker v29.9.3`) + `LocalDiskStorageProvider` + `ConsoleEmailAdapter` + `MockPaymentAdapter` + `PostgresRateLimiter`.
  2. **Banco Isolado de Testes (Local e CI GitHub Actions):** service container `postgres:16` / database dedicado `DATABASE_URL_TEST` com migrations Drizzle reais aplicadas a cada execução e limpeza isolada entre suítes.
  3. **Homologação (`INC-003`/`INC-004`):** ambiente isolado com **Sandbox oficial do Mercado Pago** (Pix + Cartão de teste + webhooks/estorno) e ensaio de backup/restore.
  4. **Produção (`INC-004` — `bloqueado` até `ADR-004`):** hospedagem comercial, HTTPS, domínio + SPF/DKIM/DMARC, Cloudflare R2, Resend, backup automático diário e monitor `/api/health`.
- **Massa sintética determinística (sem PII real):** 1 banca, 1 concurso Pré-Edital (Itaberaí – GO, `exam_date = null` e cenário com data), 2 cargos de escolaridades distintas com pesos configurados, 3+ disciplinas, questões `published` cobrindo múltipla escolha 4/5, Certo/Errado, tabela Markdown, imagem, texto-base, 1 questão `in_review`, 1 `annulled`, 1 `removed` e 5 amostras em `position_sample_questions`, 1 `admin`, 1 `candidate` com acesso pago/cortesia, 1 `candidate` sem acesso e 1 conta com `email_verified = false`.
- **Evidências obrigatórias no `$pda-validate` (P-16):** saída real e integral dos comandos executados, relatório de testes verdes, conferência de `git diff` no escopo da task, evidência de viewport `360px` para tarefas de UI e evidências de Lighthouse 4G / ensaio de restore / Sandbox-Prod Mercado Pago em `INC-004`.

---

## 9. Estratégia do Incremento 0 (`INC-000`)

Validação objetiva e enxuta para encerrar `INC-000` (`FND-001`–`FND-003`):
- **`FND-001` (`obrigatório`):** `lint`, `typecheck`, smoke test Vitest e `next build` passando **sem `DATABASE_URL`**, manifest válido, layout base sem overflow em `360px` e CI GitHub Actions verde com service container `postgres:16`.
- **`FND-002` (`obrigatório`):** `docker compose up -d` + migrations Drizzle limpas, `GET /api/health` retornando `200 OK` (e `503` sem DB), gravação sanitizada em `platform_error_events`, upload/leitura local validando *magic bytes*/2 MB e bloqueio `400/403` para Path Traversal em `GET /api/media/[...key]`.
- **`FND-003` (`obrigatório`):** Better Auth com `session.cookieCache` desabilitado, bloqueio de login com `email_verified = false`, rejeição de `role` em signup (`input: false`), criação do primeiro admin via `scripts/seed-admin.ts` e RBAC bloqueando anônimo/`candidate` em `/admin/*`.

---

## 10. Estratégia dos incrementos futuros e regressão

- **Regressão cumulativa executada a cada PR e fechamento de feature:**
  - *Após `INC-000`:* `lint` + `typecheck` + `next build` sem banco + auth/RBAC + anti-Path Traversal.
  - *Após `INC-001`:* soma regressão de elegibilidade `ADR-003`, índice único de gabarito, JSON/CSV `in_review`, XSS, takedown + alertas, sessão única (dev/`__Secure-`), troca de e-mail, LGPD anti-PII, ABAC cortesia/suspensão e isolamento da demo 5 questões.
  - *Após `INC-002`:* soma regressão de sigilo de gabarito, reporte/avaliação 1–5, 3 formatos de simulado, `reconcileExpiredAttempts`, histórico congelado com selos e RF08 completo (favoritas, erradas, listas pessoais).
  - *Após `INC-003`:* soma regressão do ciclo Mercado Pago Pix+Cartão (troca na mesma `order`, `pg_advisory_xact_lock`, HMAC, idempotência, estorno de duplicata fora da transação, validade Pré-Edital/adiamento, revogação estorno/chargeback, troca Pré-Edital), `PostgresRateLimiter` e precisão de KPIs/erros.
- **Gate da entrega única externa (`INC-004` / `DEC-26`):** exige 100% da regressão de `INC-000`–`INC-003` verde + `ADR-004` concluída + `D01`–`D06` fechadas + ensaio de restore de backup (`RTO <= 4h`) + Lighthouse Mobile 4G aprovado + homologação real Mercado Pago (Pix + Cartão + estorno) + validação manual em smartphone real.

---

## 11. Matriz de qualidade por `FEAT-###`

| Feature | Incremento | Unitário | Integração / Contrato | E2E (`360×800`) | Manual / Exploratório | Riscos cobertos |
|---|---|---|---|---|---|---|
| `FEAT-001` (Catálogo/Pré-Edital/Pesos/Elegibilidade) | `INC-001` | `obrigatório` (`ADR-003`, trava 100) | `obrigatório` (CRUD, alertas queda/`< 5`, RBAC) | `não aplicável` | `recomendado` | `QRSK-002`, `QRSK-005` |
| `FEAT-002` (Acervo/JSON+CSV/Editorial/Takedown) | `INC-001` | `obrigatório` (JSON/CSV, Zod, XSS) | `obrigatório` (índice gabarito, `in_review`, upload, revisões, takedown) | `recomendado` | `obrigatório` (revisão editorial) | `QRSK-003`, `QRSK-005`, `QRSK-010` |
| `FEAT-003` (Sessão Única/Troca E-mail/LGPD/Cortesia) | `INC-001` | `recomendado` | `obrigatório` (sessão dev/`__Secure-`, pruning, LGPD anti-PII, ABAC, cortesia/suspensão) | `obrigatório` (sessão única + LGPD) | `recomendado` | `QRSK-002`, `QRSK-007`, `QRSK-010` |
| `FEAT-007` (Vitrine SEO/OG/Legais/Demo 5 Grátis) | `INC-001` | `não aplicável` | `obrigatório` (isolamento 5 amostras, sigilo, `NULLS NOT DISTINCT`, build sem DB) | `obrigatório` (`360px`, SEO/OG) | `obrigatório` (preview WhatsApp, textos `D05`) | `QRSK-001`, `QRSK-008`, `QRSK-009`, `QRSK-010`, `QRSK-011` |
| `FEAT-004` (Modo Estudo/Desempenho/Reporte/Avaliação) | `INC-002` | `obrigatório` (estatísticas, evolução, regras) | `obrigatório` (sigilo, ABAC, 4/5 + C/E, reporte, avaliação 1–5) | `obrigatório` (`360px`) | `obrigatório` (smartphone real) | `QRSK-001`, `QRSK-002`, `QRSK-008` |
| `FEAT-005` (Simulados 3 Formatos + Histórico Congelado) | `INC-002` | `obrigatório` (pesos, nota simples, branco) | `obrigatório` (sigilo, 1 ativo, retomada, `reconcileExpiredAttempts`, selos congelados) | `obrigatório` (`360px`) | `obrigatório` (smartphone real) | `QRSK-001`, `QRSK-004`, `QRSK-008` |
| `FEAT-011` (Revisão Completa RF08) | `INC-002` | `não aplicável` | `obrigatório` (favoritas, Caderno Erradas, listas pessoais, persistência, ABAC) | `obrigatório` (`360px`) | `recomendado` | `QRSK-002`, `QRSK-004`, `QRSK-008` |
| `FEAT-008` (Mercado Pago Pix+Cartão/Webhooks/Validade) | `INC-003` | `obrigatório` (validade 180d/30d, adiamento, allowlist anti-PII) | `obrigatório` (lock, troca Pix↔Cartão, HMAC, idempotência, estorno duplicata fora TX, revogação, troca Pré-Edital) | `obrigatório` (checkout mock) | `obrigatório` (Sandbox MP) | `QRSK-002`, `QRSK-006`, `QRSK-010` |
| `FEAT-009` (`PostgresRateLimiter` + KPIs/Erros Admin) | `INC-003` | `recomendado` | `obrigatório` (`429` Postgres, pruning, cortesia isolada, KPIs, `platform_error_events`) | `recomendado` | `recomendado` | `QRSK-007`, `QRSK-011` |
| `FEAT-010` (Produção `ADR-004` + Homologação Única) | `INC-004` | `não aplicável` | `obrigatório` (adaptadores R2/Resend, `/api/health`) | `recomendado` (smoke prod) | `obrigatório` (restore `<= 4h`, Lighthouse 4G, MP real Pix+Cartão+estorno) | `QRSK-003`, `QRSK-006`, `QRSK-008`, `QRSK-009` |

---

## 12. Comandos reais (`QCMD-###`) e quality gates

> **Estado atual:** codebase não iniciado (`pre-codebase`). Seguindo estritamente o contrato PDA P-08, **nenhum comando foi inventado** — todos permanecem como `comando a definir` até que `INC-000` crie `package.json`, `drizzle.config.ts`, `playwright.config.*` e `.github/workflows/ci.yml`.

| ID | Comando e diretório | Finalidade e risco coberto | Fonte da evidência | Status | Classificação |
|---|---|---|---|---|---|
| `QCMD-001` | `comando a definir` (raiz `.`) | Lint de código/estilo (`FND-001`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-002` | `comando a definir` (raiz `.`) | Type-check estrito TypeScript (`FND-001`, DTOs `QRSK-001`) | `tsconfig.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-003` | `comando a definir` (raiz `.`) | Suíte unitária Vitest (`QRSK-004`, `QRSK-005`, `QRSK-006`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-004` | `comando a definir` (raiz `.`) | Suíte de integração Vitest contra `postgres:16` (`QRSK-001`–`QRSK-011`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-005` | `comando a definir` (raiz `.`) | Build de produção Next.js sem `DATABASE_URL` (`QRSK-009`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-006` | `comando a definir` (raiz `.`) | Aplicação de migrations Drizzle em PostgreSQL 16 limpo (`FND-002`, `QRSK-005`) | `drizzle.config.ts` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-007` | `comando a definir` (raiz `.`) | Suíte E2E Playwright mobile `360×800` e desktop (`QRSK-008`) | `playwright.config.*` inexistente | `comando a definir` | `obrigatório` (a partir de `FEAT-007`) |
| `QCMD-008` | `comando a definir` (raiz `.`) | Auditoria de contraste WCAG da skill `apple-design` nos tokens/telas (`QRSK-008`) | Tokens ainda não gerados no Paper/`FND-001` | `comando a definir` | `recomendado` |
| `QCMD-009` | `comando a definir` (homologação/prod) | Auditoria Lighthouse Mobile Slow 4G (`QRSK-008`, `LAC-OP-02`) | `INC-004` não iniciado | `comando a definir` | `bloqueado` *(desbloqueado em `FEAT-010`)* |

### Quality Gates definidos
- **Gate de Task (`$pda-validate`):** `QCMD-001` (lint) + `QCMD-002` (typecheck) + `QCMD-003`/`QCMD-004` (unitários e integração afetados) verdes.
- **Gate de Feature (`FEAT-###`):** Gate de Task + `QCMD-005` (build sem DB) + `QCMD-006` (migrations limpas se houve alteração de schema) + `QCMD-007` (E2E `360px` quando `obrigatório` na Seção 11).
- **Gate de Liberação Única (`INC-004`):** todos os gates anteriores + `QCMD-009` (Lighthouse 4G) + evidência real de restauração de backup (`RTO <= 4h`) + homologação real Mercado Pago (Pix + Cartão + estorno).

---

## 13. Critérios de validação/homologação (`QHML-###`)

- **`QHML-001` (Fundação local e segurança de mídia — `INC-000`):** em ambiente limpo (`docker compose up -d`), migrations aplicam sem erro, `GET /api/health` responde `200 OK` (`503` sem DB), `lint`/`typecheck`/`vitest`/`next build` (sem DB) passam, `platform_error_events` registra falhas sanitizadas e ataques Path Traversal (`../`, `%2e%2e`, symlinks) ou MIME inválido em `GET /api/media/[...key]` retornam `400/403`.
- **`QHML-002` (Identidade Better Auth, sessão única e RBAC/ABAC — `FND-003`, `FEAT-003`):** cadastro exige `email_verified = true` antes de autenticar/comprar; envio de `role` no signup é ignorado; `scripts/seed-admin.ts` cria admin verificado; 2º login derruba imediatamente a 1ª sessão (sem atraso de cache) e exibe aviso amigável em dev e com prefixo `__Secure-`; troca de e-mail só efetiva após confirmação no novo endereço; `/admin/*` retorna `401/403` para anônimo/`candidate`; rotas pagas bloqueiam (`403`) sem `access_grant` ativo ou com conta suspensa.
- **`QHML-003` (Catálogo, elegibilidade `ADR-003` e trava mínima — `FEAT-001`):** `getEligibleQuestionsQuery` retorna exatamente o mesmo conjunto para contador de prontidão, Modo Estudo e Simulados (respeitando `board_id` nulo em Pré-Edital, mesma banca + autorais/IA, `accept_other_boards`, escolaridade exata, `position_topics` vazio = todos e overrides); `sales_enabled = true` é bloqueado abaixo de `min_questions_for_sale` ou com disciplina vazia, mas cortesia manual continua liberada; queda posterior abaixo do mínimo ou `< 5` amostras válidas exibe alerta no admin sem pausar venda.
- **`QHML-004` (Acervo, JSON/CSV, ciclo editorial e takedown — `FEAT-002`):** suporta 4/5 alternativas, Certo/Errado, Markdown com tabelas simples (neutralizando XSS), imagem UUIDv4 e texto-base compartilhado; importação JSON e CSV reporta erros por linha e persiste válidas em `in_review` (invisíveis ao candidato); banco impede 2 alternativas `is_correct = true`; aprovação individual/lote exige origem identificada e explicação própria; *takedown* (`removed`) oculta imediatamente a questão com `audit_logs`.
- **`QHML-005` (Vitrine pública, Pré-Edital, SEO/OG e 5 questões grátis — `FEAT-007`):** visitante sem login navega por concursos/cargos vendo disciplinas, pesos, preço, aviso Pré-Edital e aviso de independência das bancas; responde exatamente as 5 questões `published` em `position_sample_questions` com feedback imediato (sem salvar histórico) e recebe `401/403` para qualquer outra questão; tags SEO/OG, `sitemap.xml`, `robots.txt`, páginas legais e links WhatsApp/e-mail renderizam corretamente; `public_page_views_daily` não duplica linhas com `NULL`.
- **`QHML-006` (Sigilo de gabarito, Modo Estudo, Desempenho, Reporte e Avaliação — `FEAT-004`):** payloads de resolução antes do envio nunca contêm `is_correct` nem explicação; Modo Estudo filtra por disciplina/assunto/dificuldade/status e persiste em `user_answers`; painel exibe totais, aproveitamento por disciplina/assunto, evolução temporal e recomendações ordenadas pelas maiores dificuldades; reporte de erro aparece na fila admin e avaliação 1–5 estrelas atualiza média admin.
- **`QHML-007` (Simulados 3 formatos, `reconcileExpiredAttempts` e histórico congelado — `FEAT-005`):** candidato executa Simulado Completo (nota ponderada por pesos), Personalizado (filtros configuráveis, nota simples) e caderno admin; gabarito é 100% inacessível enquanto `in_progress`; 2º simulado simultâneo no cargo é bloqueado; fechar/reabrir retoma `attempt_questions` e cronômetro contínuo; ao expirar, `reconcileExpiredAttempts` finaliza automaticamente (liberando novo simulado e consolidando `user_answers`/KPIs); correção de gabarito ou anulação posterior preserva nota antiga congelada com selo visual claro e atualiza novas tentativas.
- **`QHML-008` (Revisão completa RF08 — `FEAT-011`):** candidato marca/desmarca favoritas, consulta e refaz questões no Caderno de Erradas (preservando histórico imutável) e cria/edita/exclui/pratica listas pessoais de revisão com persistência total entre sessões.
- **`QHML-009` (Ciclo Mercado Pago Pix + Cartão SAQ-A, validade e pós-venda — `FEAT-008`):** nenhum dado de cartão transita pelo servidor; compra ativa bloqueia recompra; troca Pix ↔ Cartão e retentativa funcionam na mesma `order` `pending` sob `pg_advisory_xact_lock`; webhook HMAC inválido retorna `401`, duplicado é idempotente e válido confirma via `fetchPaymentStatus` sem gravar PII em `webhook_events.payload_json`; pagamento duplicado tardio aciona `refundPayment` **fora da transação SQL** (marcando `refunded_duplicate` ou `duplicate_refund_pending` + `platform_error_events` `critical`); validade nasce em 180d sem `exam_date` e recalcula para `GREATEST(atual, 180d, prova + 30d)` no cadastro/adiamento; estorno/chargeback revoga acesso mantendo financeiro; troca de cargo Pré-Edital transfere acesso sem duplicar venda; recibo aparece em "Minhas Compras" e e-mail.
- **`QHML-010` (LGPD, `PostgresRateLimiter` e KPIs/Erros Admin — `FEAT-003`, `FEAT-009`):** exclusão LGPD (com confirmação + senha) encerra sessões, revoga acessos, anonimiza `users`/comentários e não deixa PII bruta em `webhook_events`/`audit_logs` preservando `orders`/`payments`; `PostgresRateLimiter` retorna `429` sob rajada e limpa registros expirados; dashboard admin exibe todos os KPIs da Seção 12.2 com cortesia 100% separada do faturamento e lista `platform_error_events`.
- **`QHML-011` (Responsividade `360px` e instalabilidade — `INC-001`–`INC-003`):** todas as jornadas principais executam em viewport `360×800` sem overflow horizontal nem sobreposição de elementos clicáveis, com áreas de toque `>= 44×44px` e Web App Manifest válido.
- **`QHML-012` (Homologação de Produção e Lançamento Único — `FEAT-010` / `INC-004`):** produção em HTTPS com domínio + SPF/DKIM/DMARC, `/api/health` monitorado externamente, imagens via R2 e e-mails reais via Resend, **backup automático diário restaurado com sucesso em `<= 4h`**, Lighthouse Mobile 4G atendendo `LCP <= 2,5s`, `INP <= 200ms` e `CLS <= 0,1`, transações reais de teste no Mercado Pago (Pix + Cartão + estorno com revogação automática) comprovadas e acervo inicial revisado de Itaberaí – GO carregado.

---

## 14. Lacunas, bloqueios, riscos residuais e próximas ações

- **Lacunas atuais:**
  - Comandos `QCMD-001`–`QCMD-009` permanecem como `comando a definir` por ausência de codebase (`pre-codebase`); deverão ser preenchidos com comandos reais comprovados assim que `INC-000` criar `package.json`, `drizzle.config.ts`, `playwright.config.*` e `.github/workflows/ci.yml`.
- **Bloqueios intencionais:**
  - `QCMD-009` e `QHML-012` (`FEAT-010` / `INC-004`) permanecem `bloqueado` até o fechamento de `ADR-004` e das dependências externas `D01`–`D06` (sem travar `INC-000`–`INC-003`).
- **Riscos residuais aceitos no MVP:**
  - Qualidade jurídica/pedagógica de questões autorais ou de Legislação Municipal depende de revisão humana criteriosa (`RN08`).
  - Chaves UUIDv4 via CDN para imagens de enunciados aceitam o risco residual de um comprador copiar manualmente a URL avulsa de uma imagem (`ADR-002`).
- **Próximas ações:**
  1. Criar o **Design System e telas-chave no Paper (`apple-design`)** em novo chat (alimentando `QCMD-008` e os tokens de `FND-001`).
  2. Executar **`/pda-increment-zero`** para gerar `docs/planning/TASK_BREAKDOWN.md` (`TASK-INC0-###`) e inicializar `docs/implementation/PROJECT_STATE.md`.
  3. Ao concluir `INC-000`, atualizar a Seção 12 deste documento (`QCMD-001`–`QCMD-007`) com os comandos reais comprovados no repositório e usar a Seção 11 e os `QHML-###` como gate obrigatório em `/pda-prepare`, `/pda-run` e `/pda-validate`.
