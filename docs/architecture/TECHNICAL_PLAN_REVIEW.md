# Revisão Crítica do Plano Técnico — Aprova Concursos

## Cabeçalho da revisão

- **Produto:** Aprova Concursos
- **Versão do Plano Técnico revisada:** 2.1 (`docs/architecture/TECHNICAL_PLAN.md`, data 2026-12-29, SHA-256 `9e305eb646971d7e76fdc12b0d6f5ddf964978decfa3688f38a6b690e01c4faa`)
- **Data da revisão:** 2026-12-29
- **Revisor:** Arquiteto revisor e especialista em segurança e engenharia de software (Contrato PDA P-04)
- **Fontes verificadas:**
  - `docs/architecture/TECHNICAL_PLAN.md` (v2.1 — leitura integral, 535 linhas).
  - `docs/product/PRD.md` (v3.0, 2026-12-29, SHA-256 `ef27e727...` — leitura integral, 411 linhas).
  - `docs/product/PRD_REVIEW.md` (2026-12-29, SHA-256 `e32a3c3b...`, conclusão `aprovado com ressalvas` — leitura integral, 126 linhas).
  - `docs/inputs/PRD_DECISOES_V1.md` (v1.0, 2026-12-29, SHA-256 `ee76b29c...` — leitura integral, 96 linhas).
  - `docs/inputs/ARCHITECTURE_STANDARDS.md` (template inicial com placeholders `a definir`/`TODO`, SHA-256 `01249a9e...` — leitura integral, 64 linhas).
  - `.pda-workspace.yaml` (`schema_version: 1`, `project_id: "aprova-concursos"`, `mode: "single-repo"` — leitura integral).
  - `docs/architecture/TECHNICAL_PLAN_REVIEW.md` (revisão anterior sobre v2.0, 2026-12-29 — consultada para verificação fechada de `TP-RVW-009` a `TP-RVW-015`).
- **Fontes não verificadas:**
  - `ADRs em arquivos individuais` — ainda não formalizadas em arquivos separados (`ADR-001`, `ADR-002`, `ADR-003` e `ADR-005` já decididas e consolidadas no Plano; `ADR-004` reservada para o Bloco Interno 4).
  - `Codebase / manifests reais da aplicação` — inexistentes (projeto greenfield pré-Incremento 0).
- **Conclusão:** `aprovado`

### Rastreabilidade dos achados da revisão anterior (v2.0 → v2.1)
Todos os 7 achados levantados sobre a v2.0 (`TP-RVW-009` a `TP-RVW-015`) foram **verificados e encerrados integralmente** na v2.1:

| ID anterior | Severidade | Situação na v2.1 | Evidência verificada em `TECHNICAL_PLAN.md` v2.1 |
|---|---|---|---|
| `TP-RVW-009` | `alta` | **Resolvido** | Seções 6.1 (E, linhas 251–252) e 8.3 (linhas 321–326): método desacoplado por tentativa em `payments`, lock `pg_advisory_xact_lock` na expiração, troca Pix ↔ Cartão na mesma `order` e política de webhook tardio com estorno automático via API do Mercado Pago (fallback `duplicate_refund_pending` + `platform_error_events`). |
| `TP-RVW-010` | `alta` | **Resolvido** | Seções 6.1 (E, linha 256), 8.2 (linha 318) e 9 (linha 345): rate limiting em memória removido de produção e substituído por `PostgresRateLimiter` (`rate_limit_buckets`), compatível com Vercel serverless, Railway e VPS a custo extra zero. |
| `TP-RVW-011` | `alta` | **Resolvido** | Seção 7 (linhas 274–278): `session.cookieCache` explicitamente desabilitado, verificação de cookie assinado + prefixo `__Secure-` em `revoked_session_notices`, `role`/`status` com `input: false` + `scripts/seed-admin.ts` e troca de e-mail exigindo confirmação do novo endereço. |
| `TP-RVW-012` | `média` | **Resolvido** | Seção 8.3 (linhas 327–329): serviço idempotente `reconcileExpiredAttempts(userId, positionId?)` formalizado com gatilhos obrigatórios antes de iniciar/consultar simulados, histórico, desempenho e KPIs. |
| `TP-RVW-013` | `média` | **Resolvido** | Seções 1.2 (linha 54), 6.1 (B, linha 208) e 6.1.1 (linhas 216–228): fórmula determinística única `getEligibleQuestionsQuery(positionId)` incluindo `positions.accept_other_boards`, escolaridade exata, `position_topics` vazio e alerta admin sem pausa automática na queda pós-takedown. |
| `TP-RVW-014` | `média` | **Resolvido** | Seções 6.1 (E, linhas 253, 255 e 258) e 9 (linha 353): *allowlist* técnica anti-PII obrigatória em `webhook_events.payload_json` e `audit_logs.diff_json`, e `UNIQUE NULLS NOT DISTINCT` em `public_page_views_daily`. |
| `TP-RVW-015` | `baixa` | **Resolvido** | Seções 1.2 (linha 55), 6.1 (B e E, linhas 214 e 257) e 10 (linha 365): ambiente local verificado (`Node.js v24.19.0` + `Docker v29.9.3`), filtro `status = 'published'` + alerta admin `< 5` amostras e tabela local `platform_error_events` (30 dias). |

