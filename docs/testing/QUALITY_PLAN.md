# Quality Plan — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Modo de repositório:** `single-repo` (`.pda-workspace.yaml` — `project_id: aprova-concursos`, `pda: "."`, `app: "."`)
- **Status:** Planejado (aguardando início do codebase em `INC-000` para substituição de `comando a definir` por comandos reais comprovados)
- **Versão:** 1.0
- **Data:** 2026-12-23
- **Fontes obrigatórias e complementares lidas:**
  - `docs/product/PRD.md` (v1.0, 2026-12-22) — requisitos funcionais, regras de negócio (`RN01`–`RN13`), `RNF01`–`RNF06` e critérios de aceite.
  - `docs/architecture/TECHNICAL_PLAN.md` (v1.0, 2026-12-23) — arquitetura modular Next.js + PostgreSQL + Drizzle + Better Auth, portas plugáveis e estratégia de testes.
  - `docs/planning/DEVELOPMENT_PLAN.md` (v1.0, 2026-12-23) — incrementos `INC-000` a `INC-003`, fundações `FND-001`–`FND-003` e features `FEAT-001`–`FEAT-010`.
  - `docs/product/PRD_REVIEW.md` e `docs/architecture/TECHNICAL_PLAN_REVIEW.md` — ressalvas `PRD-RVW-001`–`009` e `TP-RVW-001`–`008` incorporadas nos riscos e critérios.
- **Estado atual do projeto:** `pre-codebase` (nenhum manifest `package.json`, código-fonte, pipeline ou `PROJECT_STATE.md` criado ainda).
- **Nível de confiança:** Alto para priorização de riscos, cobertura proporcional por feature e critérios de homologação; comandos automatizados permanecem integralmente marcados como `comando a definir` até a execução do Incremento 0.

---

## 1. Sumário executivo

Este Quality Plan define uma estratégia de qualidade **enxuta e orientada a riscos reais** para o **Aprova Concursos**, concentrando testes automatizados nas áreas onde uma falha quebra a confiança do produto ou gera dano financeiro/segurança:

1. **Sigilo do gabarito (`RN08`) e proteção de acesso (`ABAC`/`RBAC`)** — impedir vazamento de respostas antes do envio e bloquear acesso a cargos sem `access_grant` ativo.
2. **Integridade do motor de questões e simulados (`RN09`, `RN10`, `TP-RVW-002`)** — vínculo em 2 camadas, retomada de simulados via `attempt_questions`, pontuação simples/ponderada e sanitização contra XSS.
3. **Segurança de mídia local (`TP-RVW-001`) e sessões (`RN07`, `TP-RVW-003`)** — bloqueio de Path Traversal em `/api/media/[...key]` e encerramento controlado de sessões simultâneas.
4. **Confiabilidade financeira Pix (`RN02`–`RN05`, `TP-RVW-004`)** — validação HMAC, idempotência de webhooks, prevenção de corrida na geração do Pix, reconciliação e revogação automática por estorno.
5. **Prontidão de produção (`INC-003`)** — backup/restauração comprovados, HTTPS, monitoramento e desempenho mobile em 4G (`RNF02`).

Como o projeto ainda não possui código iniciado, **nenhum comando foi inventado**: todos os `QCMD-###` constam como `comando a definir` e deverão ser atualizados com evidência real após o `INC-000`.

---

## 2. Objetivos, princípios e escopo

### Objetivos
- Estabelecer critérios verificáveis (`QHML-###`) e gates proporcionais para `INC-000` (Fundação), `INC-001` (Bloco 1A — Estudo/Cortesia), `INC-002` (Bloco 1B — Vitrine/Pix) e `INC-003` (Bloco 1C — Produção).
- Garantir rastreabilidade direta entre riscos (`QRSK-###`), features (`FEAT-001`–`FEAT-010`) e evidências exigidas no `$pda-validate` (P-16).

### Princípios
- **Proporcionalidade ao estágio MVP:** automação obrigatória apenas em regras críticas de negócio, segurança, dados e fluxos E2E centrais; validação manual/exploratória para ajustes visuais e revisão editorial.
- **Zero metas artificiais:** não impor metas arbitrárias de percentual de cobertura de código; exigir cobertura comprovada dos cenários de risco listados em `QRSK-###`.
- **Alinhamento estrito à arquitetura aprovada:** validar apenas tecnologias previstas no `TECHNICAL_PLAN.md` (sem cenários para OAuth, SSO, cartão de crédito, combos, Redis ou modo offline no escopo atual).

