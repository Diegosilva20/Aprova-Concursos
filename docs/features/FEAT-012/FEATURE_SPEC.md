# Feature Spec — FEAT-012: Landing Page Regional de Validação (Lista VIP · Fake Door)

## 1. ID e nome
- **ID:** `FEAT-012`
- **Nome:** Landing Page Regional de Validação de Demanda (Lista VIP · Fake Door)
- **Origem de negócio:** Decisão do dono do produto (2026-12-29) de validar demanda comercial real via estratégia **Opção 1 (Fake Door · Lista VIP sem cobrança)** em concursos de prefeituras de Goiás **antes** de investir no desenvolvimento integral de `INC-000` (`TASK-INC0-002`–`007`) e `INC-001`–`INC-004`, dado que o concurso da Prefeitura de Itaberaí – GO não tem previsão no mandato atual.
- **Referência visual aprovada:** Protótipo interativo V2 aprovado pelo dono do produto (`aprova-concursos-landing-v2.html`), baseado nos Design Tokens oficiais do Paper (`src/app/globals.css`) e refinado com `apple-design`, `frontend-design` e `humanizer`.

## 2. Trilha
- **Trilha:** `média` com `IMPLEMENTATION_PLAN.md` explícito (solicitado pelo dono do produto para manter rigor PDA: Design → Plano de Implementação → Código).

## 3. Repositórios ou módulos afetados
- **Repositório único (`single-repo`):** `app` (`.`) e `pda` (`.`).
- **Módulo novo dedicado (isolado do MVP futuro):** `src/modules/landing/` (configuração centralizada de marca/campanhas regionais, dados da prévia interativa, schemas Zod e adaptador de captura `WaitlistSink`).
- **Rotas públicas Next.js:** `src/app/page.tsx` (substitui o placeholder técnico de `INC-000` pela landing page regional padrão), `src/app/c/[slug]/page.tsx` (rotas reutilizáveis por município/campanha com SEO/OG), `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`, `src/app/api/waitlist/route.ts` e `src/app/api/waitlist/events/route.ts`.

## 4. Objetivo
Colocar no ar uma **página de vendas profissional, interativa e mobile-first** (sem exigir banco de dados nem checkout pago ainda) capaz de:
1. Comunicar de forma tangível a proposta de valor do produto (questões focadas por cargo e banca, Legislação Municipal, simulados cronometrados com pesos do edital, revisão de erradas e pagamento único de **R$ 19,90 por cargo**).
2. Permitir que o visitante **teste o produto ao vivo** (simulador interativo de 4 questões no celular do Hero, Explorador de Cargos & Pesos, Tour de 4 módulos e Calculadora de Economia).
3. Medir **intenção real de compra (Fake Door)** registrando cliques nos CTAs de compra e capturando leads qualificados na **Lista VIP** (Cidade/Prefeitura + Cargo pretendido + WhatsApp + UTMs) sem cobrar nada antecipadamente.
4. Permitir **reutilização rápida por cidade** (trocando apenas configuração para qualquer prefeitura de Goiás com edital aberto ou Pré-Edital) e **troca centralizada do nome da marca** quando o novo nome e domínio `.com.br` forem definidos.

## 5. Contexto
- O projeto possui atualmente apenas a fundação da `TASK-INC0-001` (`Next.js 16.5.3`, React 19, TypeScript strict, Tailwind v4, Design Tokens oficiais do Paper em `src/app/globals.css`, fontes `Plus Jakarta Sans`/`Inter`/`JetBrains Mono`, `lucide-react`, `zod` v4 e logger JSON sanitizado em `src/lib/logger/index.ts`).
- `PostgreSQL 16`, Drizzle ORM, Better Auth, Vitest e Playwright ainda não foram configurados (`TASK-INC0-002`–`007` pendentes).
- A landing page precisa rodar e fazer `next build` **sem `DATABASE_URL`**, pronta para deploy imediato (ex.: Vercel) e medição real com tráfego pago ou divulgação orgânica regional.

## 6. Escopo e fora de escopo

