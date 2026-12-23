# Revisão Crítica do Plano Técnico — Aprova Concursos

## Cabeçalho da revisão

- **Produto:** Aprova Concursos
- **Versão do Plano Técnico revisada:** 1.0 (`docs/architecture/TECHNICAL_PLAN.md`, data 2026-12-23)
- **Data da revisão:** 2026-12-23
- **Revisor:** Arquiteto revisor e especialista em segurança (Contrato PDA P-04)
- **Fontes verificadas:**
  - `docs/architecture/TECHNICAL_PLAN.md` (v1.0 — leitura integral, 418 linhas).
  - `docs/product/PRD.md` (v1.0 — leitura integral, 420 linhas).
  - `docs/product/PRD_REVIEW.md` (`aprovado com ressalvas` — leitura integral).
  - `docs/inputs/ARCHITECTURE_STANDARDS.md` (template inicial sem stack preenchida — leitura integral).
  - `.pda-workspace.yaml` (`single-repo`, `project_id: aprova-concursos`).
- **Fontes não verificadas:**
  - `ADRs existentes` — ausentes (nenhuma ADR criada ainda; `ADR-001` a `ADR-004` constam apenas como sugeridas).
  - `Diretrizes do solicitante na sessão` — citadas no cabeçalho do Plano Técnico sem documento versionado dedicado em `docs/inputs/`.
- **Conclusão:** `aprovado com ressalvas`

---

## 1. Aderência ao PRD

### Pontos fortes
- Cobertura consistente de todos os blocos funcionais do `PRD.md` (`RF01`–`RF08`) e dos requisitos não funcionais (`RNF01`–`RNF06`), incluindo sigilo de gabarito (`RN08`), confirmação dupla de Pix (`RN03`), vínculo de questões em 2 camadas (`RN09`), governança editorial de IA offline (`RN11`), LGPD e Notice & Takedown (`RN12`).
- Respeito integral ao gate de entrada (`PRD_REVIEW.md` aprovado com ressalvas), trazendo explicitamente as ressalvas `PRD-RVW-001` a `PRD-RVW-009` para tratamento transparente sem escondê-las.
- Respeito rigoroso à diretriz do solicitante de viabilizar desenvolvimento 100% local e adiar a topologia de infraestrutura de produção para um bloco dedicado (`Bloco 1C`).

### Achados

#### `TP-RVW-005` — Defaults técnicos antecipando ressalvas de produto ainda não formalizadas no PRD
- **Severidade:** `média`
- **Evidência:** `TECHNICAL_PLAN.md` (Seção 1, linhas 34–38; Seção 17, linhas 371–380; Seção 19.2, itens 2–3) propõe operar inicialmente com 2 perfis (`student`/`admin`), modo `pre_edital` e adiamento/simplificação do Nível 2 de versionamento (recálculo retroativo de gabarito), enquanto `docs/product/PRD.md` ainda mantém `reviewer`, Nível 2 na Primeira Entrega (Seção 7.4) e `CONF-01` aberto.
- **Impacto:** pode gerar divergência entre o `PRD.md` e o `DEVELOPMENT_PLAN.md` na hora de definir critérios de aceite das features se a confirmação humana não ficar registrada antes da decomposição.
- **Recomendação objetiva:** confirmar explicitamente com o dono do produto as pendências 1, 2 e 3 da Seção 19.2 do Plano Técnico antes de gerar o `DEVELOPMENT_PLAN.md`, registrando a decisão nas specs ou em atualização leve do PRD.
- **Bloqueia o avanço:** `não`
- **Justificativa:** o Plano Técnico classifica corretamente esses itens como `Decisão recomendada` e `Pendência` (não como fato aprovado) e mantém o modelo extensível para ambos os cenários (`role` extensível a `reviewer` e coluna `recalculated_at` prevista).

---

## 2. Aderência aos padrões do projeto

