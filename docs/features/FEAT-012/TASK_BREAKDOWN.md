# Task Breakdown — FEAT-012: Landing Page Regional de Validação (Lista VIP · Fake Door)

## Cabeçalho
- **Feature ID:** `FEAT-012`
- **Repositório-alvo (`single-repo`):** `app` (`.`)
- **Base normativa:** `docs/features/FEAT-012/FEATURE_SPEC.md`, `docs/features/FEAT-012/IMPLEMENTATION_PLAN.md`, `docs/testing/QUALITY_PLAN.md`
- **Data:** 2026-12-29
- **Total de tarefas:** 4 (`TASK-FEAT012-001` a `TASK-FEAT012-004`)

---

## `TASK-FEAT012-001` — Configurar marca/campanhas regionais, contratos Zod e APIs da Lista VIP

- **ID:** `TASK-FEAT012-001`
- **Feature ID:** `FEAT-012`
- **Objetivo:** Criar a camada de configuração reutilizável (`brand.ts`, `campaigns.ts`, `demo-data.ts`), os contratos Zod da Lista VIP/eventos e os endpoints server-side `POST /api/waitlist` e `POST /api/waitlist/events` com `WaitlistSink` plugável, honeypot, rate limit e zero PII nos logs.
- **Escopo:**
  - Criar `src/modules/landing/config/{brand.ts,campaigns.ts,demo-data.ts}`.
  - Criar `src/modules/landing/contracts/waitlist.ts` (Zod v4 + normalizador/máscara de WhatsApp BR).
  - Criar `src/modules/landing/server/{rate-limit.ts,waitlist-sink.ts,waitlist-service.ts}` reutilizando `createLogger` de `src/lib/logger/index.ts`.
  - Criar `src/app/api/waitlist/route.ts` e `src/app/api/waitlist/events/route.ts`.
  - Atualizar `.env.example` e conferir `.gitignore` para `storage/`.
  - Criar script de verificação `scripts/verify-landing-waitlist.mjs`.
- **Fora de escopo:** Componentes visuais da landing page, alteração em `src/app/page.tsx` ou banco de dados PostgreSQL.
- **Trilha:** `média`
- **Repositório-alvo:** `app`
- **Arquivos prováveis:**
  - Novos: `src/modules/landing/config/brand.ts`, `src/modules/landing/config/campaigns.ts`, `src/modules/landing/config/demo-data.ts`, `src/modules/landing/contracts/waitlist.ts`, `src/modules/landing/server/rate-limit.ts`, `src/modules/landing/server/waitlist-sink.ts`, `src/modules/landing/server/waitlist-service.ts`, `src/app/api/waitlist/route.ts`, `src/app/api/waitlist/events/route.ts`, `scripts/verify-landing-waitlist.mjs`
  - Existentes: `.env.example`, `.gitignore`
- **Resultado esperado:** APIs de captura e telemetria Fake Door prontas, tipadas, protegidas contra spam/PII e plugáveis a webhook externo ou JSONL local.
- **Testes esperados:** Execução de `scripts/verify-landing-waitlist.mjs` validando Zod (sucesso/erro), máscara BR, honeypot silencioso, rate limit `429` e ausência de WhatsApp completo nos logs JSON.
- **Comandos reais de validação:** `npm.cmd run lint`, `npm.cmd run typecheck`, `node scripts/verify-landing-waitlist.mjs`, `npm.cmd run build`
- **Critérios de aceite verificáveis:**
  1. `POST /api/waitlist` aceita payload válido (`201`), rejeita inválido (`400`), ignora honeypot preenchido (`200` sem persistir) e limita rajadas (`429`).
  2. `POST /api/waitlist/events` aceita apenas eventos da allowlist (`202`) e rejeita desconhecidos (`400`).
  3. Logs emitidos nunca expõem o número completo do WhatsApp.
  4. `lint`, `typecheck` e `build` sem `DATABASE_URL` retornam exit code `0`.
