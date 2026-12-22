# PRD — Aprova Concursos
## Plataforma inteligente de preparação para concursos públicos

**Versão:** 3.0  
**Status:** Escopo enxuto e especificações fechadas para início do MVP  
**Produto:** Web App Mobile-First instalável (sem modo offline no MVP)  
**Mercado inicial:** Concursos municipais de Goiás  
**Primeiro preparatório:** Concurso da Prefeitura de Itaberaí – GO  
**Modelo comercial (MVP):** Pagamento único de **R$ 19,90 por cargo** via Pix (sem mensalidade, sem combos/cupons no lançamento).

---

# 1. Visão geral do produto

## 1.1. Descrição

O **Aprova Concursos** é uma plataforma digital de preparação para concursos públicos focada em **concursos municipais**, oferecendo banco de questões comentadas, modo estudo com feedback imediato, simulados cronometrados fiéis ao edital e acompanhamento de desempenho individual.

O primeiro lançamento será direcionado ao concurso da **Prefeitura de Itaberaí – GO**, validando o modelo com um MVP enxuto e rápido de entregar, construído sobre uma base de questões reutilizável para expandir para outros municípios de Goiás e diferentes bancas organizadoras.

O candidato acessa a página do cargo, **testa gratuitamente 5 questões reais sem precisar criar conta**, e decide comprar o preparatório completo por **R$ 19,90 no Pix** com liberação automática em segundos.

## 1.2. Problema que o produto resolve

Candidatos de concursos municipais enfrentam dores pouco atendidas por grandes cursinhos:

- Falta de questões e simulados direcionados ao cargo específico do edital municipal.
- **Ausência quase total de questões de Legislação Municipal** (Lei Orgânica, Estatuto dos Servidores) e **Conhecimentos Locais** (História e Geografia do município), ignorados por plataformas nacionais.
- Alto custo e assinatura mensal obrigatória de cursos preparatórios tradicionais.
- Experiência ruim no celular (PDFs difíceis de ler, excesso de etapas até estudar).
- Falta de visibilidade sobre em quais disciplinas e assuntos o candidato mais erra.

## 1.3. Proposta de valor e diferencial competitivo

**Preparação direta ao ponto para o seu concurso municipal, seu cargo e sua banca — incluindo legislação e conhecimentos locais — por R$ 19,90 em pagamento único.**

Diferenciais centrais:

1. **Hiperfoco local:** questões autorais inéditas e comentadas de Lei Orgânica, legislação municipal e conhecimentos locais (onde os grandes players não atuam).
2. **Degustação sem atrito:** 5 questões grátis do cargo antes mesmo de criar conta ou pagar.
3. **Estudo prático no celular:** Modo Estudo (feedback e explicação imediatos + filtro de erros) e Modo Simulado (prova cronometrada com distribuição e pesos do edital).
4. **Explicações didáticas completas:** comentário da alternativa correta e justificativa do erro de cada alternativa incorreta, revisadas antes da publicação.

---

# 2. Objetivos e indicadores de sucesso

## 2.1. Objetivos do MVP

- Lançar rapidamente uma versão comercial enxuta, segura e confiável para o concurso de **Itaberaí – GO**.
- Validar demanda real e taxa de conversão antes de construir funcionalidades secundárias (combos, cartão, gamificação, IA ao vivo).
- Manter custo fixo adicional próximo de zero utilizando a **VPS existente + Neon Postgres (free tier) + Cloudflare R2**.
- Garantir qualidade editorial, integridade histórica (versionamento de questões) e segurança jurídica sobre a procedência do conteúdo.

## 2.2. Indicadores de sucesso (Fase 1 — Itaberaí, 90 dias)

| Indicador | Definição | Meta inicial |
|---|---|---|
| Primeiras vendas | Pedidos Pix confirmados | 50 vendas |
| Validação comercial | Compradores únicos | 100 compradores |
| Taxa de degustação | Visitantes da página do cargo que iniciam as 5 questões grátis | ≥ 25% |
| Conversão geral | Visitantes únicos da página do cargo → compra paga | ≥ 2,5% |
| Conversão pós-degustação | Visitantes que concluem as 5 questões grátis → compra paga | ≥ 8% |
| Engajamento | Média de questões respondidas por comprador nos 7 primeiros dias | ≥ 40 questões |
| Retenção D7 | Compradores que voltam a estudar em até 7 dias após a compra | ≥ 30% |
| Qualidade do banco | Questões sinalizadas com erro confirmado | < 2% do acervo |

---

# 3. Público-alvo e diretrizes de UX

## 3.1. Público principal

Candidatos de concursos públicos municipais (nível fundamental, médio, técnico e superior) que:

- Estudam majoritariamente pelo **smartphone** (muitas vezes em 4G ou intervalos curtos).
- Preferem pagar um valor único baixo via **Pix Copia e Cola** sem assinatura recorrente.
- Têm níveis variados de familiaridade com tecnologia e abandonam fluxos longos ou confusos.

## 3.2. Diretrizes de experiência (Mobile-First)