### Pontos fortes
- Aderência integral ao modo `single-repo` de `.pda-workspace.yaml` e aos princípios gerais presentes em `docs/inputs/ARCHITECTURE_STANDARDS.md` (Seções 1, 2, 4 e 5): separação entre `docs/` e código, recusa a microserviços prematuros, `.env` fora do Git e validação/autorização estritamente no servidor.
- Tratamento adequado do fato de `ARCHITECTURE_STANDARDS.md` ainda estar em template inicial (`TODO`/`a definir`), propondo stack com alternativas e trade-offs explícitos.

### Achados
Nenhum achado com as fontes verificadas.

---

## 3. Organização do repositório e separação de camadas

### Pontos fortes
- Estrutura limpa em `single-repo` (`src/app`, `src/modules/*`, `src/lib/*`, `src/components`, `scripts/content-cli/`, `tests/`), com fronteiras claras entre camada de entrega UI, módulos de domínio e adaptadores externos.
- Isolamento do script CLI editorial de IA (`scripts/content-cli/`) fora do bundle web de produção, protegendo contra vazamento acidental de chaves ou custo variável em runtime.
- Separação estrutural de DTOs (`QuestionForSolving` vs. `QuestionWithAnswer`) como defesa em nível de tipagem contra vazamento de gabarito.

### Achados
Nenhum achado com as fontes verificadas.

---

## 4. Simplicidade vs overengineering

### Pontos fortes
- Excelente contenção de complexidade: monólito modular único em Next.js + PostgreSQL, sem microserviços, sem Redis/filas prematuras, sem BaaS acoplado e com apenas 3 portas leves (`StorageProvider`, `PaymentProvider`, `EmailProvider`) estritamente justificadas pela necessidade real de rodar local hoje e decidir a hospedagem no Bloco 1C.
- Proposta lúcida de adiar o recálculo retroativo de gabarito (Nível 2) e manter IA exclusivamente offline/CLI.

### Achados

#### `TP-RVW-007` — Risco leve de antecipar adaptadores do Bloco 1B no Incremento 0
- **Severidade:** `baixa`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 4 (linha 122) lista `MockPaymentAdapter` e Seção 17 (`INC0`, linha 370) agrupa adaptadores e estrutura completa logo na fundação.
- **Impacto:** baixo; implementar `PaymentProvider`/`MockPaymentAdapter` e rate limiter antes do Bloco 1B gera código ocioso durante todo o Bloco 1A (que usa apenas acesso cortesia).
- **Recomendação objetiva:** no `pda:increment-zero`, criar apenas as fundações realmente usadas no Bloco 1A (`db`, `auth`, `LocalDiskStorageProvider`, `ConsoleEmailProvider`, `/api/health`), deixando `PaymentProvider` e rate limiter comercial para a entrada do Bloco 1B.
- **Bloqueia o avanço:** `não`
- **Justificativa:** trata-se apenas de sequenciamento de implementação no Roadmap/Incremento 0, sem impacto estrutural no desenho.

---

## 5. Contratos, APIs e acoplamento

### Pontos fortes
- Uso coerente de Server Components/Server Actions validadas por Zod para fluxos internos, reservando Route Handlers HTTP apenas para Better Auth, webhook externo, polling de pedido, healthcheck e mídia local.
- Isolamento das chaves relativas de imagem (`image_key` em vez de URL fixa) permite migrar de disco local para R2/S3/Supabase Storage sem migração de dados.
- Contrato explícito de validação em lote (`QuestionBatchImportSchema`) forçando status inicial `draft` antes da aprovação humana.

### Achados