- **Restrições:** Não instalar novas bibliotecas; não alterar módulos reservados do MVP (`src/modules/{auth,billing,catalog,questions,review,study,admin}`).
- **Dependências:** `TASK-INC0-001` (já concluída)
- **Autonomia:** `B`
- **Contexto mínimo para execução:** Ler `FEATURE_SPEC.md`, `IMPLEMENTATION_PLAN.md`, `src/lib/logger/index.ts`, `.env.example` e `package.json`.
- **Referências obrigatórias:** `docs/features/FEAT-012/FEATURE_SPEC.md`, `docs/features/FEAT-012/IMPLEMENTATION_PLAN.md`
- **Referências condicionais:** `docs/testing/QUALITY_PLAN.md` (Seção 6 — higiene de logs)
- **Critério de bloqueio:** Conflito com `zod` v4 ou indisponibilidade de permissão de escrita em `LOCAL_STORAGE_DIR` no ambiente local.
- **Prompt de execução:** `$pda-run TASK-FEAT012-001`

---

## `TASK-FEAT012-002` — Implementar identidade visual (`BrandMark`), utilitários CSS V2 e Hero interativo

- **ID:** `TASK-FEAT012-002`
- **Feature ID:** `FEAT-012`
- **Objetivo:** Atualizar a identidade visual (emblema escudo + check sem `"A"` genérico), adicionar os estilos V2 respeitando Apple HIG (`Liquid Glass` na barra fixa, `prefers-reduced-motion`, `prefers-reduced-transparency`, foco visível) e construir a dobra principal (`HeroSection`) com seletor de 4 áreas, smartphone interativo (4 questões comentadas) e letreiro regional.
- **Escopo:**
  - Atualizar `src/app/icon.svg`, `src/app/layout.tsx` (peso `800` em `Plus_Jakarta_Sans` + metadados de `BRAND_CONFIG`) e `src/app/globals.css`.
  - Criar `src/modules/landing/components/brand-mark.tsx`.
  - Criar `src/modules/landing/components/hero-section.tsx` (Navbar fixa responsiva `360px+`, Hero escuro `#07111F`, seletor de 4 áreas sincronizado com as 4 questões comentadas no mockup de smartphone, 2 cards flutuantes em `xl+` e letreiro regional de Goiás).
- **Fora de escopo:** Demais seções abaixo do Hero, modal Lista VIP e substituição final de `src/app/page.tsx`.
- **Trilha:** `média`
- **Repositório-alvo:** `app`
- **Arquivos prováveis:**
  - Existentes: `src/app/icon.svg`, `src/app/layout.tsx`, `src/app/globals.css`
  - Novos: `src/modules/landing/components/brand-mark.tsx`, `src/modules/landing/components/hero-section.tsx`