### Escopo coberto e excluído
- **Coberto:** `INC-000` (`FND-001`–`FND-003`) e `INC-001` a `INC-003` (`FEAT-001`–`FEAT-010`).
- **Excluído (`não aplicável` nesta fase):** testes de cartão de crédito, combos/cupons, Google OAuth, Service Worker/offline e tutoria IA em tempo real (todos fora da primeira entrega no `PRD.md` Seção 8).

---

## 3. Fontes e premissas confirmadas

- **Arquitetura de código (`TECHNICAL_PLAN.md`):** monólito modular Next.js (App Router) + TypeScript + Tailwind/shadcn + PostgreSQL + Drizzle ORM + Zod + Better Auth (sessões em banco com e-mail/senha, papéis `student` e `admin` — `reviewer` futuro) + portas `StorageProvider`, `EmailProvider` e `PaymentProvider`.
- **Inspeção de codebase:** raiz do repositório verificada em modo somente leitura; **não existe** `package.json`, código-fonte, testes nem workflow de CI criados até o momento (`codebases_inspecionadas: não aplicável`).
- **Premissas de ambiente e domínio:**
  - `INC-000` e `INC-001` executam 100% localmente (PostgreSQL local + disco local + console e-mail); hospedagem de produção está adiada para `FEAT-010` (`INC-003`).
  - Defaults de domínio considerados até eventual alteração formal: estado `pre_edital` suportado, questão em branco no simulado = 0 ponto, questão anulada excluída do denominador, *"somente que errei"* pela última resposta e escolaridade exata + override manual.

---

## 4. Mapa de riscos (`QRSK-###`) e rastreabilidade