#### `TP-RVW-004` — Lacunas no contrato de checkout Pix contra concorrência, expiração e dados obrigatórios do pagador
- **Severidade:** `média`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 6.1 (`orders`/`payments`, linhas 191–192) e Seção 8.2 (`PaymentProvider.createPixCharge`, linhas 236–240) frente ao `PRD.md` (`RN02`, `RN03`).
- **Impacto:** (a) sem trava transacional ou índice único parcial em `orders` (`user_id`, `position_id` onde `status = 'pending'`), dois cliques simultâneos no botão "Gerar Pix" podem criar duas cobranças Pix paralelas (race condition); (b) o Plano não define se a transição `pending → expired` após 30 minutos é avaliada sob demanda (`pix_expires_at < NOW()`) ou por rotina periódica; (c) `createPixCharge` não contempla campo opcional de documento (`payerIdentification`/CPF) caso o Mercado Pago passe a exigi-lo ou recomendá-lo em produção.
- **Recomendação objetiva:** na especificação do Bloco 1B, adotar expiração avaliada sob demanda (`pix_expires_at < NOW()`), índice único parcial/lock transacional contra duplo clique na geração de Pix e confirmar na documentação oficial do Mercado Pago os campos obrigatórios de `payer` para Pix antes de codar `MercadoPagoPixAdapter`.
- **Bloqueia o avanço:** `não`
- **Justificativa:** o problema concentra-se exclusivamente no Bloco 1B (comercialização Pix) e não impede o Roadmap, o Incremento 0 nem o Bloco 1A.

---

## 6. Dados, segurança, privacidade e auditoria

### Pontos fortes
- Modelo relacional bem normalizado, com `audit_logs` cobrindo operações administrativas sensíveis, `webhook_events` garantindo idempotência de notificações financeiras e `user_answers` preservando histórico imutável.
- Medidas sólidas de segurança de aplicação: consultas parametrizadas (Drizzle), sanitização de Markdown (`rehype-sanitize`), projeção explícita sem `is_correct` em DTOs de resolução e plano claro de anonimização de PII para LGPD preservando registros fiscais.

### Achados

#### `TP-RVW-001` — Risco de *Path Traversal* e política de visibilidade indefinida em `GET /api/media/[...key]`
- **Severidade:** `alta`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 6.2 (linha 198), Seção 8.1 (linha 233: `GET /api/media/[...key]`) e Seção 9 (linha 260).
- **Impacto:** uma rota catch-all servindo arquivos de disco local (`LocalDiskStorageProvider`) sem restrição explícita contra sequências de escape (`..`, barras invertidas, symlinks e validação de prefixo resolvido) abre vulnerabilidade grave de leitura arbitrária de arquivos (*Path Traversal*). Adicionalmente, não está definida a política de visibilidade entre imagens públicas (capas e amostras) e imagens de enunciados de questões pagas (se exigem autenticação/acesso ao cargo ou se usam chaves UUID não enumeráveis em bucket público).
- **Recomendação objetiva:** exigir na especificação de `StorageProvider`: (1) validação estrita de `key` (whitelist alfanumérica/UUID + `path.resolve` contido estritamente no diretório base sem seguir symlinks); (2) cabeçalhos seguros (`X-Content-Type-Options: nosniff`, `Content-Type` validado); e (3) decisão explícita de visibilidade separando prefixos `public/` (capas) e `questions/` (com verificação de acesso ou UUID não enumerável documentado como risco aceito).
- **Bloqueia o avanço:** `não`
- **Justificativa:** não invalida a arquitetura de portas (`StorageProvider`); é um requisito de segurança obrigatório a ser incluído na Feature Spec de mídia/questões e verificado por teste automatizado no `QUALITY_PLAN.md`.

#### `TP-RVW-002` — Lacunas no modelo lógico para retomada do Simulado Rápido e degustação de 5 questões por cargo
- **Severidade:** `alta`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 6.1 — `questions` (linha 181: flag única `is_free_sample`), `mock_exams` / `attempts` / `user_answers` (linhas 186–189) frente ao `PRD.md` (`RF02`, `RF06` e critério 18.6).
- **Impacto:**
  1. **Retomada do Simulado Rápido por Disciplina:** quando o aluno inicia um simulado rápido dinâmico (`mock_exam_id` nulo) e fecha o celular antes de responder todas as questões, `user_answers` só contém o que já foi respondido — **sem uma tabela de snapshot (`attempt_questions` com `attempt_id`, `question_id`, `sort_order`, `weight`), o sistema perde a lista exata e a ordem das questões pendentes ao retomar a tentativa**.
  2. **Degustação por cargo (`is_free_sample`):** como questões gerais (`scope = general`) são compartilhadas entre cargos (`RN09`), um booleano único em `questions` não permite definir com precisão quais exatamente são as **5 questões demonstrativas de cada cargo** sem colisão entre cargos que compartilham a mesma disciplina.