- **Resultado esperado:** Dobra principal de alto impacto pronta, acessível (contraste `>= 4.5:1`, alvos `>= 44px`), com zero `"A"` genérico e prévia interativa de questões funcionando nas 4 áreas.
- **Testes esperados:** Compilação TypeScript strict, ESLint e validação de build sem banco.
- **Comandos reais de validação:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`
- **Critérios de aceite verificáveis:**
  1. `BrandMark` e `src/app/icon.svg` usam o emblema geométrico de escudo + check (sem letra `"A"`).
  2. Trocar entre `Aux. Administrativo`, `Professor`, `Téc. Enfermagem` e `Agente de Saúde` atualiza a questão exibida no smartphone e o rótulo do cargo.
  3. Responder qualquer alternativa revela feedback verde/vermelho + ícone + explicação comentada e botão para próxima questão.
  4. Todos os botões do Hero e Navbar usam `Lista VIP` e mantêm contraste `>= 4.5:1`.
- **Restrições:** Manter intactos todos os tokens Paper em `src/app/globals.css`; usar `overflow: clip` (nunca `overflow: hidden` que quebre `sticky`); respeitar `prefers-reduced-motion` e `prefers-reduced-transparency`.
- **Dependências:** `TASK-FEAT012-001`
- **Autonomia:** `B`
- **Contexto mínimo para execução:** Ler `IMPLEMENTATION_PLAN.md`, `src/app/globals.css`, `src/app/layout.tsx` e `src/modules/landing/config/*`.
- **Referências obrigatórias:** `docs/features/FEAT-012/IMPLEMENTATION_PLAN.md`, protótipo aprovado `aprova-concursos-landing-v2.html`
- **Referências condicionais:** `docs/testing/QUALITY_PLAN.md` (Seção 7 — UI e acessibilidade)
- **Critério de bloqueio:** Divergência visual relevante em relação ao protótipo V2 aprovado.
- **Prompt de execução:** `$pda-run TASK-FEAT012-002`

---

## `TASK-FEAT012-003` — Implementar seções interativas, Modal Sheet da Lista VIP e montar `/`

- **ID:** `TASK-FEAT012-003`
- **Feature ID:** `FEAT-012`
- **Objetivo:** Construir as seções interativas abaixo do Hero (`CargoExplorer`, `PlatformTour`, `SavingsCalculator`, `OfferAndFaq`), o modal acessível `VipSheetModal` integrado a `POST /api/waitlist` e `POST /api/waitlist/events`, e publicar a landing page completa em `src/app/page.tsx`.
- **Escopo:**
  - Criar `src/modules/landing/components/cargo-explorer.tsx`.
  - Criar `src/modules/landing/components/platform-tour.tsx` (Segmented Control `2×2` no mobile, cronômetro ao vivo + alternativas A/B/C clicáveis na Aba 1, gráficos SVG na Aba 2, Caderno de Erradas na Aba 3, Estudo no Celular na Aba 4).
  - Criar `src/modules/landing/components/savings-calculator.tsx` (Segmented Control `3`/`6`/`9`/`12` meses + barras proporcionais).
  - Criar `src/modules/landing/components/offer-and-faq.tsx` (perfis reais, oferta `R$ 19,90` vs. assinatura, FAQ com `aria-expanded`, banner final Lista VIP e rodapé com links `/privacidade` e `/termos`).
  - Criar `src/modules/landing/components/vip-sheet-modal.tsx` (Sheet acessível, `Esc`, restauração de foco, máscara WhatsApp, campo honeypot oculto, captura de UTMs da URL e envio real para `POST /api/waitlist`).
  - Criar `src/modules/landing/components/landing-page-view.tsx` e `src/modules/landing/index.ts`.
  - Atualizar `src/app/page.tsx` para renderizar `LandingPageView` com a campanha padrão (`goias`).
- **Fora de escopo:** Rotas `/c/[slug]`, `/privacidade` e `/termos` (tratadas em `TASK-FEAT012-004`).
- **Trilha:** `média`
- **Repositório-alvo:** `app`
- **Arquivos prováveis:**
  - Novos: `src/modules/landing/components/{cargo-explorer.tsx,platform-tour.tsx,savings-calculator.tsx,offer-and-faq.tsx,vip-sheet-modal.tsx,landing-page-view.tsx}`, `src/modules/landing/index.ts`
  - Existentes: `src/app/page.tsx`
- **Resultado esperado:** Página inicial `/` 100% funcional, fiel ao protótipo V2 aprovado, capturando leads reais na Lista VIP e registrando eventos anônimos de funil.
- **Testes esperados:** `lint`, `typecheck`, `build` sem banco e teste manual/smoke do envio do modal para `POST /api/waitlist`.
- **Comandos reais de validação:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`
- **Critérios de aceite verificáveis:**
  1. Zero ocorrências de `"lista prioritária"`, `"RF08"` ou `"PWA"` em texto visível.
  2. Clicar em `"Entrar na Lista VIP deste cargo"` no Explorador pré-preenche o cargo no modal.
  3. Submeter o modal dispara `POST /api/waitlist`, aplica máscara no WhatsApp, exibe estado de carregamento/erro/sucesso e registra o evento de clique CTA em `POST /api/waitlist/events`.
  4. Modal rola com segurança em telas baixas (`max-h-[92dvh]`), fecha com `Esc` e restaura foco ao botão de origem.
- **Restrições:** Nenhum `dangerouslySetInnerHTML` com dados de usuário; não prometer recursos fora do escopo do PRD v3.0.
- **Dependências:** `TASK-FEAT012-002`
- **Autonomia:** `B`
- **Contexto mínimo para execução:** Ler `IMPLEMENTATION_PLAN.md`, `src/modules/landing/contracts/waitlist.ts` e `src/modules/landing/components/hero-section.tsx`.
- **Referências obrigatórias:** `docs/features/FEAT-012/IMPLEMENTATION_PLAN.md`, protótipo aprovado `aprova-concursos-landing-v2.html`
- **Referências condicionais:** `docs/product/PRD.md` (Seção 8 — limites de escopo)
- **Critério de bloqueio:** Erro de hidratação React 19 (ex.: timer ou `URLSearchParams` sem isolamento client-side em `useEffect`).
- **Prompt de execução:** `$pda-run TASK-FEAT012-003`

---

## `TASK-FEAT012-004` — Criar rotas regionais `/c/[slug]` (SEO/OG), páginas legais e validação integrada

- **ID:** `TASK-FEAT012-004`
- **Feature ID:** `FEAT-012`
- **Objetivo:** Entregar a reutilização por cidade (`/c/[slug]` com `generateMetadata` SEO/Open Graph), criar as páginas legais mínimas (`/privacidade` e `/termos`) e executar a validação integrada ponta a ponta (HTTP + build sem DB + responsividade `360px`/`768px`/`1280px`).
- **Escopo:**
  - Criar `src/app/c/[slug]/page.tsx` com `generateStaticParams`, `generateMetadata` (título, descrição e Open Graph por município) e `notFound()` para slugs desconhecidos.
  - Criar `src/app/privacidade/page.tsx` e `src/app/termos/page.tsx` coerentes com a Lista VIP e `DEC-20`/`DEC-24` (LGPD + independência das bancas + canal de contato).
  - Executar bateria completa de validação (`lint`, `typecheck`, `build` sem `DATABASE_URL`, `scripts/verify-landing-waitlist.mjs`, smoke HTTP em todas as rotas e inspeção responsiva no navegador em `360×800`, `768×1024` e `1280×800`).
- **Fora de escopo:** Deploy em produção / configuração de domínio (decisão posterior do dono do produto).
- **Trilha:** `média`
- **Repositório-alvo:** `app`
- **Arquivos prováveis:**
  - Novos: `src/app/c/[slug]/page.tsx`, `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`
- **Resultado esperado:** Landing page regional multi-cidades pronta para deploy imediato, com SEO/OG, páginas legais e validação completa comprovada.
- **Testes esperados:** Script `verify-landing-waitlist.mjs`, smoke HTTP (`200`/`404`/`201`/`400`/`202`) e verificação visual responsiva sem erros de console nem overflow horizontal.
- **Comandos reais de validação:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, `node scripts/verify-landing-waitlist.mjs`
- **Critérios de aceite verificáveis:**
  1. `/c/inhumas`, `/c/anapolis` e `/c/itaberai-pre-edital` respondem `200` com metadados `<title>` e `og:title` próprios e cidade pré-preenchida no modal Lista VIP; `/c/inexistente` responde `404`.
  2. `/privacidade` e `/termos` respondem `200`, são legíveis em `360px` e trazem link de retorno para `/`.
  3. Zero erros de console, zero erro de hidratação e zero overflow horizontal em `360×800`, `768×1024` e `1280×800`.
  4. `lint`, `typecheck` e `build` sem `DATABASE_URL` encerram com exit code `0`.
- **Restrições:** Não alterar código fora de `src/modules/landing/` e das rotas novas desta task.
- **Dependências:** `TASK-FEAT012-003`
- **Autonomia:** `B`
- **Contexto mínimo para execução:** Ler `IMPLEMENTATION_PLAN.md`, `src/modules/landing/config/campaigns.ts` e `src/modules/landing/components/landing-page-view.tsx`.
- **Referências obrigatórias:** `docs/features/FEAT-012/FEATURE_SPEC.md`, `docs/features/FEAT-012/IMPLEMENTATION_PLAN.md`
- **Referências condicionais:** `docs/testing/QUALITY_PLAN.md` (Seção 7 — `360×800`)
- **Critério de bloqueio:** Qualquer falha em `build` sem `DATABASE_URL` ou overflow horizontal em `360×800`.
- **Prompt de execução:** `$pda-run TASK-FEAT012-004`
