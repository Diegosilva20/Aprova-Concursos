# Padrões Arquiteturais do Projeto

**Status:** template inicial (edite conforme a stack e as decisões do projeto)  
**Uso:** referência opcional para `$pda-architecture`, `$pda-bootstrap` e `$pda-run`

Este documento registra as convenções técnicas adotadas neste projeto. Preencha ou ajuste apenas as seções que fizerem sentido para a sua stack.

## 1. Princípios

- Separar produto (`PRD.md`), arquitetura (`TECHNICAL_PLAN.md`), especificação (`FEATURE_SPEC.md`) e execução (`TASK_BREAKDOWN.md`).
- Preferir soluções simples, testáveis e observáveis antes de introduzir complexidade distribuída ou microserviços.
- Não introduzir autenticação, autorização, banco ou integrações sem decisão explícita no Plano Técnico ou confirmação humana.
- Manter cada tarefa executável pequena, revisável e com critérios de aceite verificáveis.

## 2. Organização do Repositório

- **Modo:** `single-repo` (padrão) ou `multi-repo` (configurável em `.pda-workspace.yaml`).
- Em `single-repo`, documentação canônica fica em `docs/` e o código da aplicação convive no mesmo repositório.
- Em `multi-repo`, cada papel (`pda`, `web`, `api`, `mobile`, `worker`, etc.) possui repositório independente, e cada tarefa de implementação altera apenas um repositório-alvo.

## 3. Stack do Projeto

Preencha conforme a stack escolhida para o projeto:

- **Tipo de projeto:** `[ex.: Web App Full-Stack, API, CLI, Mobile, Pipeline de Dados, Automação]`
- **Frontend:** `[ex.: Next.js / React / Vue / Angular / não aplicável]`
- **Backend / API:** `[ex.: Node.js / TypeScript / Python / FastAPI / Go / Java / não aplicável]`
- **Banco de dados / Storage:** `[ex.: PostgreSQL / SQLite / Supabase / Firebase / não aplicável]`
- **Infraestrutura / Deploy:** `[ex.: Vercel / Docker / Cloud Run / VPS / local]`

## 4. Convenções de Código e Arquitetura

Defina (ou deixe para consolidar no `TECHNICAL_PLAN.md` e no `AGENTS.md`):

- organização de pastas e módulos;
- padrão de contratos, DTOs/schemas e validação de entrada;
- tratamento de erros e logs estruturados;
- padrão de componentes, estado, estilização e acessibilidade (quando houver UI);
- estratégia de migrações e versionamento de schema (quando houver banco).

## 5. Segurança, Autenticação e Dados

Registre quando aplicável:

- mecanismo de autenticação e autorização adotado (ex.: sessão, JWT, OAuth, Clerk, Supabase Auth, Firebase Auth, API key ou sem autenticação);
- política para segredos e variáveis de ambiente (`.env` fora do Git, apenas `.env.example` versionado);
- cuidados com dados sensíveis, privacidade e validação no servidor.

## 6. Qualidade e Comandos

Comandos oficiais do projeto (preencher com comandos reais do codebase ou manter `a definir`):

- **Instalação:** `a definir`
- **Execução local:** `a definir`
- **Testes:** `a definir`
- **Lint:** `a definir`
- **Type-check:** `a definir`
- **Build:** `a definir`

## 7. Decisões Pendentes

| Decisão | Impacto | Status |
| --- | --- | --- |
| `TODO` | `TODO` | `pendente` |
