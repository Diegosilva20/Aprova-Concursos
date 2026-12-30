# Implementation Plan — FEAT-012: Landing Page Regional de Validação (Lista VIP · Fake Door)

## Cabeçalho
- **Feature ID:** `FEAT-012`
- **Status:** Pronto para revisão e aprovação do dono do produto (nenhum arquivo em `src/` alterado ainda)
- **Data:** 2026-12-29
- **Fontes lidas:**
  - `docs/features/FEAT-012/FEATURE_SPEC.md`
  - `docs/architecture/TECHNICAL_PLAN.md` (referência de padrões modulares, mobile-first `>= 360px`, segurança de logs e build sem DB)
  - `docs/testing/QUALITY_PLAN.md` (contraste WCAG, `360px`, higiene anti-PII)
  - `docs/implementation/PROJECT_STATE.md` (`TASK-INC0-001` concluída; sem DB/Vitest ainda)
  - Codebase real inspecionado: `package.json`, `next.config.ts`, `.env.example`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/icon.svg`, `src/lib/logger/index.ts`
  - Protótipo visual aprovado: `aprova-concursos-landing-v2.html`

---

## 1. Objetivo técnico
Implementar a **Landing Page Regional de Validação (Lista VIP · Fake Door)** sobre a fundação existente (`TASK-INC0-001`, Next.js `16.5.3` App Router + Tailwind CSS v4 + Zod v4 + `lucide-react`) com:
- Arquitetura modular isolada em `src/modules/landing/` (sem acoplar nem poluir os módulos futuros do MVP).
- Template 100% orientado a configuração (`brand.ts` e `campaigns.ts`) para troca rápida de nome/domínio e criação instantânea de novas páginas de cidades (`/c/[slug]`).
- Endpoints server-side enxutos (`POST /api/waitlist` e `POST /api/waitlist/events`) com validação Zod, anti-bot (honeypot + rate limit), higiene rigorosa de logs (zero WhatsApp em log) e destino plugável (`WaitlistSink`: webhook externo via `WAITLIST_WEBHOOK_URL` ou JSONL local).
- Fidelidade total ao design V2 aprovado (Apple Design HIG + Frontend Design + Copy Lista VIP), mantendo `next build` 100% funcional sem `DATABASE_URL` e excelente performance em 4G mobile.

## 2. Repositório(s) ou módulos-alvo de cada parte
- **Repositório único (`single-repo`):** `app` (`.`) para código-fonte e `pda` (`.`) para documentação/rastreabilidade.
- **Módulo novo de domínio/UI da landing:** `src/modules/landing/`
  - `config/` — marca centralizada, campanhas regionais, cargos/pesos e questões da demonstração.
  - `contracts/` — schemas Zod e tipos compartilhados entre client e Route Handlers.
  - `server/` — `WaitlistSink` (webhook + JSONL local), rate limiter leve em memória e helper de sanitização.
  - `components/` — componentes React modulares (Server Components onde estático; Client Components apenas nas ilhas interativas).
- **Rotas App Router:** `src/app/page.tsx`, `src/app/c/[slug]/page.tsx`, `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`, `src/app/api/waitlist/route.ts`, `src/app/api/waitlist/events/route.ts`.

## 3. Componentes e arquivos afetados (existentes vs. novos)

### Arquivos existentes (atualizações pontuais e justificadas)
| Arquivo existente | Mudança prevista | Justificativa |
|---|---|---|
| `src/app/layout.tsx` | Incluir peso `"800"` em `Plus_Jakarta_Sans`, importar nome/descrição de `BRAND_CONFIG` e adicionar metadados Open Graph padrão | Evitar *faux bold* nos títulos `font-extrabold` do Hero e centralizar renomeação futura da marca |
| `src/app/globals.css` | Adicionar utilitários CSS específicos da landing (`.hero-stage`, `.glass-nav`, `.glass-dark`, `.btn-shimmer`, `.segmented-track`, `.marquee-track`, `scroll-behavior: smooth`, `prefers-reduced-motion` / `prefers-reduced-transparency`) preservando 100% dos tokens Paper existentes | Reproduzir fielmente o visual V2 aprovado sem poluir tokens oficiais nem adicionar libs CSS |
| `src/app/icon.svg` | Atualizar do `"A"` genérico para o novo emblema geométrico **escudo + check de aprovação** | Coerência visual imediata com o feedback do dono do produto (e pronto para troca de nome) |
| `src/app/page.tsx` | Substituir o placeholder técnico `Fundação INC-000` pela composição da `LandingPageView` com a campanha padrão (`goias`) | Entregar a página principal de validação na raiz `/` |
| `.env.example` | Documentar variáveis opcionais `WAITLIST_WEBHOOK_URL`, `WAITLIST_WEBHOOK_SECRET`, `NEXT_PUBLIC_SUPPORT_WHATSAPP` e `NEXT_PUBLIC_SUPPORT_EMAIL` | Permitir plugar Google Sheets/Make/n8n no deploy sem alterar código |
| `.gitignore` | Confirmar exclusão de `storage/` (ou `storage/waitlist-*.jsonl`) caso ainda não esteja ignorado | Impedir commit acidental de leads locais com WhatsApp |

### Arquivos novos
| Arquivo novo | Camada | Responsabilidade |
|---|---|---|
| `src/modules/landing/config/brand.ts` | Config | Fonte única de verdade da marca (`name`, `accentWord`, `shortTag`, `supportEmail`, `legalNotice`, `priceDisplay`) lendo `NEXT_PUBLIC_APP_NAME` |
| `src/modules/landing/config/campaigns.ts` | Config | Catálogo tipado de campanhas regionais (`goias`, `inhumas`, `anapolis`, `itaberai-pre-edital`), SEO/OG por cidade e ticker de municípios |
| `src/modules/landing/config/demo-data.ts` | Config | 4 cargos com pesos/disciplinas (`adm`, `prof`, `enf`, `acs`), 4 questões comentadas interativas (Português, Adm. Pública, LDB, SUS) e FAQ |
| `src/modules/landing/contracts/waitlist.ts` | Contrato | Schemas Zod v4 (`WaitlistLeadSchema`, `WaitlistEventSchema`), normalizador de telefone BR (`normalizeBrWhatsapp`, `formatBrWhatsapp`) e tipos de resposta |
| `src/modules/landing/server/rate-limit.ts` | Backend | Rate limiter enxuto por IP em janela deslizante (com limite máximo de chaves e expiração automática) para proteção de `/api/waitlist*` |
| `src/modules/landing/server/waitlist-sink.ts` | Backend | Interface `WaitlistSink` + `WebhookWaitlistSink` (POST JSON com timeout 5s e header de segredo opcional) + `LocalJsonlWaitlistSink` (dev/fallback com path traversal safe dentro de `LOCAL_STORAGE_DIR`) |
| `src/modules/landing/server/waitlist-service.ts` | Backend | Orquestração de captura de lead e eventos, detecção silenciosa de honeypot, extração de DDD sem logar telefone completo e logging sanitizado via `createLogger("landing-waitlist")` |
| `src/app/api/waitlist/route.ts` | API | `POST /api/waitlist` — valida, aplica rate limit, grava/envia via `WaitlistSink`, retorna `201`/`400`/`429`/`503` |
| `src/app/api/waitlist/events/route.ts` | API | `POST /api/waitlist/events` — registra eventos anônimos de funil Fake Door (`202`/`400`/`429`) |
| `src/modules/landing/components/brand-mark.tsx` | UI | Emblema vetorial SVG (escudo + check + destaque ciano) + wordmark em dois pesos |
| `src/modules/landing/components/hero-section.tsx` | UI (Client) | Navbar fixa `Liquid Glass`, Hero escuro, seletor de 4 áreas sincronizado com o smartphone interativo (4 questões) e letreiro regional |
| `src/modules/landing/components/cargo-explorer.tsx` | UI (Client) | Explorador interativo de 4 cargos + painel de pesos proporcionais + CTA com pré-preenchimento do cargo |
| `src/modules/landing/components/platform-tour.tsx` | UI (Client) | Tour de 4 abas com Apple Segmented Control, simulado com cronômetro vivo + opções clicáveis, Raio-X SVG, Caderno de Erradas e Estudo no Celular |
| `src/modules/landing/components/savings-calculator.tsx` | UI (Client) | Calculadora interativa (3/6/9/12 meses) com barras proporcionais animadas e destaque de economia |
| `src/modules/landing/components/offer-and-faq.tsx` | UI (Client) | Perfis reais de rotina, Palco de Oferta (`R$ 19,90` vs. assinatura), FAQ acessível (`aria-expanded`), Banner final Lista VIP e Rodapé |
| `src/modules/landing/components/vip-sheet-modal.tsx` | UI (Client) | Modal Sheet acessível (`role="dialog"`, alça superior, `Esc`, restauração de foco, máscara WhatsApp, UTMs, estados loading/erro/sucesso) |
| `src/modules/landing/components/landing-page-view.tsx` | UI (Client shell) | Coordena estado compartilhado (cargo selecionado, abertura do modal Lista VIP, captura de UTMs da URL e envio de telemetria leve via `sendBeacon`/`fetch`) |
| `src/app/c/[slug]/page.tsx` | Rota SSR/Static | Página reutilizável por cidade com `generateStaticParams`, `generateMetadata` (Open Graph/WhatsApp) e `notFound()` para slugs desconhecidos |
| `src/app/privacidade/page.tsx` | Rota | Política de Privacidade enxuta e transparente da Lista VIP (LGPD) |
| `src/app/termos/page.tsx` | Rota | Termos de Uso e aviso legal de independência institucional (pré-lançamento) |
| `src/modules/landing/index.ts` | Barrel | Exportação pública limpa do módulo |
| `scripts/verify-landing-waitlist.mjs` | Teste | Script executável via Node (`node`) validando Zod, máscara/normalização de telefone, honeypot, rate limit e zero vazamento de WhatsApp nos logs |

## 4. Contratos / APIs / schemas

### `POST /api/waitlist`
```ts
// Request JSON validado por WaitlistLeadSchema (Zod v4)
{
  city: string;         // trim, min 2, max 80
  role: string;         // trim, min 2, max 80
  whatsapp: string;     // normalizado para dígitos: 10 ou 11 dígitos (DDD válido 11..99)
  scenarioSlug: string; // ex.: "goias" | "inhumas" | "anapolis" | "itaberai-pre-edital"
  sourceCta: string;    // max 60, ex.: "hero-primary", "cargo-explorer", "pricing-spotlight"
  utmSource?: string;   // max 80
  utmMedium?: string;   // max 80
  utmCampaign?: string; // max 80
  website?: string;     // honeypot invisível (deve estar vazio)
}
```
- **201 Created:** `{ ok: true, leadId: string, message: "Vaga confirmada na Lista VIP." }`
- **400 Bad Request:** `{ ok: false, error: "Verifique os campos informados.", fieldErrors: { city?, role?, whatsapp? } }`
- **429 Too Many Requests:** `{ ok: false, error: "Muitas tentativas em sequência. Aguarde um minuto e tente novamente." }`
- **503 Service Unavailable:** `{ ok: false, error: "Não conseguimos salvar seu cadastro agora. Tente novamente em instantes." }`

### `POST /api/waitlist/events`
```ts
// Request JSON validado por WaitlistEventSchema (Zod v4)
{
  event: "cta_click" | "demo_answer" | "cargo_explore" | "tour_tab" | "calculator_months";
  scenarioSlug: string; // max 40
  detail?: string;      // max 60 (ex.: "hero-primary", "adm", "simulado", "6m") — sem PII
}
```
- **202 Accepted:** `{ ok: true }`

### Payload enviado ao `WAITLIST_WEBHOOK_URL` (quando configurado)
```json
{
  "type": "waitlist_lead",
  "leadId": "uuid",
  "createdAt": "2026-12-29T20:45:00.000Z",
  "city": "Prefeitura de Inhumas – GO",
  "role": "Auxiliar Administrativo",
  "whatsapp": "62999999999",
  "whatsappFormatted": "(62) 99999-9999",
  "scenarioSlug": "inhumas",
  "sourceCta": "hero-primary",
  "utm": { "source": "instagram", "medium": "cpc", "campaign": "inhumas-go" }
}
```
*(Compatível direto com um script de 15 linhas no Google Apps Script para cair em uma Google Sheet automaticamente, ou com Make/n8n/Zapier!)*

## 5. Dados e migrações
- **Migrações SQL:** `Não aplicável` nesta fase (decisão proposital de validar antes de subir PostgreSQL/Drizzle no `TASK-INC0-003`).
- **Armazenamento transitório:**
  - Produção recomendada para validação rápida: `WAITLIST_WEBHOOK_URL` apontando para Google Sheets / n8n / Make.
  - Desenvolvimento local (sem webhook): arquivos `storage/waitlist-leads.jsonl` e `storage/waitlist-events.jsonl` sob `LOCAL_STORAGE_DIR` (com verificação de path seguro e ignorados no `.gitignore`).
- **Evolução futura:** o formato do lead mapeia 1:1 para uma eventual tabela `waitlist_leads` no Drizzle caso o projeto avance para `INC-001`.

## 6. Serviços / lógica de domínio
- **`normalizeBrWhatsapp(raw)` / `formatBrWhatsapp(raw)`:** extrai dígitos, aceita 10 ou 11 dígitos (rejeita DDD inválido ou sequências repetidas como `00000000000`) e formata `(XX) XXXXX-XXXX` / `(XX) XXXX-XXXX`.
- **`resolveCampaign(slug)`:** retorna a campanha tipada para `goias` (padrão) ou slugs cadastrados; retorna `null` para slugs inválidos (disparando `notFound()`).
- **`submitWaitlistLead(input, context)`:** valida Zod → verifica honeypot → checa rate limit (`5 req / 10 min` por IP em `/api/waitlist`; `60 req / 10 min` em `/api/waitlist/events`) → persiste via `WaitlistSink` → emite log estruturado sem PII.

## 7. Autenticação e autorização
- **Autenticação:** `Não aplicável` (landing page pública de validação pré-lançamento).
- **Autorização:** não existe rota `GET` pública de leitura de leads; os leads ficam acessíveis apenas ao dono do produto no destino externo (planilha/webhook) ou no disco local em desenvolvimento.

## 8. Eventos, logs, auditoria e notificações
- **Logger estruturado:** reutiliza `createLogger("landing-waitlist")` de `src/lib/logger/index.ts`.
- **Política anti-PII nos logs:** nunca passar `whatsapp` no `metadata`; registrar apenas `leadId`, `scenarioSlug`, `sourceCta`, `city`, `role`, `ddd` (2 dígitos), `utmSource` e `sink` (`webhook` | `local_jsonl`).
- **Eventos de validação Fake Door:** cliques em CTA (`cta_click`), respostas na prévia (`demo_answer`), troca de cargo (`cargo_explore`), troca de aba no Tour (`tour_tab`) e simulação de economia (`calculator_months`) enviados de forma assíncrona e silenciosa (`keepalive: true`), sem travar a interface.
- **Notificações:** opcionalmente tratadas no destino do webhook (ex.: alerta por e-mail/Telegram/WhatsApp via Apps Script ou n8n ao receber um lead VIP).

## 9. Estratégia de testes da feature
Alinhada aos comandos reais disponíveis hoje no `package.json` (`lint`, `typecheck`, `build`) + verificação automatizada executável sem exigir instalação prévia de Vitest/Playwright (`TASK-INC0-002`):
1. **Qualidade estática:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` (garantindo build verde sem `DATABASE_URL`).
2. **Testes automatizados de domínio/contrato (`scripts/verify-landing-waitlist.mjs`):**
   - Validação de payload válido e inválido (`city`, `role`, `whatsapp` com `< 10` dígitos ou dígitos repetidos);
   - Normalização e formatação `(62) 99999-9999`;
   - Silenciamento de honeypot;
   - Disparo do rate limiter após limite de requisições;
   - Verificação de que o log JSON emitido **nunca contém** o telefone completo.