- **Recomendação objetiva:** adicionar no modelo físico antes das migrations do Bloco 1A: (a) tabela `attempt_questions (attempt_id, question_id, sort_order, weight)` gravando o conjunto congelado de questões de toda tentativa de simulado (oficial ou rápido); e (b) tabela `position_sample_questions (position_id, question_id, sort_order)` (ou equivalente) substituindo/complementando `is_free_sample` para curadoria exata das 5 questões de degustação por cargo.
- **Bloqueia o avanço:** `não`
- **Justificativa:** ambos os ajustes são aditivos e localizados no schema relacional do módulo `questions`/`study`, não alterando a arquitetura geral nem impedindo a criação do Roadmap e do Incremento 0, desde que incorporados antes das migrations do Bloco 1A.

#### `TP-RVW-008` — Integridade de gabarito único pode ser garantida no próprio banco de dados
- **Severidade:** `baixa`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 6.1 (`alternatives`, linha 182) cita a restrição de domínio de exatamente 1 alternativa `is_correct = true` por questão publicada, sem especificar constraint no PostgreSQL.
- **Impacto:** baixo; validar apenas na camada de aplicação expõe a condição de corrida ou bug de edição concorrente que marque duas alternativas corretas.
- **Recomendação objetiva:** criar índice único parcial no PostgreSQL (`UNIQUE (question_id) WHERE is_correct = true`) nas migrations de `alternatives`, mantendo a validação de presença de ao menos 1 correta na publicação da questão.
- **Bloqueia o avanço:** `não`
- **Justificativa:** otimização de integridade defensiva aplicável diretamente na migration de `alternatives`.

---

## 7. Identidade e autorização

### Pontos fortes
- Estratégia clara e sem vendor lock-in: sessões persistidas em PostgreSQL com cookies HTTP-only (`Secure` em produção, `SameSite=Lax`) gerenciadas pelo Better Auth.
- Validação real no servidor em duas camadas (RBAC por papel + ABAC por cargo via `requireActivePositionAccess`), sem depender de bloqueio em frontend.
- Política explícita de segredos fora do Git e nunca expostos com `NEXT_PUBLIC_`, acompanhada de 4 cenários mínimos objetivos de teste de acesso.

### Achados

#### `TP-RVW-003` — Aviso amigável de sessão encerrada por limite simultâneo exige preservação temporária do motivo
- **Severidade:** `média`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 7 (linha 212) afirma revogar sessões excedentes mais antigas e *"sinaliza motivo na sessão encerrada para exibir aviso amigável na UI"*, enquanto `sessions` (Seção 6.1, linha 169) lista apenas as colunas padrão (`id`, `user_id`, `token`, `expires_at`, `ip_address`, `user_agent`, `created_at`).
- **Impacto:** se o Better Auth excluir a linha da sessão antiga no banco, o dispositivo anterior não conseguirá diferenciar expiração comum de revogação por novo login simultâneo, descumprindo o aviso amigável esperado no critério 18.2 do `PRD.md`.
- **Recomendação objetiva:** registrar o mecanismo exato na Feature Spec do Bloco 1B (ex.: tabela leve `revoked_session_notices` indexada por hash do token com TTL curto, ou coluna `revoked_reason` em sessão inativada caso compatível com o adapter do Better Auth) para exibir a mensagem correta uma única vez ao usuário desconectado.
- **Bloqueia o avanço:** `não`
- **Justificativa:** o controle de sessões simultâneas está previsto no Bloco 1B e não altera a arquitetura base de identidade do Incremento 0 / Bloco 1A.

---

## 8. Testes, observabilidade, deploy e CI/CD