### Escopo incluído
- **Identidade visual reutilizável:** emblema vetorial de escudo + check de aprovação (`BrandMark`, substituindo o `"A"` genérico) + configuração centralizada de marca (`NEXT_PUBLIC_APP_NAME` / arquivo único `brand.ts`) para renomeação futura em 1 local.
- **Landing page completa conforme protótipo V2 aprovado:**
  1. Navbar fixa translúcida (`Liquid Glass`) responsiva (`360px` a `1440px+`) com âncoras suaves e CTA `Lista VIP`.
  2. Hero escuro de alto contraste (`#07111F`) com seletor de área (4 áreas), smartphone interativo com **4 questões reais comentadas** (Português, Administração Pública, LDB/Educação e SUS/Saúde), 2 cards flutuantes de apoio no desktop (`xl+`) e letreiro regional de cidades de Goiás.
  3. Explorador Interativo de Cargos e Pesos do Edital (4 cargos-referência com barras proporcionais e CTA que pré-preenche o cargo na Lista VIP).
  4. Tour Interativo da Plataforma em 4 abas com **Segmented Control** estilo Apple (`1. Simulado` com cronômetro vivo e opções clicáveis, `2. Raio-X e evolução` com gráficos SVG, `3. Caderno de erradas`, `4. Estudo no celular`).
  5. Calculadora Interativa de Economia (Segmented Control de `3`, `6`, `9` e `12 meses` comparando assinatura média de R$ 99/mês vs. pagamento único de R$ 19,90).
  6. Perfis reais de estudo no celular (sem depoimentos falsos).
  7. Palco de Oferta comparando assinatura tradicional vs. **R$ 19,90 pagamento único por cargo** (com aviso de transparência editorial `DEC-20`).
  8. FAQ interativo acessível (`aria-expanded`), Banner final de conversão para a Lista VIP e Rodapé com links legais.
  9. Modal Sheet acessível da **Lista VIP** (captura de Cidade/Prefeitura, Cargo pretendido e WhatsApp com máscara brasileira, captura automática de UTMs, proteção honeypot, fechamento via `Esc`/clique fora e confirmação clara sem cobrança).
- **Motor de campanhas regionais reutilizáveis:** `/` renderiza a campanha regional padrão (`Prefeituras de Goiás`) e `/c/[slug]` renderiza campanhas focadas por cidade (ex.: `/c/inhumas`, `/c/anapolis`, `/c/itaberai-pre-edital`) com metadados SEO/Open Graph dinâmicos.
- **Backend enxuto de captura e telemetria Fake Door:** `POST /api/waitlist` e `POST /api/waitlist/events` com validação Zod, rate limit leve, proteção anti-PII nos logs e adaptador plugável `WaitlistSink` (webhook externo para Google Sheets/n8n/Make via env `WAITLIST_WEBHOOK_URL` + fallback JSONL local em desenvolvimento).
- **Páginas legais mínimas de transparência:** `/privacidade` (LGPD da Lista VIP) e `/termos` (aviso de plataforma independente e pré-lançamento).

### Fora de escopo (explicitamente excluído desta feature)
- Pagamento real (Pix/Cartão/Mercado Pago), login/cadastro de conta, banco de dados PostgreSQL/Drizzle, painel `/admin`, banco completo de questões ou IA ao vivo.
- Depoimentos fictícios, contadores falsos de alunos ou escassez artificial enganosa.
- Alteração de `src/modules/auth`, `billing`, `catalog`, `questions`, `review`, `study` ou `admin` (permanecem intactos para o MVP completo).

## 7. Usuários/perfis
- **Visitante / Candidato anônimo:** acessa a landing page (principalmente pelo celular via Instagram, Facebook, WhatsApp ou anúncio local), testa questões e cargos e entra na Lista VIP.
- **Dono do produto (operador da validação):** configura novas cidades em `campaigns.ts`, acompanha leads e cliques de CTA (via planilha/webhook conectado ou arquivo local JSONL) e decide *Go / No-Go* do MVP completo.

## 8. Regras de negócio
1. **Transparência total da Lista VIP (Fake Door ético):** nenhuma cobrança é realizada; o modal declara explicitamente *"Nada será cobrado agora"* e coleta apenas Cidade/Prefeitura, Cargo pretendido e WhatsApp para aviso de abertura com trava do valor de lançamento (R$ 19,90).
2. **Alinhamento integral ao PRD v3.0:** nenhum recurso fora do escopo do MVP v1 (como tutoria IA ao vivo ou modo offline) pode ser prometido na copy; manter aviso de independência institucional frente a prefeituras e bancas (`DEC-20`) e validade/garantia coerentes (30d pós-prova, piso 180d, garantia CDC 7 dias).
3. **Nomenclatura unificada:** usar consistentemente **`Lista VIP`** (nunca "lista prioritária" nem códigos internos como `RF08` ou jargão `PWA`).
4. **Marca desacoplada para renomeação futura:** todas as menções ao nome provisório da marca devem vir de `BRAND_CONFIG` (`NEXT_PUBLIC_APP_NAME`) para troca futura sem busca espalhada, dado que `aprovaconcursos.com.br` já está em uso por terceiros.
5. **Privacidade LGPD dos leads:** `whatsapp` nunca é gravado em logs estruturados (`src/lib/logger/index.ts`); o usuário vê aviso de uso exclusivo para notificação de abertura e link para `/privacidade`.