- **Zero fricção na entrada:** responder 5 questões reais do cargo sem login.
- **Transparência antes da compra:** mostrar claramente na página do cargo as disciplinas do edital, a **quantidade real de questões disponíveis na plataforma por disciplina**, o preço (R$ 19,90) e a regra de validade do acesso.
- **Legibilidade mobile:** tipografia confortável para enunciados, contraste adequado e botões amplos para seleção de alternativas em telas a partir de 360px.
- **Checkout direto ao ponto:** conta simples (nome, e-mail e senha) → QR Code + botão "Copiar código Pix" → liberação automática na própria tela assim que o pagamento é confirmado.
- **Botão "Reportar erro"** acessível em todas as questões.

---

# 4. Modelo comercial e regras de negócio

## 4.1. Oferta do MVP (Foco total em validação)

No lançamento, o produto será comercializado **exclusivamente como preparatório individual por cargo pelo preço único de R$ 19,90**.

- **Decisão explícita de escopo:** **combos, pacotes multi-cargo e cupons de desconto ficam adiados para a v1.1** (após validar as primeiras 30–50 vendas). Isso simplifica a proposta de valor, reduz complexidade de checkout/reembolso parcial e elimina atraso no lançamento.
- O candidato que prestar mais de um cargo pode adquirir cada preparatório separadamente usando a mesma conta; os acessos são independentes e acumulativos.
- O sistema impede compra duplicada de um cargo cujo usuário já possua acesso ativo.
- **Atribuição simples:** o pedido registra passivamente parâmetros de URL (`utm_source`, `utm_medium`, `utm_campaign`) para identificar quais canais de divulgação trazem vendas, sem exigir gestão de cupons no MVP.

## 4.2. Acesso gratuito vs. acesso pago

**Acesso gratuito:**
- Navegação pelo catálogo de concursos e cargos, com resumo do edital e contagem real de questões por disciplina.
- Degustação de **5 questões reais por cargo sem exigir cadastro** (com pontuação final e explicação comentada de amostra).
- Criação de conta gratuita para consultar histórico de compras e acessos.

**Acesso pago (R$ 19,90 por cargo adquirido):**
- Banco completo de questões vinculadas àquele cargo.
- **Modo Estudo** (filtros por disciplina, assunto e *"Somente que errei"* + feedback e explicação imediatos).
- **Modo Simulado** (Simulado Oficial do Cargo com pesos do edital e Simulado Rápido por Disciplina, cronometrados).
- Explicações completas (justificativa da alternativa correta e de cada incorreta).
- Histórico de tentativas e painel de desempenho por disciplina e assunto.

---

# 5. Pagamentos, direitos de acesso e conformidade jurídica

## 5.1. Fluxo de pagamento (Pix — Mercado Pago)

- Integração inicial exclusiva com **Pix via Mercado Pago**, encapsulada atrás de uma interface `PaymentProvider` (permitindo adicionar cartão ou outro gateway na v1.1 sem reescrever o domínio).
- **Máquina de estados (`orders` e `payments`):**
  - `pending`: cobrança Pix criada com expiração de **30 minutos**.
  - `paid`: pagamento confirmado e acesso liberado.
  - `expired`: Pix venceu sem pagamento.
  - `cancelled`: cancelado antes da confirmação.
  - `refunded` / `chargeback`: pagamento estornado ou contestado.
- **Prevenção de cobranças duplicadas:** se o usuário já possuir um Pix `pending` dentro da janela de validade para o mesmo cargo, o sistema reapresenta o mesmo QR Code / Copia e Cola em vez de criar uma nova transação.

## 5.2. Confirmação em dupla verificação e reconciliação

O acesso **jamais** é liberado apenas por retorno do navegador. A confirmação segue obrigatoriamente 4 passos no backend:

1. **Validação de autenticidade:** o endpoint de webhook valida a assinatura criptográfica HMAC (`x-signature`) enviada pelo Mercado Pago.
2. **Idempotência:** verifica e registra o identificador do evento na tabela `webhook_events` (`external_event_id` UNIQUE), ignorando reenvios duplicados com HTTP 200.
3. **Confirmação direta na API do gateway:** o servidor consulta `GET /v1/payments/{id}` no Mercado Pago confirmando `status === "approved"`, valor pago idêntico a `order.amount_cents` e `external_reference === order.id`.
4. **Efetivação atômica:** em transação SQL única no PostgreSQL, atualiza `payment` e `order` para `paid`, cria `access_grant` (`status = active`) e dispara e-mail de confirmação via Resend.

- **Experiência na tela:** enquanto o usuário aguarda na tela do Pix, um polling leve verifica o status do pedido e redireciona automaticamente para o preparatório segundos após o webhook processar.
- **Fallback operacional (Reconciliação):** caso algum webhook falhe ou atrase, o painel administrativo oferece o botão **"Reconsultar pagamento no Mercado Pago"** (que executa os passos 3 e 4 manualmente) e uma rotina periódica leve pode verificar pedidos `pending` recentes.

## 5.3. Duração do preparatório e adiamento de prova

Regra exibida de forma clara antes da compra:

- O acesso ao cargo adquirido é válido até **30 dias após a data oficial da prova do concurso**, garantindo sempre um **prazo mínimo de 180 dias corridos** a partir da confirmação do pagamento (prevalecendo a data mais distante).
- **Prorrogação em caso de adiamento/suspensão:** o registro em `access_grants` possui a flag `sync_with_contest_exam_date = true`. Caso a prefeitura adie a prova, o administrador atualiza `exam_date` no concurso e aciona a prorrogação em lote, estendendo automaticamente `expires_at` de todos os acessos vinculados.