### Pontos fortes
- Estratégia de testes bem direcionada aos riscos reais do produto (acesso, sigilo de gabarito, cálculo de notas/pesos, vínculo em 2 camadas, webhooks idempotentes e E2E mobile em 360px).
- Manutenção deliberada de 3 alternativas viáveis para produção (Híbrida VPS+Neon+R2, 100% VPS e PaaS gerenciada) sem amarrar o código a nenhuma delas antes do Bloco 1C.
- Critério de pronto exigindo teste comprovado de backup/restauração antes de homologar produção.

### Achados

#### `TP-RVW-006` — Lacunas operacionais no ambiente local, no build do CI sem banco e na verificação de desempenho 4G
- **Severidade:** `média`
- **Evidência:** `TECHNICAL_PLAN.md` Seção 1 (linha 33), Seção 13 (linha 312), Seção 14 (linhas 323–337) e Seção 18 (critérios 1 e 2).
- **Impacto:**
  1. O critério de pronto nº 1 depende de `docker compose up -d`, mas a existência de Docker na máquina local ainda é uma `Hipótese técnica` não verificada (Seção 19.2, item 5).
  2. No CI mínimo (Seção 13), rodar `next build` sem banco conectado pode falhar em páginas públicas SSR/ISR caso elas tentem pré-renderizar consultas ao PostgreSQL durante o build; além disso, testes de integração com Postgres (Seção 14.2) não estão contemplados no workflow de CI descrito na Seção 13.
  3. As metas de desempenho móvel (`LCP < 2,5s`, `INP < 200ms` em 4G do `PRD.md` Seção 11) não possuem procedimento objetivo de verificação na Seção 14 ou 18.
- **Recomendação objetiva:** (a) verificar Docker/PostgreSQL local antes de executar o Incremento 0; (b) garantir rotas que acessam banco como `force-dynamic` (ou seguras sem banco em tempo de build) e incluir service container `postgres:16` no CI para testes de integração críticos; (c) registrar no `QUALITY_PLAN.md` auditoria Lighthouse em perfil mobile 4G como verificação do Bloco 1C.
- **Bloqueia o avanço:** `não`
- **Justificativa:** todos os três pontos são diretamente endereçáveis no `QUALITY_PLAN.md` (`pda:quality`) e nas tarefas do Incremento 0.

---

## 9. Pendências, riscos e ADRs

### Pontos fortes
- Pendências honestamente separadas entre decisões de curto prazo (stack local, fatiamento 1A/1B/1C, defaults de domínio e Docker local) e decisão deliberadamente adiada (topologia de produção no Bloco 1C).
- ADRs sugeridas (`ADR-001` a `ADR-004`) são proporcionais ao projeto, evitando burocracia excessiva.
- Matriz de riscos técnicos concreta e alinhada às preocupações reais do produto (complexidade de recálculo retroativo, acoplamento prematuro de storage/hospedagem, mudança pós-edital e falhas de webhook).

### Achados
Nenhum achado adicional além dos já registrados em `TP-RVW-005` e `TP-RVW-006` (apenas reforça-se como condição operacional que o Bloco 1C atue como gate formal antes de expor a aplicação a tráfego público e pagamentos reais, exigindo `ADR-004`, HTTPS, backups testados e rate limiting ativos).

---

## 10. Matriz consolidada de achados

| ID | Dimensão | Severidade | Resumo | Bloqueia avanço? |
|---|---|---|---|---|
| `TP-RVW-001` | Segurança / Dados | `alta` | Proteção contra Path Traversal e política de visibilidade em `GET /api/media/[...key]` | `não` |
| `TP-RVW-002` | Dados / Domínio | `alta` | Falta snapshot `attempt_questions` para retomar Simulado Rápido e curadoria de 5 amostras por cargo | `não` |
| `TP-RVW-003` | Identidade / Auth | `média` | Mecanismo para preservar motivo de revogação no aviso de limite de sessões simultâneas | `não` |
| `TP-RVW-004` | Contratos / APIs | `média` | Race condition de duplo clique Pix, expiração lazy e checagem de CPF no Mercado Pago | `não` |
| `TP-RVW-005` | Aderência ao PRD | `média` | Confirmação humana dos defaults de domínio e fatiamento (1A/1B/1C) frente ao PRD v1.0 | `não` |
| `TP-RVW-006` | Testes / CI / Ops | `média` | Verificação de Docker local, `next build` seguro sem banco no CI, Postgres no CI e checagem Lighthouse 4G | `não` |
| `TP-RVW-007` | Simplicidade | `baixa` | Evitar criar `PaymentProvider`/`MockPaymentAdapter` no `INC0` antes do Bloco 1B | `não` |
| `TP-RVW-008` | Dados / Integridade | `baixa` | Garantir unicidade de `is_correct = true` por questão via índice único parcial no PostgreSQL | `não` |