| ID | Risco e fonte relacionada | Prob. / Impacto | Camada / Incremento / Alvo | Prevenção, tipo de teste e evidência esperada | Risco residual e dependências |
|---|---|---|---|---|---|
| **`QRSK-001`** | **Vazamento de gabarito ou explicações no cliente antes da resposta/finalização** (`PRD` `RN08`, `RF05`, `RF06`; `TP` Seção 4/9) | Média / Crítico | Domínio + API/DTOs / `INC-001` / `FEAT-004`, `FEAT-005`, `FEAT-007` | Projeção explícita (`QuestionForSolving`) excluindo `is_correct` e explicações; **teste de integração (`obrigatório`)** inspecionando payload JSON/retorno das actions antes da resposta e durante simulado `in_progress`. | Baixo se DTOs tipados e teste de regressão permanecerem no gate. Depende de `FEAT-004`. |
| **`QRSK-002`** | **Bypass de controle de acesso pago/cortesia ou escalação para `/admin`** (`PRD` `RF01`, `RF08`, `RNF03`; `TP` Seção 7) | Média / Crítico | Auth + Serviços / `INC-000`, `INC-001` / `FND-003`, `FEAT-003`, `FEAT-004`, `FEAT-005` | Guards server-side (`requireAdmin`, `requireActivePositionAccess`); **teste de integração (`obrigatório`)** cobrindo anônimo, `student` em `/admin`, acesso ausente, expirado, revogado e usuário suspenso. | Baixo com guard centralizado. Risco residual em novas rotas criadas sem o guard (mitigado por revisão). |
| **`QRSK-003`** | **Path Traversal ou leitura indevida em `GET /api/media/[...key]` e upload malicioso** (`TP-RVW-001`; `TP` Seções 8.1 e 9) | Média / Alto | Storage + Route Handler / `INC-000`, `INC-001` / `FND-002`, `FEAT-002` | Regex/whitelist de `key`, `path.resolve` contido no diretório base sem symlinks, MIME/tamanho validados, `X-Content-Type-Options: nosniff`; **teste de integração de segurança (`obrigatório`)** com payloads `../`, `%2e%2e`, symlinks e MIME inválido. | Baixo em local; revalidar política de bucket/ACL ao migrar para S3/R2 em `FEAT-010`. |
| **`QRSK-004`** | **Perda de questões/ordem ao retomar Simulado Rápido ou erro no cálculo ponderado/anulação** (`PRD` `RF06`, `PRD-RVW-002`; `TP-RVW-002`) | Alta / Alto | Domínio + Persistência / `INC-001` / `FEAT-005` | Tabela snapshot `attempt_questions` + funções puras de pontuação; **testes unitários (`obrigatório`)** para pesos, questões em branco (= 0) e anuladas + **integração (`obrigatório`)** simulando fechamento/retomada e expiração do cronômetro. | Baixo após snapshot congelado. Depende de confirmação final de `AMB-01` na Feature Spec. |
| **`QRSK-005`** | **Erro no vínculo de questões em 2 camadas, duplicidade de alternativa correta ou XSS em enunciados** (`PRD` `RN09`, `RN10`, `RF04`; `TP-RVW-002`, `TP-RVW-008`) | Média / Alto | Domínio + Banco + UI / `INC-001` / `FEAT-002` | Índice único parcial `alternatives (question_id) WHERE is_correct = true`, `position_sample_questions`, `rehype-sanitize`; **unitário + integração (`obrigatório`)** validando seleção geral/municipal/cargo/overrides, schema JSON, constraint de 1 correta e bloqueio de `<script>`/handlers XSS. | Baixo para estrutura; qualidade jurídica/pedagógica das questões permanece dependente de revisão humana (`RN11`). |
| **`QRSK-006`** | **Fraude, duplicidade, corrida (race condition) ou perda de confirmação em pagamentos Pix** (`PRD` `RN02`–`RN05`; `TP-RVW-004`) | Média / Crítico | Billing + Webhooks / `INC-002` / `FEAT-008` | Validação HMAC, tabela idempotente `webhook_events`, consulta dupla na API do Mercado Pago, índice único parcial/lock para Pix pendente (30 min), reconciliação manual e revogação automática em estorno; **integração + contrato (`obrigatório`)** com payloads simulados/Sandbox. | Médio até homologação real em `FEAT-010`. Depende de credenciais Sandbox e verificação de campos `payer` no Mercado Pago. |
| **`QRSK-007`** | **Falha no limite de sessões simultâneas sem aviso amigável ou abuso/scraping** (`PRD` `RN07`, `RNF03`; `TP-RVW-003`) | Média / Médio | Auth + Security / `INC-002` / `FEAT-009` | Persistência temporária do motivo de revogação da sessão + rate limiting em login/checkout/questões; **teste de integração (`obrigatório`)** validando 2º login derrubando 1º com mensagem específica e retorno `429` sob rajada. | Rate limit em memória não compartilha estado entre múltiplas instâncias (aceito para nó único no MVP). |
| **`QRSK-008`** | **Quebra de layout mobile (360px), falha de SEO/Open Graph ou lentidão em 4G** (`PRD` `RNF01`, `RNF02`, `RNF05`; `TP-RVW-006`) | Média / Médio | UI + SSR / `INC-001`–`INC-003` / `FEAT-004`, `FEAT-005`, `FEAT-007`, `FEAT-010` | Layout mobile-first + SSR/Open Graph; **E2E Playwright em 360px (`obrigatório` em 1A/1B)** + **auditoria Lighthouse 4G (`obrigatório` em `FEAT-010`)**. | Médio em dispositivos reais de baixa potência (mitigado por validação manual em smartphone real antes da venda aberta). |
| **`QRSK-009`** | **Quebra de build no CI sem banco conectado ou perda de dados em produção sem restore testado** (`PRD` `RNF04`; `TP-RVW-006`) | Média / Alto | CI + Infra / `INC-000`, `INC-003` / `FND-001`, `FEAT-007`, `FEAT-010` | Rotas DB marcadas `force-dynamic` para build seguro + service container Postgres no CI para integração + **teste real de backup e restauração (`obrigatório` em `FEAT-010`)**. | Bloqueado para produção até fechamento da `ADR-004` em `INC-003`. |
| **`QRSK-010`** | **Não conformidade LGPD (exclusão de conta) ou demora em Notice & Takedown** (`PRD` `RN12`, `RNF06`; `PRD-RVW-009`) | Baixa / Alto | Auth + Admin / `INC-002` / `FEAT-007`, `FEAT-009` | Anonimização transacional de PII preservando `orders`/`payments` + ação rápida de arquivamento auditada; **teste de integração (`obrigatório`)** + checagem manual das páginas legais antes da compra. | Depende de publicação dos textos jurídicos finais (`D05`). |

---

## 5. Estratégia por camada e tipos de teste

Estratégia definida exclusivamente para as camadas aprovadas no `TECHNICAL_PLAN.md`:

| Camada | Tipo de teste / validação | Classificação | Foco principal |
|---|---|---|---|
| **Domínio puro** (`src/modules/*` regras e cálculos) | Testes unitários (Vitest) | `obrigatório` | Pontuação simples/ponderada, anulação/em branco, vínculo em 2 camadas, cálculo de validade (`max(exam_date + 30d, 180d)`), schemas Zod (importação JSON e gate editorial). |
| **Persistência e Serviços** (Drizzle + PostgreSQL de teste) | Testes de integração (Vitest + Postgres) | `obrigatório` | Guards RBAC/ABAC (`access_grants`), sigilo de gabarito, retomada de simulado (`attempt_questions`), índice único de alternativa correta, versionamento, filtro de erros, anonimização LGPD, sessões simultâneas. |
| **Contratos e Webhooks** (`/api/*`, `StorageProvider`, `PaymentProvider`, CLI) | Testes de contrato / integração | `obrigatório` (nas rotas críticas) | `/api/health`, segurança anti-Path Traversal em `/api/media`, assinatura HMAC + idempotência + race condition de Pix, contrato `QuestionBatchImportSchema` compartilhado com `scripts/content-cli`. |
| **Fluxos críticos ponta a ponta (UI + Servidor)** | Testes E2E (Playwright, viewport 360px) | `obrigatório` (somente 3–4 fluxos críticos) | (1) Aluno cortesia: login → Modo Estudo → Simulado (fechar/retomar/finalizar) → Desempenho; (2) Admin: importar JSON → aprovar → conceder cortesia → resolver reporte; (3) Visitante: degustação 5 questões sem login → início de checkout Pix simulado. |
| **UI, Responsividade e Curadoria** | Validação exploratória/manual em celular real | `recomendado` (obrigatório antes de abrir vendas) | Leitura de enunciados longos, imagens e texto-base em smartphone Android/iOS real; conferência manual dos 6 critérios em questões assistidas por IA. |
| **Carga / Stress distribuído** | Testes de carga (k6/Artillery) | `futuro` | `Não aplicável` ao MVP (tráfego inicial municipal coberto por índices SQL e nó único); reavaliar na Fase 2/3 se houver picos estaduais. |

---

## 6. Segurança, autenticação, dados e logs

Alinhado estritamente ao `TECHNICAL_PLAN.md` Seções 7, 9 e 10 (**Better Auth com e-mail/senha + sessões em PostgreSQL + cookies HTTP-only + RBAC `student`/`admin` + ABAC `access_grants`** — sem cenários de OAuth, SSO ou API key):

### Cenários mínimos obrigatórios de identidade e autorização
1. **Acesso sem credencial:** rotas `/estudar/*`, `/simulados/*`, `/conta`, `/admin/*` e Server Actions protegidas recusam requisições sem sessão (`401` ou redirecionamento seguro sem vazar dados).
2. **Credencial inválida:** login com senha incorreta ou e-mail inexistente retorna erro genérico (sem enumeração de contas) e não cria sessão.
3. **Usuário sem permissão:**
   - `student` tentando acessar `/admin/*` ou invocar Server Actions administrativas recebe `403`.
   - `student` autenticado sem `access_grant` ativo (ausente, `expired`, `revoked` ou `user.status = suspended`) recebe `403` ao tentar ler questões pagas, enviar resposta ou iniciar simulado daquele cargo.
   - Visitante anônimo tentando acessar qualquer questão fora das 5 cadastradas em `position_sample_questions` recebe `401/403`.
4. **Usuário autorizado:** `student` com `access_grant` ativo (`paid` ou `courtesy`) acessa apenas os cargos liberados; `admin` acessa painel administrativo com registro em `audit_logs`.
5. **Sessões simultâneas (`FEAT-009`):** login adicional acima de `MAX_CONCURRENT_SESSIONS` encerra sessão mais antiga e exibe aviso específico ao dispositivo desconectado.

### Dados, sigilo e logs
- **Sigilo de gabarito:** teste automatizado garante ausência das propriedades `is_correct` e campos de explicação nos payloads de leitura durante resolução (`QuestionForSolving`).
- **Higiene de logs (`obrigatório`):** verificação de código e testes garantindo que senhas, tokens de sessão, `BETTER_AUTH_SECRET`, `DATABASE_URL`, segredos HMAC e payloads integrais sensíveis nunca sejam escritos no logger estruturado.
- **Integridade de banco:** validação via teste de integração da constraint de alternativa correta única (`TP-RVW-008`) e da unicidade em `webhook_events` e Pix pendente (`TP-RVW-004`).