## 9. Fluxos principais e alternativos
- **Fluxo principal (conversão Lista VIP):** Visitante chega em `/` (ou `/c/<cidade>?utm_source=...`) → lê proposta / testa questão no Hero ou explora cargo → clica em CTA de Lista VIP (dispara `POST /api/waitlist/events` com `cta_click`) → preenche Cidade, Cargo e WhatsApp → envia `POST /api/waitlist` → recebe confirmação imediata na tela.
- **Fluxo alternativo 1 (pré-preenchimento contextual):** Ao clicar em `"Entrar na Lista VIP deste cargo"` no Explorador de Cargos (ou acessar `/c/inhumas`), o modal já abre com cidade e/ou cargo pré-preenchidos.
- **Fluxo alternativo 2 (validação de erro):** WhatsApp incompleto, cidade/cargo em branco ou falha de rede exibem mensagem clara em português sem perder os campos digitados e permitem tentar novamente.
- **Fluxo alternativo 3 (bot/spam):** Se o campo oculto honeypot vier preenchido, o endpoint retorna `200 OK` silencioso sem gravar nem acionar webhook externo.

## 10. Casos de borda
- Acesso em smartphone estreito (`360×800`) com fonte ampliada e telas baixas (modal com rolagem interna `max-h-[92dvh]`).
- Visitante com `prefers-reduced-motion: reduce` ou `prefers-reduced-transparency: reduce` ativos no sistema operacional.
- Falha temporária ou timeout no `WAITLIST_WEBHOOK_URL` externo (ex.: Google Sheets lento): timeout curto (5s), log sanitizado de erro sem PII e retorno `503` amigável ou fallback configurado conforme ambiente.
- Acesso a `/c/slug-inexistente`: retorna página `404` padrão do Next.js (ou fallback controlado via `notFound()`).
- Requisições repetidas/rajada no `POST /api/waitlist`: resposta `429 Too Many Requests` com mensagem amigável.

## 11. Critérios de aceite testáveis
1. `/` renderiza integralmente a Landing Page Regional V2 com identidade atualizada (`BrandMark` escudo+check, sem `"A"` genérico), 100% usando **`Lista VIP`** e sem jargões técnicos (`RF08`/`PWA`).
2. `/c/inhumas`, `/c/anapolis` e `/c/itaberai-pre-edital` renderizam com headline, selo, cidade pré-preenchida e tags Open Graph/SEO específicas; `/c/inexistente` retorna `404`.
3. Todas as interações client-side funcionam sem erro de console: troca das 4 áreas no Hero atualizando a questão no celular, resposta + gabarito comentado nas 4 questões, Explorador de 4 cargos, Tour em 4 abas (Segmented Control + cronômetro + opções clicáveis na aba 1), Calculadora de 3/6/9/12 meses, FAQ com `aria-expanded` e Modal Lista VIP com máscara de WhatsApp e fechamento por `Esc`.
4. `POST /api/waitlist` valida payload via Zod (rejeita WhatsApp com `< 10` dígitos ou campos vazios com `400`), ignora honeypot preenchido silenciosamente, aplica rate limit (`429`), encaminha para `WAITLIST_WEBHOOK_URL` quando configurado (ou persiste localmente em JSONL no dev) e **nunca** escreve o número completo de WhatsApp nos logs JSON.
5. `POST /api/waitlist/events` aceita apenas lista fechada (*allowlist*) de eventos anônimos de funil (`cta_click`, `demo_answer`, `cargo_explore`, `tour_tab`, `calculator_months`) sem PII.
6. Contraste WCAG `>= 4.5:1` mantido em todos os pares de texto/botão, alvos de toque `>= 44px` no mobile, foco visível no teclado e zero overflow horizontal em `360×800`, `768×1024` e `1280×800`.
7. `npm run lint`, `npm run typecheck` e `npm run build` (sem `DATABASE_URL`) passam com exit code `0`.