## 5.4. Reembolso (CDC) e revogação de acesso

- **Direito de arrependimento (CDC Art. 49):** garantido integralmente em até **7 dias corridos** após a confirmação do pagamento, mediante solicitação simples por e-mail/canal de suporte e estorno via Mercado Pago.
- **Revogação automática:** ao receber webhook de `refunded` ou `chargeback` (ou ao confirmar estorno pelo admin), o sistema altera imediatamente `access_grant.status` para `revoked`, grava `revoked_at`, `revoked_reason` e registra em `audit_logs`. O bloqueio ao conteúdo pago ocorre na hora, preservando os registros financeiros/fiscais do pedido.
- **Suspensão administrativa:** em caso comprovado de fraude, scraping ou compartilhamento abusivo de credenciais (conforme Termos de Uso), o admin pode suspender a conta ou revogar o acesso com justificativa obrigatória registrada em auditoria.

## 5.5. Procedência e autorização de uso das questões (Compliance autoral)

Para evitar passivos jurídicos e não travar o lançamento dependendo de autorizações lentas de bancas:

- **Estratégia prioritária do MVP:** compor o banco majoritariamente com questões **100% autorais (`autoral`)** e **autorais assistidas por IA revisadas (`ia_revisada`)**, modeladas no estilo, formato e grau de dificuldade da banca organizadora, utilizando exclusivamente **legislação pública oficial** (que não possui proteção autoral conforme Art. 8º, IV da Lei 9.610/98), conhecimentos gerais e textos próprios ou em domínio público.
- **Restrição rigorosa para questões de provas anteriores (`oficial`):**
  - Somente cadastrar quando a origem pública for verificada (`banca`, `órgão`, `ano`, `cargo`) e não houver restrição expressa conhecida.
  - **Proibição absoluta** de copiar integralmente obras de terceiros protegidas por direitos autorais (tirinhas, charges, crônicas, poemas, reportagens jornalísticas) sem autorização formal do titular. Questões de interpretação de texto devem utilizar textos próprios, textos em domínio público ou atos normativos/oficiais.
- **Transparência de procedência:** toda questão informa claramente sua origem (`Autoral`, `Autoral (revisada)` ou `Prova pública — Banca/Órgão/Ano`), jamais apresentando questão autoral/IA como oficial.
- **Notice & Takedown:** cláusula explícita nos Termos de Uso com canal de contato para remoção; qualquer questão contestada por banca ou titular de direitos pode ser despublicada (`archived`) em até 24 horas pelo painel administrativo.

---

# 6. Gestão, vínculo, versionamento e qualidade das questões

## 6.1. Vínculo entre questões e cargos (Modelo em 2 camadas)

Para reaproveitar questões entre cargos e futuros concursos sem perder aderência ao edital:

1. **Camada 1 — Vínculo automático por taxonomia (`scope = general`):**
   - Questões de disciplinas gerais (Português, Matemática, Informática, Raciocínio Lógico, Conhecimentos Gerais) são cadastradas com `subject_id + topic_id + education_level`.
   - Cada cargo declara sua matriz do edital em `position_subjects` (disciplina, `exam_question_count` e `weight`) e, opcionalmente, `position_topics` (assuntos específicos do edital) + `education_level` do cargo.
   - O preparatório puxa automaticamente as questões publicadas daquela taxonomia cujo nível de escolaridade seja compatível com o cargo.
2. **Camada 2 — Vínculo explícito/exclusivo + exceções:**
   - **Escopo municipal (`scope = contest`, `contest_scope_id`):** questões de Lei Orgânica, Estatuto dos Servidores e História/Geografia de Itaberaí ficam disponíveis para todos os cargos daquele concurso que exigem essas disciplinas.
   - **Escopo exclusivo de cargo (`scope = position`, `position_scope_id`):** questões de Conhecimentos Específicos de um cargo específico (ex.: Técnico de Enfermagem, Professor).
   - **Ajuste fino (`position_question_overrides`):** permite incluir ou excluir pontualmente uma questão de um cargo específico sem alterar o restante do banco.

## 6.2. Versionamento de questões (3 níveis)

Para manter a integridade das estatísticas e do histórico dos candidatos quando uma questão já respondida precisa de ajuste:

| Nível | Tipo de alteração | Comportamento no sistema |
|---|---|---|
| **Nível 1 — Cosmética** | Ortografia, pontuação, clareza do texto ou melhoria na explicação (**sem mudar sentido nem gabarito**) | Edita in-place, incrementa `version` e salva snapshot JSON anterior em `question_revisions`. Histórico dos alunos não muda. |
| **Nível 2 — Correção de gabarito** | Alternativa correta estava marcada incorretamente | Salva snapshot em `question_revisions`, atualiza `is_correct` e **recalcula `user_answers.is_correct` e a nota das tentativas impactadas**, exibindo aviso *"Gabarito revisado"* no histórico afetado. |
| **Nível 3 — Mudança substancial ou Anulação** | Alteração que muda o sentido do enunciado/alternativas ou questão inválida/desatualizada por mudança de lei | **Nunca sobrescrever** se já houver respostas: (a) para alteração substancial, arquiva a versão antiga (`archived`) e cria nova questão vinculada via `parent_question_id` (`version + 1`); (b) para anulação, altera status para `annulled` (sai de novos estudos/simulados e recebe selo *"Anulada"* nas tentativas antigas). |