---

## 1. Aderência ao PRD

### Pontos fortes
- Cobertura completa, consistente e sem contradições de todos os requisitos do `PRD.md` v3.0 (`RF01`–`RF10`, `RN01`–`RN12`, `RNF01`–`RNF06` e Seção 18) e das 26 decisões de `PRD_DECISOES_V1.md`.
- Todas as ressalvas de produto (`PRD-RVW-010` a `PRD-RVW-014`) foram traduzidas em decisões técnicas confirmadas: validade em Pré-Edital sem `exam_date`, trava mínima de venda independente de cortesia e sem pausa abrupta pós-takedown, fórmula determinística única de elegibilidade do banco compartilhado (`ADR-003`), orçamentos verificáveis de 4G/disponibilidade/backup (`LAC-OP-02`) e fatiamento interno de construção sob entrega única externa (`DEC-26`).

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 2. Aderência aos padrões do projeto

### Pontos fortes
- Aderência integral às diretrizes vigentes de `docs/inputs/ARCHITECTURE_STANDARDS.md` (Seções 1, 2, 4 e 5) e ao modo `single-repo` de `.pda-workspace.yaml`.
- Reconhece transparentemente que o arquivo de padrões ainda contém o template inicial e programa seu espelhamento com a stack confirmada e comandos reais após o Incremento 0 (`Pendência` #3 da Seção 19.2).

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 3. Organização do repositório e separação de camadas

### Pontos fortes
- Estrutura `single-repo` limpa (`src/app`, `src/modules/{auth,catalog,questions,study,review,billing,admin}`, `src/lib/*`, `src/components`, `scripts/`, `drizzle/`, `tests/`), alinhada às 4 fronteiras arquiteturais explícitas (UI nunca consulta `db`; domínio depende apenas de interfaces; `QuestionForSolvingDTO` blindado; `docs/` isolado do runtime).
- Adição coerente de `scripts/seed-admin.ts` fora do bundle web para bootstrap seguro do primeiro administrador.

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 4. Simplicidade vs overengineering

### Pontos fortes
- Complexidade estritamente proporcional ao escopo do MVP: monólito modular full-stack em Next.js + PostgreSQL 16, zero microserviços, zero Redis/filas prematuras, zero IA ao vivo, zero cache offline SW e aproveitamento inteligente do próprio PostgreSQL tanto para `PostgresRateLimiter` quanto para `platform_error_events`.
- Manutenção da exclusão de `PaymentProvider` no Incremento 0 evitando código ocioso na fundação.

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 5. Contratos, APIs e acoplamento

### Pontos fortes
- Contratos internos bem delimitados via Zod + Server Actions e apenas 5 Route Handlers HTTP estritamente justificados.
- Portas plugáveis (`PaymentProvider`, `StorageProvider`, `EmailProvider` e `RateLimiter`) garantem portabilidade de hospedagem (`ADR-004`) e desacoplamento do Mercado Pago (`ADR-005`).
- Máquina de estados de `orders`/`payments` e contrato `reconcileExpiredAttempts` bem definidos, resolvendo `TP-RVW-009` e `TP-RVW-012`.

### Achados

#### `TP-RVW-016` — Serialização de webhooks concorrentes e execução da chamada HTTP de estorno fora da transação SQL
- **Severidade:** `baixa`
- **Evidência:** `docs/architecture/TECHNICAL_PLAN.md` Seção 8.3 (linhas 322–326). A linha 322 especifica `pg_advisory_xact_lock` por `(user_id, position_id)` na criação/troca de checkout, e a linha 326 descreve o webhook de pagamento duplicado tardio gravando auditoria e disparando `PaymentProvider.refundPayment`.
- **Impacto:** baixo, porém relevante em concorrência real: (a) se dois webhooks `payment.approved` (ex.: Pix antigo e Cartão novo) chegarem simultaneamente no mesmo milissegundo sem compartilhar o mesmo `pg_advisory_xact_lock(user_id, position_id)`, ambos poderiam ver ausência de `access_grant` ativo antes do commit; (b) invocar a API HTTP externa de estorno do Mercado Pago **enquanto a transação SQL ainda estiver aberta** manteria locks e conexões do pool presos durante latência de rede (até 8–10s).
- **Recomendação objetiva:** na Feature Spec de `billing` (Bloco Interno 3), detalhar que: (1) o manipulador de webhook `payment.approved` também adquire `pg_advisory_xact_lock(user_id, position_id)` na transação de concessão/detecção de duplicata; e (2) ao detectar duplicata, a transação SQL apenas persiste `payment.status = 'duplicate_refund_pending'` + auditoria e faz `COMMIT`, executando a chamada HTTP `PaymentProvider.refundPayment` **fora da transação** e atualizando para `refunded_duplicate` no retorno (ou registrando erro crítico em `platform_error_events` em caso de falha).
- **Bloqueia o avanço:** `não`
- **Justificativa:** detalhe de implementação transacional localizado no Bloco Interno 3; não altera o schema, as portas nem o desenho arquitetural do Plano Técnico.

---

## 6. Dados, segurança, privacidade e auditoria

### Pontos fortes
- Modelo relacional completo, consistente e bem indexado, incluindo constraints parciais críticas (`is_correct = true`, `status = 'in_progress'`, `status = 'pending'`) e `UNIQUE NULLS NOT DISTINCT` em `public_page_views_daily`.
- Segurança robusta em profundidade: PCI SAQ-A, `PostgresRateLimiter`, proteção anti-Path Traversal + *magic bytes*, Markdown sanitizado, *allowlist* técnica anti-PII em `webhook_events.payload_json` e `audit_logs.diff_json`, anonimização automática LGPD e *takedown* autoral imediato.

### Achados

#### `TP-RVW-017` — Rotina de limpeza (*pruning*) das tabelas efêmeras `rate_limit_buckets` e `revoked_session_notices`
- **Severidade:** `baixa`
- **Evidência:** `docs/architecture/TECHNICAL_PLAN.md` Seção 6.1 (A, linha 203: `revoked_session_notices` com TTL 24h; E, linhas 256–257: `rate_limit_buckets` sem menção de limpeza, em contraste com `platform_error_events` que especifica limpeza periódica/lazy de 30 dias).
- **Impacto:** baixo; sem expurgo periódico ou probabilístico de registros vencidos (`window_reset_at < NOW()` e `expires_at < NOW()`), chaves por IP/token expirados acumulam gradualmente no PostgreSQL ao longo dos meses.
- **Recomendação objetiva:** registrar nas Feature Specs de `auth` (Bloco Interno 1) e `security`/`billing` (Bloco Interno 3) limpeza lazy probabilística (ex.: remover registros expirados em 1% das chamadas ou via query leve agendada) para `revoked_session_notices`, `rate_limit_buckets` e `platform_error_events`.
- **Bloqueia o avanço:** `não`
- **Justificativa:** boa prática operacional de manutenção de tabelas efêmeras, sem impacto na arquitetura nem no schema definido.

---

## 7. Identidade e autorização

### Pontos fortes
- Fonte de verdade única e clara em PostgreSQL (Better Auth + `users`/`sessions`/`access_grants`), com validação 100% server-side em duas camadas (`requireAdmin` + `requireActivePositionAccess`).
- Incorporou integralmente todas as salvaguardas de `TP-RVW-011`: `session.cookieCache` desabilitado, validação HMAC de cookie assinado cobrindo prefixos dev e `__Secure-` em `revoked_session_notices`, proteção `input: false` para `role`/`status`, bootstrap administrativo via `scripts/seed-admin.ts`, verificação obrigatória no cadastro e confirmação obrigatória na troca de e-mail.
- Segredos server-side estritamente isolados e 6 cenários verificáveis de teste de acesso.

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 8. Testes, observabilidade, deploy e CI/CD

### Pontos fortes
- Cobertura de testes de ponta a ponta (unitários Vitest, integração contra service container `postgres:16` no GitHub Actions, E2E mobile `360×800`, Lighthouse 4G e ensaio real de backup/restore) mapeada diretamente às regras críticas e aos achados `TP-RVW-001`–`TP-RVW-015`.
- Observabilidade enxuta e autossuficiente no MVP (`platform_error_events` integrado ao painel admin + logger JSON mascarado + `audit_logs` + monitor externo em `/api/health`).
- Orçamentos verificáveis confirmados (`LCP <= 2,5s`, `INP <= 200ms`, `CLS <= 0,1`, `TTFB <= 800ms`, `p95 <= 500ms`, disponibilidade `>= 99,5%`, `RPO <= 24h`, `RTO <= 4h`).
- Ambiente local (`Node.js v24.19.0` + `Docker v29.9.3`) já verificado objetivamente.

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 9. Pendências, riscos e ADRs

### Pontos fortes
- Redução drástica de incerteza: 4 das 5 ADRs (`ADR-001`, `ADR-002`, `ADR-003` e `ADR-005`) já estão decididas e prontas para registro, restando apenas `ADR-004` (escolha final da hospedagem comercial no Bloco Interno 4) — deliberadamente desacoplada sem risco de retrabalho graças a `PostgresRateLimiter`, `output: "standalone"` e às 3 portas externas.
- Pendências remanescentes (Seção 19.2) são estritamente operacionais/externas (`ADR-004`, `D01`–`D06` e espelhamento pós-`INC0` em `ARCHITECTURE_STANDARDS.md`), nenhuma bloqueando o início do planejamento nem da implementação.

### Achados
`Nenhum achado com as fontes verificadas.`

---

## 10. Matriz consolidada de achados

| ID | Dimensão | Severidade | Resumo | Bloqueia avanço? |
|---|---|---|---|---|
| `TP-RVW-016` | Contratos / APIs | `baixa` | Compartilhar `pg_advisory_xact_lock` no webhook e executar chamada HTTP `refundPayment` fora da transação SQL | `não` |
| `TP-RVW-017` | Dados / Operação | `baixa` | Prever limpeza (*pruning*) lazy/periódica de registros expirados em `rate_limit_buckets` e `revoked_session_notices` | `não` |

*(Total nesta revisão da v2.1: 0 críticos, 0 altos, 0 médios, 2 baixos não bloqueantes; todos os achados anteriores `TP-RVW-001` a `TP-RVW-015` encerrados.)*

---

## 11. Recomendações e perguntas para validação humana

### Recomendações operacionais (sem necessidade de nova revisão do Plano Técnico)
1. **Avançar imediatamente na sequência PDA** para reemitir os artefatos obsoletos sobre o `TECHNICAL_PLAN.md` v2.1 aprovado:
   - `/pda-roadmap` → atualizar `docs/planning/DEVELOPMENT_PLAN.md`;
   - `/pda-quality` → atualizar `docs/testing/QUALITY_PLAN.md`;
   - `/pda-increment-zero` → atualizar `docs/planning/TASK_BREAKDOWN.md`.
2. **Incorporar os 2 lembretes `baixa` (`TP-RVW-016` e `TP-RVW-017`) diretamente nas Feature Specs** correspondentes (Bloco Interno 1 para `revoked_session_notices` e Bloco Interno 3 para `rate_limit_buckets` e estorno fora de transação em `billing`).
3. **Espelhar a stack confirmada e comandos reais em `docs/inputs/ARCHITECTURE_STANDARDS.md`** após a conclusão do Incremento 0 e executar `/pda-bootstrap`.

### Perguntas para validação humana
Nenhuma pergunta humana pendente impede o avanço imediato para o Roadmap, o Quality Plan e o Incremento 0.

---

## 12. Condições para avançar ao Roadmap

**Nenhuma condição bloqueante pendente para iniciar `/pda-roadmap`, `/pda-quality` e `/pda-increment-zero`.**

Apenas como gates normais de execução já previstos no Plano Técnico v2.1:
1. Registrar os cuidados `TP-RVW-016` e `TP-RVW-017` nas Feature Specs dos Blocos Internos 1 e 3.
2. Fechar `ADR-004` (hospedagem comercial, HTTPS, domínio/SPF-DKIM-DMARC, backup automático diário com ensaio de restauração `RTO <= 4h`) e as dependências externas `D01`–`D06` antes da liberação externa única (Bloco Interno 4).

---

## 13. Conclusão obrigatória

`aprovado`