3. **Smoke HTTP real em servidor Next.js local:**
   - `GET /` → `200`, `GET /c/inhumas` → `200`, `GET /c/inexistente` → `404`, `GET /privacidade` → `200`, `GET /termos` → `200`;
   - `POST /api/waitlist` válido → `201`, inválido → `400`, honeypot → `200` sem gravar;
   - `POST /api/waitlist/events` válido → `202`, evento fora da allowlist → `400`.
4. **Revisão visual e responsiva real no navegador:** conferir `360×800`, `768×1024` e `1280×800` (zero overflow horizontal, contraste, abertura/envio do modal Lista VIP e console sem erros).

## 10. Ordem técnica de implementação
1. **Etapa 1 — Backend, Contratos e Configuração (`TASK-FEAT012-001`):** `brand.ts`, `campaigns.ts`, `demo-data.ts`, `waitlist.ts` (Zod + máscara), `rate-limit.ts`, `waitlist-sink.ts`, `waitlist-service.ts`, Route Handlers `/api/waitlist` e `/api/waitlist/events`, `.env.example`, `.gitignore` e script de verificação.
2. **Etapa 2 — Identidade, CSS e Dobra Principal (`TASK-FEAT012-002`):** `icon.svg`, `layout.tsx` (peso 800 + OG), `globals.css` (utilitários V2 + `prefers-reduced-motion`/`transparency`), `BrandMark` e `HeroSection` (navbar Liquid Glass, 4 áreas, smartphone interativo com 4 questões e letreiro regional).
3. **Etapa 3 — Seções Interativas e Modal Lista VIP (`TASK-FEAT012-003`):** `CargoExplorer`, `PlatformTour` (4 abas + Segmented Control + cronômetro + SVG), `SavingsCalculator`, `OfferAndFaq`, `VipSheetModal` (acessível + máscara + UTMs + `POST /api/waitlist`) e montagem em `LandingPageView` + `src/app/page.tsx`.
4. **Etapa 4 — Rotas Regionais SEO, Páginas Legais e Validação Integrada (`TASK-FEAT012-004`):** `src/app/c/[slug]/page.tsx`, `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`, execução de `lint`/`typecheck`/`build`, smoke HTTP e validação responsiva (`360px`/`768px`/`1280px`).