## 6.3. Critérios obrigatórios de revisão e aprovação para IA (Gate humano)

No MVP, a IA atua exclusivamente em **fluxo offline/CLI** para gerar rascunhos de questões autorais e explicações estruturadas em JSON (custo marginal R$ 0 por aluno). Toda questão entra obrigatoriamente com `status = draft` e só pode passar para `published` após revisão humana aprovar **todos os 6 critérios**:

1. **Aderência ao edital e escolaridade:** o assunto consta no conteúdo programático do cargo e a dificuldade condiz com o nível exigido.
2. **Fundamentação verificável (zero alucinação):** para legislação e normas, o texto legal citado foi conferido na fonte oficial vigente (artigo, inciso, parágrafo e redação atual), com referência citada na explicação.
3. **Unicidade do gabarito:** existe exatamente **1 alternativa inequivocamente correta** e os distratores são claramente falsos, sem dupla interpretação.
4. **Qualidade pedagógica da explicação:** explica de forma clara e direta por que a correta está certa e por que cada alternativa incorreta está errada.
5. **Conformidade autoral e de procedência:** marcada como `origin = ia_revisada` (nunca `oficial`) e livre de cópia indevida de textos protegidos.
6. **Auditoria editorial preenchida:** campos `reviewed_by`, `reviewed_at` e `source_reference` registrados antes da publicação.

---

# 7. Requisitos funcionais do MVP

## RF01 — Cadastro, autenticação e controle de sessões
- Cadastro e login por **e-mail e senha** (via Better Auth), logout, recuperação de senha via e-mail (Resend) e edição básica do perfil.
- Consulta ao histórico de pedidos e acessos ativos (com data de validade).
- Perfis (`role`): `student`, `reviewer`, `admin`.
- **Proteção contra compartilhamento:** limite de **1 sessão ativa simultânea** (configurável até 2); novo login encerra automaticamente a sessão anterior com aviso amigável.

## RF02 — Catálogo público, páginas de cargo e degustação sem login
- Páginas públicas indexáveis (SEO + Open Graph para WhatsApp/Instagram):
  - Catálogo de concursos (`/concursos/[slug-concurso]`).
  - Página do cargo (`/concursos/[slug-concurso]/[slug-cargo]`) exibindo requisitos do edital, disciplinas com nº de questões e pesos, **quantidade real de questões disponíveis na plataforma**, preço (R$ 19,90) e validade do acesso.
- **Degustação gratuita sem login:** botão *"Testar 5 questões grátis"* na página do cargo; visitante responde às 5 questões marcadas como `is_free_sample`, vê acertos/erros + explicação de amostra e CTA direto para desbloquear o preparatório completo.

## RF03 — Checkout Pix e liberação automática
- Fluxo enxuto: selecionar cargo → entrar ou criar conta → gerar Pix (Mercado Pago) → QR Code + Copia e Cola → polling de confirmação → liberação automática via webhook (conforme Seção 5).
- Bloqueio automático de compra duplicada para cargo já ativo na conta.

## RF04 — Banco de questões (MVP)
- Suporte a questões de **múltipla escolha (4 ou 5 alternativas)** em Markdown seguro, com suporte a **texto-base compartilhado opcional (`question_passages`)** e **imagem no enunciado** (armazenada no Cloudflare R2).
- Metadados completos: disciplina, assunto, banca, escolaridade, dificuldade, escopo (`general`, `contest`, `position`), origem (`autoral`, `ia_revisada`, `oficial`), referência legal/fonte, status (`draft`, `in_review`, `published`, `annulled`, `archived`), versão e `is_free_sample`.
- Explicação estruturada armazenada no banco (comentário geral + justificativa por alternativa).

## RF05 — Modo Estudo (Feedback imediato + Filtro de Erros)
- Permite responder questões do cargo adquirido com filtros por: **disciplina**, **assunto** e **status** (*todas*, *não respondidas*, *somente que errei*).
- Ao responder, o servidor valida a alternativa e retorna imediatamente acerto/erro, gabarito e explicação completa de todas as alternativas.
- Opção visual de riscar/eliminar alternativas durante a leitura e botão **"Reportar erro"**.

## RF06 — Modo Simulado (2 formatos no MVP)
- **Simulado Oficial do Cargo:** monta ou carrega a prova seguindo a distribuição de questões por disciplina, **pesos** e tempo previstos no edital.
- **Simulado Rápido por Disciplina:** escolha de 1 disciplina e quantidade de questões (ex.: 10, 20 ou 30) com cronômetro.
- **Execução segura e persistente:**
  - Tentativa salva no servidor com `status` (`in_progress | completed | abandoned`), `started_at` e `expires_at`; respostas salvas incrementalmente para o aluno poder fechar o celular e retomar.
  - Navegação entre questões e marcação para revisão.
  - **Sigilo do gabarito:** durante o simulado, a API **nunca envia** `is_correct` nem explicações.
  - Ao finalizar ou expirar o tempo, o servidor calcula pontuação simples e ponderada pelos pesos, conclui a tentativa e libera gabarito comentado completo.