---

## 7. Uploads, UI e acessibilidade

Aplicável ao projeto (há upload de imagens de capa/enunciado/texto-base e interface web mobile-first):

- **Validação de upload e entrega de arquivos (`obrigatório` em `FND-002` e `FEAT-002`):**
  - Aceitar apenas MIME types de imagem permitidos (`image/jpeg`, `image/png`, `image/webp`) com validação de tamanho máximo (ex.: 2 MB) e geração de chave UUID não previsível.
  - Testar explicitamente rejeição de arquivos não-imagem, arquivos acima do limite e tentativas de Path Traversal (`../`, barras invertidas, caminhos absolutos) em `GET /api/media/[...key]`.
- **Responsividade mobile (`obrigatório` em `FEAT-004`, `FEAT-005`, `FEAT-007`):**
  - Verificação automatizada (Playwright) e visual em viewport **360×800** garantindo ausência de rolagem horizontal indesejada em enunciados, textos-base compartilhados, imagens e botões de alternativa.
- **Estados de interface (`recomendado` / verificado nas telas críticas):**
  - Toda tela de listagem, estudo, simulado e checkout deve apresentar explicitamente os 4 estados: *carregando (loading)*, *vazio (empty state útil)*, *erro amigável com recuperação* e *sucesso*.
- **Acessibilidade básica (`recomendado`):**
  - Uso dos primitivos acessíveis do shadcn/ui (Radix), navegação por teclado em formulários/alternativas, `alt` descritivo em imagens de enunciado, contraste legível e áreas de toque confortáveis no celular.

---

## 8. Ambientes, dados de teste e evidências

- **Ambientes previstos:**
  1. **Local de desenvolvimento (`INC-000`+):** Next.js local + PostgreSQL local (Docker Compose ou nativo) + `LocalDiskStorageProvider` + `ConsoleEmailProvider`.
  2. **Banco isolado de testes (Vitest/Playwright):** schema/database PostgreSQL dedicado de teste (`DATABASE_URL_TEST`) limpo por suite/transação para nunca contaminar dados locais.
  3. **Homologação Pix (`INC-002`):** credenciais Sandbox do Mercado Pago + `MockPaymentAdapter` para testes determinísticos em CI.
  4. **Produção (`INC-003` — `bloqueado` até `ADR-004`):** ambiente final com HTTPS, storage cloud, e-mail real e backup/restore validados.
- **Dados de teste (fixtures/seed determinístico):**
  - Massa sintética mínima (sem PII real): 1 banca, 1 concurso `pre_edital` (Itaberaí – GO), 2 cargos de escolaridades distintas, 3 disciplinas com pesos, 15+ questões publicadas (incluindo 1 texto-base compartilhado, 1 imagem, 1 anulada e 5 amostras em `position_sample_questions`), 1 usuário `admin`, 1 `student` com cortesia e 1 `student` sem acesso.
- **Evidências exigidas no `$pda-validate` (P-16):** saída real dos comandos executados (sem logs forjados), relatório de testes passando, checagem de `git diff` no escopo da task e, para tarefas de UI/produção, validação em 360px / evidência de restore/Lighthouse quando aplicável.

---

## 9. Estratégia do Incremento 0 (`INC-000`)

Validação mínima e objetiva para encerrar `INC-000` (`FND-001`, `FND-002`, `FND-003`) sem burocracia:

- **`FND-001` (`obrigatório`):** `lint`, `typecheck`, teste smoke unitário Vitest e `next build` passando sem `DATABASE_URL` configurada; workflow de CI verde no GitHub Actions.
- **`FND-002` (`obrigatório`):** migration inicial aplicada em PostgreSQL local limpo; `GET /api/health` retornando `200 OK` (e `503` se desconectado); teste de upload/leitura local + bloqueio de Path Traversal em `GET /api/media/[...key]`.
- **`FND-003` (`obrigatório`):** testes de integração de cadastro, login, credencial inválida, link de recuperação logado no `ConsoleEmailProvider`, bloqueio de `student`/anônimo em rota `/admin` e permissão para `admin`.

---

## 10. Estratégia dos incrementos futuros e regressão