---

## 11. Recomendações e perguntas para validação humana

### Recomendações priorizadas
1. **Incorporar `attempt_questions` e `position_sample_questions` (ou equivalente) antes das migrations do Bloco 1A** (`TP-RVW-002`) e adicionar índice único parcial em `alternatives` (`TP-RVW-008`).
2. **Tornar obrigatória a proteção anti-Path Traversal e política de visibilidade de mídia** na especificação de `StorageProvider` e no `QUALITY_PLAN.md` (`TP-RVW-001`).
3. **Manter o Incremento 0 estritamente enxuto** (sem antecipar abstrações do Bloco 1B) e validar previamente se Docker está disponível no ambiente local (`TP-RVW-006`, `TP-RVW-007`).
4. **Endereçar no `QUALITY_PLAN.md` e nas Feature Specs do Bloco 1B:** aviso de sessão simultânea revogada (`TP-RVW-003`), prevenção de corrida na geração do Pix e checagem dos campos do Mercado Pago (`TP-RVW-004`), e auditoria Lighthouse 4G (`TP-RVW-006`).

### Perguntas para validação humana
1. Você confirma a stack base recomendada (**Next.js App Router + TypeScript + Tailwind/shadcn + PostgreSQL + Drizzle ORM + Zod + Better Auth**) para rodar localmente?
2. Você confirma o fatiamento em **Incremento 0 → Bloco 1A (Estudo + Acesso Cortesia) → Bloco 1B (Degustação + Pix Mercado Pago) → Bloco 1C (Infraestrutura/Deploy em Produção)**, mantendo inicialmente apenas 2 perfis (`student`/`admin`), modo `pre_edital` e recálculo retroativo de gabarito fora do Bloco 1A?
3. Você já tem **Docker** instalado na máquina de desenvolvimento para subir o PostgreSQL local, ou prefere usar PostgreSQL instalado nativamente?
4. Sobre imagens de questões pagas (`TP-RVW-001`), prefere exigir verificação de sessão/acesso em toda requisição de imagem de questão ou usar chaves UUID não previsíveis (mais simples e performático para CDN em produção)?

---

## 12. Condições para avançar ao Roadmap

O Plano Técnico pode avançar para **`pda:quality`** e **`pda:roadmap`** sob as seguintes condições explícitas:

1. **Confirmação humana** da stack base local, do fatiamento em Blocos 1A → 1B → 1C e dos defaults de domínio (`TP-RVW-005`).
2. **Compromisso de inclusão na decomposição/migrations do Bloco 1A:** tabela `attempt_questions` para retomada de simulados dinâmicos, vínculo por cargo para as 5 questões de degustação (`TP-RVW-002`), índice único parcial para alternativa correta (`TP-RVW-008`) e proteção anti-Path Traversal em `GET /api/media/[...key]` (`TP-RVW-001`).
3. **Inclusão no `QUALITY_PLAN.md`:** cenários de teste para `TP-RVW-001`, `TP-RVW-003`, `TP-RVW-004`, build seguro sem banco / service container Postgres no CI e verificação Lighthouse 4G no Bloco 1C (`TP-RVW-006`).
4. **Gate de produção no Bloco 1C:** nenhuma exposição pública com pagamentos reais antes da conclusão da `ADR-004` (infraestrutura, HTTPS, backups/restore testados e rate limiting).

---

## 13. Conclusão obrigatória

`aprovado com ressalvas`