## RF07 — Painel de desempenho e reporte de erros
- Indicadores por cargo: total de questões respondidas, acertos, erros, aproveitamento geral, desempenho por disciplina e por assunto (destacando os **3 assuntos com menor aproveitamento** com botão direto para treinar) e histórico de simulados com revisão do gabarito.
- **Reportar erro (`question_reports`):** categoria (`gabarito_errado`, `erro_digitacao`, `desatualizada_anulada`, `imagem_quebrada`, `explicacao_confusa`) + comentário opcional.

## RF08 — Painel administrativo enxuto (Backoffice)
Acesso restrito a `admin` / `reviewer`, com registro de ações críticas em `audit_logs`:
- **Concursos, Bancas e Cargos:** CRUD completo, status do concurso, data da prova (com **prorrogação em lote de acessos**), matriz de disciplinas/assuntos/pesos por cargo.
- **Gestão e Importação de Questões:**
  - **Importador em lote JSON** validado por Zod (alimentado pelo script CLI local de curadoria/IA), com pré-visualização de erros antes de gravar como `draft`.
  - Edição manual com upload de imagem (R2), texto-base compartilhado, **fila de aprovação editorial** (checklist dos 6 critérios) e controles de **versionamento (Níveis 1, 2 e 3)** e anulação.
  - **Fila de Reportes de Erro:** visualizar alertas dos alunos, corrigir/anular questão e marcar como resolvido.
- **Simulados Oficiais:** montar e publicar simulados curados por cargo.
- **Pedidos e Acessos:** consultar pedidos, pagamentos Pix, UTMs, acessos ativos/expirados/revogados; **reconsultar pagamento no Mercado Pago**; conceder acesso cortesia; revogar acesso / registrar reembolso.

---

# 8. Requisitos não funcionais (Mensuráveis)

- **RNF01 — Responsividade e Web App Instalável:** usabilidade plena em Android/iOS (a partir de 360px), com `manifest.json` e ícones para adicionar à tela inicial; **sem Service Worker / modo offline no MVP**.
- **RNF02 — Desempenho:** LCP < 2,5s e INP < 200ms em 4G mobile; imagens otimizadas via Cloudflare CDN + `next/image`; paginação em listas e índices SQL nas consultas críticas.
- **RNF03 — Segurança:**
  - Senhas com hash seguro (Better Auth) e controle de sessões simultâneas.
  - **Gabarito blindado:** `is_correct` e explicações nunca trafegam ao cliente antes da resposta (Modo Estudo) ou finalização (Modo Simulado).
  - Validação server-side de `access_grant` ativo em toda rota/action protegida; rate limiting em login, checkout e API de questões; sanitização de Markdown contra XSS.
  - Validação HMAC + idempotência + confirmação na API do Mercado Pago em webhooks.
  - Hardening mínimo da VPS: HTTPS obrigatório (Caddy/Cloudflare), firewall expondo apenas 80/443, SSH somente por chave, conexão ao Neon via TLS (`sslmode=require`) e segredos apenas em variáveis de ambiente.
- **RNF04 — Confiabilidade e Backup:** container Docker na VPS com `restart: unless-stopped` e `/api/health`; **backups automáticos e point-in-time recovery gerenciados pelo Neon Postgres**; alerta externo de queda (UptimeRobot free tier) e logs estruturados de erros críticos (checkout/webhook).
- **RNF05 — SEO e Compartilhamento:** páginas públicas SSR/ISR com URLs amigáveis, `sitemap.xml`, `robots.txt` e metadados Open Graph.
- **RNF06 — LGPD e CDC:** Política de Privacidade, Termos de Uso, Política de Reembolso (7 dias) e canal de Notice & Takedown visíveis; coleta mínima de dados; fluxo para solicitação de exclusão/anonimização de conta preservando apenas registros fiscais obrigatórios.

---

# 9. Arquitetura tecnológica definida (Híbrida e Enxuta)

A arquitetura prioriza **1 único repositório, 1 único deploy, custo fixo adicional próximo de R$ 0 e zero operação manual de banco de dados**:

| Camada | Tecnologia | Papel e justificativa |
|---|---|---|
| **App Full-Stack** | **Next.js (App Router, `output: "standalone"`) + TypeScript** | Frontend + Backend em um único projeto modular (Server Components, Server Actions, Route Handlers), excelente SEO e sem timeout serverless. |
| **Interface (UI)** | **Tailwind CSS + shadcn/ui** | Mobile-first, componentes acessíveis sob controle do código e alta velocidade no desenvolvimento assistido por IA. |
| **Hospedagem do App** | **VPS existente + Docker (Coolify ou Docker Compose + Caddy)** | Aproveita infraestrutura já disponível com HTTPS automático e custo adicional R$ 0. |
| **Banco de Dados** | **PostgreSQL gerenciado — Neon (região São Paulo `sa-east-1`)** | Plano gratuito inicial com backups automáticos, PITR e sem pausa por inatividade; elimina o risco operacional de gerenciar Postgres na VPS (e continua 100% portável). |
| **ORM e Validação** | **Drizzle ORM + Zod** | Tipagem ponta a ponta, migrations versionadas em Git e validação estrita de formulários, JSON de importação e webhooks. |
| **Autenticação** | **Better Auth** | Integrado ao Next.js + Drizzle/Postgres, sem custo por MAU, suporta e-mail/senha, roles e limite de sessões simultâneas. |
| **DNS, CDN e Mídia** | **Cloudflare (DNS/CDN) + Cloudflare R2** | Proteção DDoS/SSL na frente da VPS + R2 (10 GB grátis, zero egress) para imagens de enunciados e capas. |
| **Pagamentos** | **Mercado Pago (Pix)** atrás de `PaymentProvider` | Taxa percentual baixa (~0,99%, ~R$ 0,20 em R$ 19,90) e alta confiança do público brasileiro. |
| **E-mail Transacional** | **Resend** (free tier até 3.000/mês) | Recuperação de senha e confirmação de compra/acesso. |
| **IA (Offline / CLI)** | **Vercel AI SDK (`ai`) + script CLI local** | Roda localmente na curadoria para pré-gerar explicações e rascunhos de questões ancorados em leis oficiais (gera JSON para revisão e importação no Admin). |
| **Monitoramento e Testes** | **UptimeRobot (free) + Logs estruturados + Vitest + Playwright** | Monitoramento simples de disponibilidade + testes automatizados nas regras críticas. *(GA4/Meta Pixel adicionados ao iniciar campanhas; Sentry e PostHog opcionais na v1.1).* |
| **Versionamento** | **Git + GitHub** | Código, migrations e CI básico (lint, typecheck e testes). |