## 11. Rollback / reversibilidade
- Feature 100% aditiva e isolada em `src/modules/landing/` + rotas novas.
- Rollback imediato: reverter os commits da `FEAT-012` restaura `src/app/page.tsx` e `src/app/icon.svg` ao estado de `TASK-INC0-001` sem qualquer impacto em schema ou migrations.

## 12. Riscos técnicos
- **Deploy em ambiente serverless (ex.: Vercel) sem `WAITLIST_WEBHOOK_URL` configurada:** disco em runtime serverless é efêmero; **mitigação:** se `NODE_ENV === "production"` e `WAITLIST_WEBHOOK_URL` não estiver definida, registrar aviso explícito `warn` no boot/requisição e documentar no guia rápido de deploy como plugar uma planilha Google em 5 minutos.
- **Rate limit em memória em múltiplas instâncias serverless:** oferece proteção básica por instância, não global; **mitigação:** aceitável para o escopo temporário de validação Fake Door + reforçado por honeypot; no MVP completo é substituído pelo `PostgresRateLimiter` (`FEAT-009`).
- **Mudança futura do nome da marca:** **mitigação:** 100% centralizado em `src/modules/landing/config/brand.ts` + `NEXT_PUBLIC_APP_NAME` e emblema neutro (escudo + check, sem letra `"A"`).

## 13. Impactos documentais
- `docs/planning/DEVELOPMENT_PLAN.md`: registrar adendo de trilha de validação pré-MVP (`FEAT-012`) sem alterar `INC-000`–`INC-004` nem `FEAT-001`–`FEAT-011`.
- `docs/implementation/PROJECT_STATE.md`: registrar `FEAT-012` e suas 4 tasks (`TASK-FEAT012-001`–`004`) preservando integralmente o histórico de `INC-000`.
- `.env.example`: documentar variáveis opcionais da Lista VIP.

## 14. Bloqueios ou decisões pendentes
- **Bloqueios para implementar localmente:** **Nenhum.** Tudo necessário já está instalado (`Next.js 16.5.3`, `Tailwind v4`, `Zod v4`, `lucide-react`, `Node v24`).
- **Decisões para antes do deploy com tráfego real (não bloqueiam codificação):**
  1. Confirmar destino externo dos leads (`WAITLIST_WEBHOOK_URL`: Google Sheets via Apps Script é a opção mais rápida e gratuita).
  2. Definir novo nome da marca + domínio `.com.br` antes de anunciar publicamente.