## 12. Impactos técnicos (dados, API, UI, integrações)
- **Dados:** sem tabelas SQL nesta fase (zero dependência de PostgreSQL); contrato JSON tipado pronto para futura tabela `waitlist_leads` caso o produto avance após validação.
- **API:** 2 Route Handlers enxutos (`POST /api/waitlist`, `POST /api/waitlist/events`).
- **UI:** componentes modulares sob `src/modules/landing/components/` preservando tokens de `src/app/globals.css` e componentes base em `src/components/ui/`.
- **Integrações:** `WAITLIST_WEBHOOK_URL` (opcional, plugável com Google Sheets Apps Script / Make / n8n / webhook próprio) + suporte opcional a UTM via `URLSearchParams`.

## 13. Segurança, privacidade e permissões
- Rotas 100% públicas (sem dados privados de outros usuários); nenhum endpoint `GET` expõe a lista de leads coletados.
- Proteção contra abuso: honeypot, validação estrita Zod (limites de tamanho em todos os campos), rate limiter por IP em memória (com teto de tamanho do mapa para evitar vazamento de memória).
- Higiene de logs: `src/lib/logger/index.ts` recebe apenas `{ city, role, scenarioSlug, sourceCta, ddd, utmSource }` — nunca `whatsapp` completo.
- Proteção XSS: nenhum uso de `dangerouslySetInnerHTML` com entrada de usuário; dados de campanhas são estáticos e tipados em TypeScript.

## 14. Contratos entre frontend e backend
- `POST /api/waitlist`:
  - Request: `{ city: string (2..80), role: string (2..80), whatsapp: string (10..11 dígitos), scenarioSlug: string, sourceCta: string, utmSource?: string, utmMedium?: string, utmCampaign?: string, website?: string }`
  - Response `201`: `{ ok: true, leadId: string, message: string }`
  - Response `400`: `{ ok: false, error: string, fieldErrors?: Record<string, string> }`
  - Response `429`: `{ ok: false, error: string }`
  - Response `503`: `{ ok: false, error: string }`
- `POST /api/waitlist/events`:
  - Request: `{ event: "cta_click" | "demo_answer" | "cargo_explore" | "tour_tab" | "calculator_months", scenarioSlug: string, detail?: string }`
  - Response `202`: `{ ok: true }`

## 15. Testes iniciais esperados
- Validação estática obrigatória já existente no projeto: `npm run lint`, `npm run typecheck`, `npm run build` (sem `DATABASE_URL`).
- Testes executáveis via Node (`node --test` ou script TS/Node enquanto Vitest da `TASK-INC0-002` não está instalado) cobrindo: schemas Zod de `/api/waitlist` e `/api/waitlist/events`, normalização/máscara de WhatsApp, honeypot, rate limit e garantia de zero PII nos logs.
- Smoke HTTP em servidor local (`GET /`, `GET /c/inhumas`, `GET /c/inexistente` → 404, `GET /privacidade`, `GET /termos`, `POST /api/waitlist` válido e inválido) e validação visual responsiva (`360×800`, `768×1024`, `1280×800`).

## 16. Dependências
- **Concluída:** `TASK-INC0-001` (scaffold Next.js, tokens Paper, fontes, `zod`, `lucide-react`, `src/lib/logger`).
- **Não depende** de `TASK-INC0-002`–`007` nem de `FEAT-001`–`011`.

## 17. Restrições
- Não quebrar `next build` sem `DATABASE_URL` (`output: "standalone"` em `next.config.ts`).
- Não introduzir novas dependências pesadas de UI/gráficos (manter SVGs nativos leves e `lucide-react` já instalado para 4G rápido).
- Não alterar arquivos de módulos reservados ao MVP (`src/modules/{auth,billing,catalog,questions,review,study,admin}`).

## 18. Dúvidas em aberto (não bloqueantes para planejar; fechar antes de publicar tráfego pago)
1. **Nome definitivo da marca e domínio `.com.br`:** manteremos `NEXT_PUBLIC_APP_NAME="Aprova Concursos"` como placeholder provisório em `brand.ts` até a definição final.
2. **Destino produtivo dos leads (`WAITLIST_WEBHOOK_URL`):** definir antes do deploy se os leads irão para uma **Planilha Google (via Apps Script gratuito)**, **n8n/Make** ou **Supabase**; localmente já funciona com gravação segura em `storage/waitlist-leads.jsonl`.

## 19. Necessidade de IMPLEMENTATION_PLAN
- **Sim.** Solicitado explicitamente pelo dono do produto para garantir especificação técnica detalhada de arquivos, contratos, componentes e estratégia de verificação antes de iniciar a codificação.

## Conclusão
- **pronta para IMPLEMENTATION_PLAN**