---

# 10. Modelo de dados do MVP (Enxuto e normalizado)

Sem tabelas ociosas — cada entidade atende diretamente a um requisito do MVP (compatível com Drizzle ORM + Better Auth):

### Autenticação
- `users`: dados cadastrais, `role` (`student | reviewer | admin`), `status` (`active | suspended`).
- `sessions`: sessões ativas (Better Auth) e controle de sessões simultâneas.
- `accounts` / `verifications`: credenciais e tokens de recuperação de senha.

### Catálogo e Matriz do Edital
- `exam_boards`: bancas organizadoras (`name`, `slug`).
- `contests`: concursos (`organ_name`, `slug`, `city`, `state`, `board_id`, `status`, `edital_date`, `exam_date`, `access_grace_days`, `cover_url`).
- `positions`: cargos (`contest_id`, `name`, `slug`, `education_level`, `salary_cents`, `workload`, `exam_duration_minutes`, `price_cents`, `active`).
- `subjects`: disciplinas (`name`, `slug`).
- `topics`: assuntos vinculados a `subjects` (`subject_id`, `name`, `slug`).
- `position_subjects`: matriz de disciplinas do cargo (`position_id`, `subject_id`, `exam_question_count`, `weight`).
- `position_topics`: recorte de assuntos do edital por cargo (`position_id`, `topic_id`).
- `position_question_overrides`: inclusão/exclusão pontual de questões em um cargo (`position_id`, `question_id`, `action`: `include | exclude`).

### Acervo de Questões, Versionamento e Qualidade
- `question_passages`: textos-base e imagens compartilhadas por blocos de questões (`title`, `content_md`, `image_url`, `source_reference`).
- `questions`: questões (`subject_id`, `topic_id`, `board_id`, `passage_id`, `scope`: `general | contest | position`, `contest_scope_id`, `position_scope_id`, `education_level`, `difficulty`, `statement_md`, `image_url`, `general_explanation_md`, `origin`: `autoral | ia_revisada | oficial`, `source_reference`, `status`: `draft | in_review | published | annulled | archived`, `version`, `parent_question_id`, `is_free_sample`, `reviewed_by`, `reviewed_at`).
- `alternatives`: alternativas (`question_id`, `label`, `content_md`, `is_correct`, `explanation_md`, `sort_order`).
- `question_revisions`: histórico imutável de versões (`question_id`, `version`, `change_type`: `cosmetic | answer_key_fix | substantial | annulment`, `snapshot_json`, `reason`, `changed_by`, `created_at`).
- `question_reports`: alertas enviados por alunos (`question_id`, `user_id`, `category`, `description`, `status`: `open | resolved | dismissed`, `resolved_by`, `resolved_at`).

### Estudo e Simulados
- `mock_exams`: simulados oficiais curados por cargo (`position_id`, `title`, `duration_minutes`, `published`).
- `mock_exam_questions`: questões ordenadas de um simulado curado (`mock_exam_id`, `question_id`, `sort_order`, `weight`).
- `attempts`: tentativas (`user_id`, `position_id`, `mock_exam_id`, `mode`: `study | mock_exam`, `status`: `in_progress | completed | abandoned`, `started_at`, `expires_at`, `finished_at`, `raw_score`, `weighted_score`, `recalculated_at`).
- `user_answers`: histórico imutável de respostas (`user_id`, `attempt_id`, `question_id`, `selected_alternative_id`, `is_correct`, `marked_for_review`, `answered_at`).

### Vendas, Pagamentos, Acessos e Auditoria
- `orders`: pedidos (`user_id`, `position_id`, `amount_cents`, `status`, `utm_source`, `utm_medium`, `utm_campaign`, `created_at`).
- `payments`: transações Pix (`order_id`, `provider`, `provider_payment_id`, `status`, `pix_qr_code`, `pix_copy_paste`, `pix_expires_at`, `paid_at`, `refunded_at`).
- `webhook_events`: log idempotente de webhooks (`provider`, `external_event_id` UNIQUE, `event_type`, `payload_json`, `processed_at`).
- `access_grants`: direitos de acesso por cargo (`user_id`, `position_id`, `order_id`, `status`: `active | expired | revoked`, `granted_at`, `expires_at`, `sync_with_contest_exam_date`, `revoked_at`, `revoked_reason`).
- `audit_logs`: trilha de ações administrativas sensíveis (`actor_id`, `action`, `entity_type`, `entity_id`, `diff_json`, `created_at`).