- **Suíte de regressão contínua (executada a cada PR / encerramento de feature):**
  - *Após `INC-000`:* auth/RBAC + anti-Path Traversal + `lint`/`typecheck`/`build`.
  - *Após `INC-001`:* soma-se regressão automática de `requireActivePositionAccess`, sigilo de gabarito, vínculo em 2 camadas, pontuação/pesos/retomada de simulado e E2E mobile de estudo/simulado.
  - *Após `INC-002`:* soma-se regressão de isolamento da degustação, webhook Pix (HMAC/idempotência/corrida/estorno), limite de sessões simultâneas e anonimização LGPD.
- **Gate de promoção entre incrementos:**
  - `INC-001` → uso real por testadores cortesia: exige todos os gates de `FEAT-001`–`FEAT-005` verdes + validação manual em celular real com lote inicial revisado.
  - `INC-002` → `INC-003`: exige aprovação de `FEAT-007`–`FEAT-009` + fechamento de `ADR-004`.
  - `INC-003` → abertura comercial pública: exige teste real de restore de backup, HTTPS, monitoramento `/api/health`, Lighthouse 4G e ciclo Pix real (compra + estorno/revogação).

---

## 11. Matriz de qualidade por `FEAT-###`

| Feature | Incremento | Unitário | Integração / Contrato | E2E (360px) | Manual / Exploratório | Riscos cobertos |
|---|---|---|---|---|---|---|
| `FEAT-001` (Catálogo/Matriz) | `INC-001` | `recomendado` | `obrigatório` (CRUD, slugs, RBAC) | `não aplicável` | `recomendado` | `QRSK-002` |
| `FEAT-002` (Questões/Importador/Curadoria) | `INC-001` | `obrigatório` (2 camadas, Zod, XSS) | `obrigatório` (import, índice único, upload, versionamento) | `recomendado` | `obrigatório` (revisão 6 critérios) | `QRSK-003`, `QRSK-005` |
| `FEAT-003` (Usuários/Cortesia/ABAC) | `INC-001` | `recomendado` | `obrigatório` (`requireActivePositionAccess`, auditoria) | `não aplicável` | `recomendado` | `QRSK-002` |
| `FEAT-004` (Modo Estudo/Reportes/Desempenho) | `INC-001` | `obrigatório` (estatísticas, 3 fracos) | `obrigatório` (sigilo gabarito, filtro erros, reportes) | `obrigatório` | `obrigatório` (celular real) | `QRSK-001`, `QRSK-002`, `QRSK-008` |
| `FEAT-005` (Modo Simulado 2 formatos) | `INC-001` | `obrigatório` (pesos, em branco, anulada) | `obrigatório` (retomada `attempt_questions`, timer, sigilo) | `obrigatório` | `obrigatório` (celular real) | `QRSK-001`, `QRSK-004`, `QRSK-008` |
| `FEAT-006` (Script CLI IA offline) | `INC-001` | `obrigatório` (output válido no schema, mock LLM) | `não aplicável` | `não aplicável` | `obrigatório` (revisão humana do JSON gerado) | `QRSK-005` |
| `FEAT-007` (Vitrine SEO/Degustação/Legais) | `INC-002` | `não aplicável` | `obrigatório` (isolamento 5 amostras, build sem DB) | `obrigatório` | `obrigatório` (preview WhatsApp/OG, textos legais) | `QRSK-001`, `QRSK-008`, `QRSK-009`, `QRSK-010` |
| `FEAT-008` (Checkout Pix/Webhooks/Prorrogação) | `INC-002` | `obrigatório` (validade 180d/30d, prorrogação) | `obrigatório` (HMAC, idempotência, corrida Pix, estorno, reconciliação) | `obrigatório` (checkout mock/sandbox) | `obrigatório` (Sandbox MP) | `QRSK-002`, `QRSK-006` |
| `FEAT-009` (Sessões/Rate Limit/LGPD/Takedown) | `INC-002` | `recomendado` | `obrigatório` (sessão+aviso, 429, LGPD, takedown) | `recomendado` | `recomendado` | `QRSK-007`, `QRSK-010` |
| `FEAT-010` (Infra/Deploy Produção) | `INC-003` | `não aplicável` | `obrigatório` (adaptadores S3/Resend, `/api/health`) | `recomendado` (smoke prod) | `obrigatório` (restore DB, Lighthouse 4G, Pix real) | `QRSK-003`, `QRSK-006`, `QRSK-008`, `QRSK-009` |

---

