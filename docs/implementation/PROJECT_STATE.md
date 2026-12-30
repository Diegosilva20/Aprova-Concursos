# Estado do Projeto

Este documento consolida a rastreabilidade de features, tarefas e revisões do projeto.
Preserve os registros anteriores e acrescente eventos ao histórico incremental.

## Rastreabilidade unificada

| Tipo | ID | Feature ID | Descrição | Repositório-alvo | Status | Dependências | Evidência/status da revisão | Próxima ação |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| incremento | INC-000 | INC-000 | Fundação do Projeto (FND-001, FND-002, FND-003) | app, pda | em_andamento | Nenhuma | 1/7 tasks concluídas (`TASK-INC0-001`: `aprovar_com_ressalvas`) | Executar `$pda-run TASK-INC0-002` |
| task | TASK-INC0-001 | INC-000 | Inicializar scaffold Next.js 15+, Tokens do Paper, `manifest.ts`, estrutura modular e logger JSON | app | concluida | Nenhuma | P-16: `aprovar_com_ressalvas` (`lint`/`typecheck`/`build` sem `DATABASE_URL` exit 0; `/manifest.webmanifest` 200; logger JSON sem vazamento; 4 ressalvas não bloqueantes registradas no histórico) | Executar `$pda-run TASK-INC0-002` e endereçar ressalvas não bloqueantes nas tasks seguintes |
| task | TASK-INC0-002 | INC-000 | Configurar Vitest, Playwright base (360×800) e CI GitHub Actions com `postgres:16` | app | planejada | TASK-INC0-001 | Pendente | Executar `$pda-run TASK-INC0-002` |
| task | TASK-INC0-003 | INC-000 | Configurar PostgreSQL 16 (Docker), Drizzle ORM, `platform_error_events` e `GET /api/health` | app | planejada | TASK-INC0-002 | Pendente | Aguardar `TASK-INC0-002` |
| task | TASK-INC0-004 | INC-000 | Implementar portas `StorageProvider` local (anti-Path Traversal + magic bytes) e `EmailProvider` console | app | planejada | TASK-INC0-002 | Pendente | Aguardar `TASK-INC0-002` (paralelizável com `TASK-INC0-003`) |
| task | TASK-INC0-005 | INC-000 | Configurar Better Auth sem `cookieCache`, verificação de e-mail, `role`/`status` travados, guards e `scripts/seed-admin.ts` | app | planejada | TASK-INC0-003, TASK-INC0-004 | Pendente | Aguardar `TASK-INC0-003` e `TASK-INC0-004` |
| task | TASK-INC0-006 | INC-000 | Criar telas mobile-first de autenticação (Paper) e shells mínimos protegidos (`/conta` e `/admin`) | app | planejada | TASK-INC0-005 | Pendente | Aguardar `TASK-INC0-005` |
| task | TASK-INC0-007 | INC-000 | Atualizar `QUALITY_PLAN.md` (comandos reais `QCMD-001`–`007`) e `ARCHITECTURE_STANDARDS.md` pós-fundação | pda | planejada | TASK-INC0-006 | Pendente | Aguardar `TASK-INC0-006` |
| feature | FEAT-012 | FEAT-012 | Landing Page Regional de Validação (Lista VIP · Fake Door sem cobrança) | app | pronta_para_execucao | TASK-INC0-001 | Spec (P-12), Plano (P-13) e Breakdown (P-14) criados após aprovação do protótipo V2 | Aprovar plano e executar `$pda-run TASK-FEAT012-001` |
| task | TASK-FEAT012-001 | FEAT-012 | Configurar marca/campanhas regionais, contratos Zod e APIs da Lista VIP (`/api/waitlist`, `/api/waitlist/events`) | app | pendente | TASK-INC0-001 | Pendente | Aguardar aprovação do plano para `$pda-run TASK-FEAT012-001` |
| task | TASK-FEAT012-002 | FEAT-012 | Implementar identidade visual (`BrandMark`, `icon.svg`), CSS V2 e Hero interativo com 4 questões | app | pendente | TASK-FEAT012-001 | Pendente | Aguardar `TASK-FEAT012-001` |
| task | TASK-FEAT012-003 | FEAT-012 | Implementar seções interativas, Modal Sheet da Lista VIP e montar `/` | app | pendente | TASK-FEAT012-002 | Pendente | Aguardar `TASK-FEAT012-002` |
| task | TASK-FEAT012-004 | FEAT-012 | Criar rotas regionais `/c/[slug]` (SEO/OG), páginas legais (`/privacidade`, `/termos`) e validação integrada | app | pendente | TASK-FEAT012-003 | Pendente | Aguardar `TASK-FEAT012-003` |

## Histórico incremental

| Data ou referência | Tipo | ID | Status anterior | Novo status | Conclusão ou evento | Evidências e comandos | Pendências ou próxima ação |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-29 | incremento | INC-000 | inexistente | em_andamento | Inicialização do `PROJECT_STATE.md` com catálogo do `INC-000` (`TASK-INC0-001`–`007`) | `ensure-project-state.cjs` + `docs/planning/TASK_BREAKDOWN.md` v2.0 | Executar e validar `TASK-INC0-002`–`007` para consolidar `INC-000` |
| 2026-12-29 | task | TASK-INC0-001 | em_revisao | concluida | Revisão P-16 concluída como `aprovar_com_ressalvas` | `npm.cmd run lint` (exit 0); `npm.cmd run typecheck` (exit 0); `npm.cmd run build` sem `DATABASE_URL` (exit 0, `.next/standalone/server.js` gerado); teste independente `src/lib/logger/index.ts` (0 segredos vazados); HTTP 200 em `/`, `/manifest.webmanifest`, `/icons/icon-192.png`, `/icons/icon-512.png`, `/icon.svg`; navegador 360×800 verificado pelo host (0 erros, largura 344.8px <= 360px) | Ressalvas não bloqueantes: (média) `"pan"` por substring em `isSensitiveKey` mascara `company`/`spanId`/`expanded`/`panel`; (baixa) `sanitizeLogString` para no `;` em `cookie:` inline multi-par; (baixa) tokens estáticos claros em `ui/*` e `page.tsx` sob `.dark`; (baixa) aviso de `next start` com `output: "standalone"`. Próxima ação: `$pda-run TASK-INC0-002` |
| 2026-12-29 | feature | FEAT-012 | inexistente | pronta_para_execucao | Decomposição PDA concluída (P-12 `FEATURE_SPEC.md`, P-13 `IMPLEMENTATION_PLAN.md` e P-14 `TASK_BREAKDOWN.md` com 4 tasks `TASK-FEAT012-001`–`004`) | `docs/features/FEAT-012/{FEATURE_SPEC,IMPLEMENTATION_PLAN,TASK_BREAKDOWN}.md` + adendo em `docs/planning/DEVELOPMENT_PLAN.md` | Aguardar aprovação do dono do produto para iniciar codificação via `$pda-run TASK-FEAT012-001` |