> **Evolução sem retrabalho na v1.1:** ao adicionar combos e cupons após a validação, basta introduzir `products`, `product_positions` e `coupons`, mantendo `orders` e `access_grants` (que já concedem acesso por `position_id`) 100% compatíveis.

---

# 11. Fluxo principal do usuário (MVP)

1. Candidato chega à página do concurso ou cargo de Itaberaí – GO (WhatsApp, Instagram ou Google).
2. Confere disciplinas do edital, contagem real de questões disponíveis e clica em **"Testar 5 questões grátis"** (sem cadastro).
3. Responde às 5 questões demonstrativas, recebe a nota e explicações comentadas.
4. Clica em **"Desbloquear preparatório completo por R$ 19,90"**.
5. Cria conta rápida (nome, e-mail e senha) ou faz login.
6. Gera o **Pix** (QR Code + botão Copia e Cola).
7. Paga no banco; webhook validado + confirmação na API do Mercado Pago libera o `access_grant` em segundos, dispara o e-mail de confirmação e redireciona automaticamente para o ambiente do cargo.
8. Estuda no **Modo Estudo** (filtrando por disciplina, assunto ou *"Somente que errei"*) ou realiza um **Simulado Cronometrado**, acompanhando sua evolução no painel de desempenho.

---

# 12. Roadmap de escopo — O que entra agora vs. depois

## MVP — Lançamento e Validação (Itaberaí – GO)
- [ ] Páginas públicas de Concursos e Cargos com SEO e Open Graph.
- [ ] Degustação gratuita de **5 questões por cargo sem login**.
- [ ] Auth com e-mail/senha, recuperação de senha (Resend) e limite de sessões simultâneas (Better Auth).
- [ ] Venda exclusiva de **cargo individual a R$ 19,90 via Pix (Mercado Pago)** + captura passiva de UTMs.
- [ ] Webhook com validação HMAC + idempotência + confirmação na API + polling na tela + revogação automática em reembolso/chargeback + botão de reconciliação no Admin.
- [ ] Regra de validade: 30 dias após a prova (mínimo de 180 dias) com prorrogação em lote se adiar.
- [ ] Banco de questões com vínculo em 2 camadas, múltipla escolha (4 ou 5 alternativas), texto-base compartilhado e imagem no enunciado (R2).
- [ ] Versionamento em 3 níveis (`question_revisions`, recálculo de gabarito, arquivamento/anulação) e gate humano de 6 critérios para questões assistidas por IA.
- [ ] **Modo Estudo** (filtros por disciplina, assunto e *"Somente que errei"* + feedback imediato).
- [ ] **Modo Simulado** (Simulado Oficial com pesos + Simulado Rápido por Disciplina, cronômetro no servidor e gabarito blindado).
- [ ] Painel de desempenho individual + histórico de simulados + botão **"Reportar erro"**.
- [ ] Backoffice enxuto: concursos, cargos/matriz, importador JSON validado, fila editorial/reportes, simulados oficiais, pedidos e acessos.
- [ ] Script CLI local de apoio com IA (grounding em legislação oficial + saída estruturada JSON para revisão humana).
- [ ] Deploy em Docker na VPS conectada ao Neon Postgres (São Paulo) + Cloudflare DNS/R2 + UptimeRobot.

## v1.1 — Pós-validação (após 30–50 vendas confirmadas)
- [ ] **Combos / Passe do Concurso** e **Cupons de desconto** para parceiros locais.
- [ ] **Cartão de crédito** no checkout.
- [ ] **Login com Google (OAuth)**.
- [ ] Questões favoritas, listas personalizadas e Caderno de Erros com status "dominada".
- [ ] Filtro dedicado por Prova Anterior (`past_exams`), questões Certo/Errado e imagens dentro das alternativas.
- [ ] Avaliações (estrelas/comentários) dos compradores na plataforma.
- [ ] Observabilidade avançada (Sentry e PostHog).

## v2.0 — Escala Regional e Recursos Avançados
- [ ] Expansão para demais municípios de Goiás (reaproveitando 70%–80% do acervo geral).
- [ ] Tutor/Professor com IA sob demanda (com controle de cota ou add-on).
- [ ] Plano de estudos adaptativo, revisão espaçada, ranking e gamificação leve.
- [ ] Modo offline real via Service Worker (se os dados de uso justificarem).
- [ ] Interface de curadoria assistida por IA integrada ao painel admin.

---

# 13. Plano de lançamento: Itaberaí – GO

1. Obter o edital oficial (e retificações) e confirmar banca, cargos prioritários, disciplinas, nº de questões e pesos.
2. Reunir a legislação municipal oficial vigente (Lei Orgânica, Estatuto dos Servidores e leis do edital) e fontes oficiais de História/Geografia local.
3. Produzir o acervo inicial via script CLI local + revisão humana nos 6 critérios:
   - Questões gerais (Português, Matemática, Informática) compatíveis com a banca e escolaridade.
   - Módulo diferencial de Legislação Municipal e Conhecimentos Locais (100% ancorado no texto vigente da lei).
   - Verificação rigorosa de procedência (zero cópia de textos/charges protegidos de terceiros).