## 12. Comandos reais (`QCMD-###`) e quality gates

> **Estado atual:** codebase ainda não iniciado (`pre-codebase`). Conforme o contrato PDA P-08, **nenhum comando real foi inventado** — todos constam abaixo como `comando a definir` até que `INC-000` crie `package.json`, `drizzle.config.ts` e `.github/workflows/`.

| ID | Comando e diretório | Finalidade e risco coberto | Evidência atual | Status | Classificação |
|---|---|---|---|---|---|
| `QCMD-001` | `comando a definir` (raiz `.`) | Lint de código/estilo (`FND-001`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-002` | `comando a definir` (raiz `.`) | Verificação estrita TypeScript (`FND-001`, DTOs seguros `QRSK-001`) | `package.json` / `tsconfig.json` inexistentes | `comando a definir` | `obrigatório` |
| `QCMD-003` | `comando a definir` (raiz `.`) | Suíte de testes unitários Vitest (`QRSK-004`, `QRSK-005`, `QRSK-006`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-004` | `comando a definir` (raiz `.`) | Suíte de testes de integração Vitest + PostgreSQL de teste (`QRSK-001`–`QRSK-007`, `QRSK-010`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-005` | `comando a definir` (raiz `.`) | Build de produção Next.js seguro sem `DATABASE_URL` (`QRSK-009`) | `package.json` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-006` | `comando a definir` (raiz `.`) | Aplicação de migrations Drizzle em banco limpo (`FND-002`, `QRSK-005`) | `drizzle.config.ts` inexistente | `comando a definir` | `obrigatório` |
| `QCMD-007` | `comando a definir` (raiz `.`) | Suíte E2E Playwright em viewport mobile 360px (`QRSK-008`) | `playwright.config.*` inexistente | `comando a definir` | `obrigatório` (a partir de `FEAT-004`) |
| `QCMD-008` | `comando a definir` (ambiente prod) | Auditoria Lighthouse mobile 4G em páginas públicas/estudo (`QRSK-008`) | `INC-003` não iniciado | `comando a definir` | `bloqueado` *(desbloqueado em `FEAT-010`)* |

### Quality Gates definidos
- **Gate de Task (`$pda-validate`):** `QCMD-001` (lint) + `QCMD-002` (typecheck) + testes unitários/integração afetados (`QCMD-003`/`QCMD-004`) verdes.
- **Gate de Feature (`FEAT-###`):** Gate de Task + `QCMD-005` (build) + `QCMD-006` (migrations em banco limpo, se houver alteração de schema) + `QCMD-007` (E2E quando obrigatório na Seção 11).
- **Gate de Produção (`INC-003`):** todos os gates anteriores + `QCMD-008` (Lighthouse 4G) + evidência de backup/restore + homologação real de Pix/estorno.

---

## 13. Critérios de validação/homologação (`QHML-###`)

- **`QHML-001` (Fundação e saúde local — `INC-000`):** em ambiente local limpo, banco sobe, migrations aplicam sem erro, `GET /api/health` responde `200 OK`, `lint`/`typecheck`/`test`/`build` passam sem banco no build e tentativas de Path Traversal em `GET /api/media/[...key]` retornam `400/403`.
- **`QHML-002` (Autenticação e controle de acesso — `FND-003`, `FEAT-003`):** rotas `/admin/*` retornam `401/403` para anônimo e `student`; acesso a questões/simulados de um cargo é negado (`403`) sem `access_grant` ativo (ou quando expirado/revogado/usuário suspenso) e liberado quando `active` (`paid` ou `courtesy`), com registro em `audit_logs`.
- **`QHML-003` (Sigilo de gabarito — `FEAT-004`, `FEAT-005`, `FEAT-007`):** respostas HTTP/Server Actions que retornam questões para resolução (degustação, Modo Estudo antes do envio e Modo Simulado `in_progress`) não contêm `is_correct` nem explicações no payload; explicações só aparecem após resposta/finalização.
- **`QHML-004` (Curadoria, vínculo e integridade de questões — `FEAT-002`, `FEAT-006`):** importação de lote JSON (incluindo saída do CLI) bloqueia itens inválidos indicando erro por linha e salva itens válidos como `draft`; publicação exige preenchimento dos 6 critérios com `reviewed_by`/`reviewed_at`; banco rejeita 2 alternativas `is_correct = true` na mesma questão; sanitização neutraliza `<script>`/`onerror` em Markdown; vínculo em 2 camadas retorna apenas questões elegíveis + overrides.
- **`QHML-005` (Estudo, Simulado retomável e Pontuação — `FEAT-004`, `FEAT-005`):** no Modo Estudo, filtro *"somente que errei"* exibe questões cuja última resposta foi errada e as remove após acerto; painel exibe aproveitamento geral/disciplina/assunto e 3 pontos mais fracos; nos Simulados Oficial e Rápido, fechar e reabrir o navegador restaura exatamente as mesmas questões (`attempt_questions`) e tempo restante; pontuação final calcula corretamente pesos, questões em branco (= 0) e anuladas (excluídas do denominador).
- **`QHML-006` (Vitrine pública, pré-edital e degustação — `FEAT-007`):** páginas de concurso/cargo exibem contagem real de questões por disciplina, aviso explícito quando `status = pre_edital`, preço R$ 19,90, regra de validade e tags Open Graph (título, descrição, imagem); visitante sem login conclui exatamente as 5 questões de `position_sample_questions` e recebe `401/403` para qualquer questão fora da amostra.
- **`QHML-007` (Ciclo financeiro Pix, validade e revogação — `FEAT-008`):** 2 requisições simultâneas de checkout Pix para o mesmo cargo geram no máximo 1 cobrança `pending` (reaproveitada por 30 min); webhook com HMAC inválido é rejeitado (`401`); webhook válido repetido é idempotente; pagamento aprovado libera `access_grant` com validade `max(exam_date + 30d, 180d)` (inclusive sem `exam_date`); botão de reconciliação confirma pedido pendente pago; reembolso/chargeback revoga o acesso imediatamente com `audit_logs`; atualização de `exam_date` prorroga acessos vinculados em lote.
- **`QHML-008` (Sessões simultâneas, proteção anti-abuso e LGPD/Takedown — `FEAT-009`):** novo login acima de `MAX_CONCURRENT_SESSIONS` invalida sessão anterior e exibe aviso específico ao dispositivo desconectado; excesso de chamadas em login/checkout/questões retorna `429`; exclusão LGPD anonimiza PII preservando registros fiscais; Takedown despublica questão imediatamente com auditoria.
- **`QHML-009` (Experiência mobile 360px — `FEAT-004`, `FEAT-005`, `FEAT-007`):** fluxos principais (degustação, Modo Estudo com imagem/texto-base, Simulado e checkout Pix) executam em viewport `360×800` sem rolagem horizontal e sem sobreposição de elementos clicáveis.
- **`QHML-010` (Homologação de produção — `FEAT-010` / `INC-003`):** deploy publicado em HTTPS, `/api/health` monitorado externamente, backup do PostgreSQL restaurado com sucesso em teste documentado, Lighthouse mobile 4G atendendo `LCP < 2,5s` e `INP < 200ms`, e transação Pix real de teste aprovada, liberada e estornada com revogação automática verificada.

---

## 14. Lacunas, bloqueios, riscos residuais e próximas ações

- **Lacunas atuais:**
  - Comandos `QCMD-001`–`QCMD-008` ainda são `comando a definir` por ausência de codebase; deverão ser atualizados neste documento assim que o `INC-000` criar os scripts reais no `package.json`.
  - Infraestrutura de produção (`QCMD-008`, `QHML-010`) está intencionalmente `bloqueado` até o fechamento da `ADR-004` em `INC-003`.
- **Riscos residuais aceitos no MVP:**
  - Qualidade jurídica e pedagógica de questões de Legislação Municipal depende de revisão humana criteriosa (não substituível por testes automatizados).
  - Rate limit em memória (`FEAT-009`) não sincroniza entre múltiplas instâncias (adequado para instância única inicial).
  - Decisão sobre recálculo retroativo de gabarito (Nível 2) permanece condicional até `FEAT-009`.
- **Próximas ações:**
  1. Confirmar com o dono do produto a disponibilidade de Docker/PostgreSQL local e aprovar o avanço para o Incremento 0 (`$pda-increment-zero`).
  2. Após concluir `INC-000`, atualizar a Seção 12 (`QCMD-001`–`QCMD-007`) com os comandos reais comprovados no `package.json` e pipelines.
  3. Utilizar a Matriz da Seção 11 e os critérios `QHML-###` como referência obrigatória nas execuções de `$pda-prepare`, `$pda-run` e `$pda-validate`.