4. Importar os lotes JSON no Admin, aprovar as questões e marcar as 5 melhores de cada cargo como `is_free_sample`.
5. Publicar na VPS + Neon + Cloudflare R2 e testar ponta a ponta com Pix real (pagamento, webhook, liberação, bloqueio de acesso não pago, recálculo de gabarito, reembolso/revogação e recuperação de senha).
6. Iniciar divulgação regional (grupos de WhatsApp, Instagram local e Google com parâmetros UTM).

---

# 14. Matriz de riscos e mitigações

| Risco | Impacto | Mitigação |
|---|---|---|
| Excesso de escopo atrasar lançamento antes da prova | Alto | MVP travado em cargo individual (R$ 19,90), Pix único, 2 modos de simulado e IA via CLI local |
| Adiamento da prova de Itaberaí | Médio/Alto | Validade = 30 dias pós-prova (mín. 180 dias) com prorrogação em lote no Admin |
| Alucinação de IA em legislação municipal | Alto | Grounding no texto oficial vigente + gate humano obrigatório de 6 critérios + botão "Reportar erro" |
| Gabarito corrigido distorcer estatísticas | Médio | Versionamento em 3 níveis com recálculo de `user_answers`/tentativas e snapshot em `question_revisions` |
| Passivo de direitos autorais em provas/textos | Alto | Base prioritariamente autoral/`ia_revisada`, proibição de textos/charges protegidos de terceiros e canal Takedown em 24h |
| Fraude, duplicidade ou perda de webhook Pix | Alto | Assinatura HMAC + `webhook_events` idempotente + consulta à API do Mercado Pago + botão de reconciliação no Admin |
| Perda de dados ou manutenção pesada de banco na VPS | Alto | PostgreSQL gerenciado no Neon (São Paulo) com backups automáticos e PITR |
| Compartilhamento de conta em grupos locais | Médio/Alto | Limite de sessões simultâneas (Better Auth) + rate limiting anti-scraping |
| Vazamento de gabarito no navegador | Médio | Correção 100% server-side; `is_correct` nunca enviado antes da resposta/finalização |

---

# 15. Critérios de aceite do MVP

O MVP está pronto para vendas quando:

1. Visitante acessa páginas públicas de concurso/cargo (com SEO e preview Open Graph) e conclui **5 questões grátis sem login**.
2. Usuário cria conta (e-mail/senha), recupera senha via Resend e, ao logar em outro dispositivo, a sessão excedente é encerrada automaticamente.
3. Usuário gera Pix de R$ 19,90 no Mercado Pago (reaproveitando cobrança pendente válida sem duplicar) e o webhook autenticado + confirmação na API libera o acesso em segundos com envio de e-mail.
4. Botão de reconciliação no Admin consegue confirmar um pedido pendente caso o webhook falhe, e webhook de reembolso/chargeback revoga o `access_grant` imediatamente com registro em `audit_logs`.
5. Usuário sem acesso ativo é bloqueado tanto na interface quanto em chamadas diretas à API, e `is_correct`/explicações nunca trafegam ao frontend antes da resposta (Modo Estudo) ou finalização (Modo Simulado).
6. Aluno consegue estudar no **Modo Estudo** (com filtros por disciplina, assunto e *"Somente que errei"*), concluir **Simulado Oficial (com pesos)** e **Simulado Rápido por Disciplina** (retomando após fechar o celular) e ver seus 3 assuntos mais fracos no painel.
7. Enunciados com Markdown, texto-base compartilhado e imagens (R2) renderizam corretamente a partir de 360px.
8. Aluno reporta erro em uma questão; Admin recebe na fila, corrige gabarito ou anula a questão seguindo o versionamento em 3 níveis e o histórico/nota afetado é atualizado corretamente.
9. Admin importa lote JSON validado por Zod como `draft`, aprova questões mediante preenchimento da revisão editorial e consegue prorrogar acessos em lote ao alterar a data da prova.
10. Operações críticas têm cobertura de testes automatizados (Vitest/Playwright): cálculo de nota/pesos, proteção de acesso, sigilo de gabarito, recálculo de revisão, idempotência de webhook e revogação por reembolso.
11. Deploy ativo em HTTPS na VPS conectada ao Neon Postgres (São Paulo) + Cloudflare R2, com `/api/health` monitorado pelo UptimeRobot.

---

# 16. Diretrizes de desenvolvimento assistido por IA

- Entregar em fatias verticais pequenas e testáveis:
  1. Setup base (Next.js + Drizzle/Neon + Better Auth + Docker/VPS).
  2. Catálogo público + páginas SEO + degustação de 5 questões sem login.
  3. Checkout Pix (Mercado Pago) + webhook dupla verificação + reconciliação + revogação.
  4. Modo Estudo + Modo Simulado (2 formatos) + Painel de desempenho + Reporte de erro.
  5. Backoffice enxuto + importador JSON + versionamento/curadoria editorial.
  6. Script CLI local de apoio com IA (geração/explicação estruturada com grounding).
- Manter organização modular (`src/modules/{auth,catalog,study,billing,admin}`) e validar todas as regras de negócio no servidor com Zod.
- Versionar toda evolução de banco via migrations do Drizzle.
- Revisar todo código e toda questão assistida por IA antes de publicar em produção.

**Fim do PRD — Versão 3.0**
