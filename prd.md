# PRD — Aprova Concursos
## Plataforma inteligente de preparação para concursos públicos

**Versão:** 2.0  
**Status:** Especificação revisada para início de arquitetura e desenvolvimento  
**Produto:** Web App Mobile-First instalável (sem modo offline no MVP)  
**Mercado inicial:** Concursos municipais de Goiás  
**Primeiro preparatório:** Concurso da Prefeitura de Itaberaí – GO  
**Modelo comercial:** Pagamento único (sem mensalidade) — Cargo individual a partir de R$ 19,90 e Combo/Passe do Concurso (ex.: R$ 29,90) + cupons de desconto.

---

# 1. Visão geral do produto

## 1.1. Descrição

O **Aprova Concursos** é uma plataforma digital de preparação para concursos públicos focada em **concursos municipais**, oferecendo banco de questões comentadas, modo estudo com feedback imediato, simulados cronometrados fiéis ao edital, caderno de erros, acompanhamento de desempenho e recursos de inteligência artificial aplicados à produção e explicação didática de questões.

O primeiro lançamento será direcionado ao concurso da **Prefeitura de Itaberaí – GO**, com arquitetura reutilizável para expansão rápida para outros municípios de Goiás, órgãos estaduais e diferentes bancas organizadoras.

A plataforma permite que o candidato explore o concurso, **teste gratuitamente 5 questões reais do cargo sem precisar criar conta**, e então adquira acesso individual ao cargo desejado ou ao Combo/Passe do Concurso via Pix ou cartão.

## 1.2. Problema que o produto resolve

Candidatos de concursos municipais enfrentam dores mal atendidas pelas grandes plataformas nacionais:

- Falta de materiais focados no cargo específico e no edital da prefeitura.
- **Ausência quase total de questões sobre Legislação Municipal** (Lei Orgânica, Estatuto dos Servidores) e **Conhecimentos Locais** (História e Geografia do município), ignorados por grandes cursinhos.
- Dificuldade em praticar questões no estilo da banca organizadora local.
- Alto custo e assinatura recorrente de cursos preparatórios tradicionais.
- Experiência ruim no celular (PDFs pesados, sites confusos, excesso de etapas).
- Falta de clareza sobre em quais disciplinas e assuntos o candidato mais erra.

## 1.3. Proposta de valor e diferencial competitivo

**Preparação direta ao ponto para o seu concurso municipal, seu cargo e sua banca — incluindo legislação e conhecimentos locais — por pagamento único acessível.**

Os diferenciais centrais combinam:

1. **Hiperfoco local:** questões inéditas e comentadas de Lei Orgânica, legislação municipal e conhecimentos locais (onde os grandes players não competem).
2. **Degustação sem atrito:** 5 questões grátis do cargo antes mesmo de cadastrar ou pagar.
3. **Dois modos complementares de estudo:** Modo Estudo (feedback e comentário na hora, ideal para celular) e Modo Simulado (prova cronometrada com distribuição e pesos do edital).
4. **Caderno de Erros automático:** revisão direcionada das questões erradas.
5. **Explicações didáticas completas:** comentário da alternativa correta e justificativa de cada alternativa incorreta, pré-geradas com apoio de IA e validadas antes da publicação.

---

# 2. Objetivos do produto

## 2.1. Objetivos principais

- Lançar rapidamente um MVP comercializável e confiável para o concurso de Itaberaí – GO.
- Validar a demanda e a conversão de preparatórios municipais com pagamento único e baixo atrito no Pix.
- Construir uma base de questões desacoplada por disciplina, assunto e banca, permitindo reutilizar conteúdo entre cargos e novos municípios.
- Garantir custo operacional mínimo (infraestrutura na VPS existente + Cloudflare R2 + explicações de IA pré-geradas em banco).
- Automatizar a importação em lote e a curadoria editorial para publicar novos concursos em dias, não semanas.

## 2.2. Objetivos comerciais

- Comercializar preparatórios individuais por cargo a partir de **R$ 19,90** (pagamento único).
- Elevar o ticket médio oferecendo **Combo / Passe do Concurso** (ex.: acesso a múltiplos cargos ou todos os cargos do concurso por R$ 29,90 – R$ 34,90).
- Habilitar **cupons de desconto e rastreamento por UTM/parceiro** para ações com páginas locais, grupos de WhatsApp, professores e anúncios regionais.
- Permitir que o mesmo usuário compre preparatórios de outros concursos na mesma conta.

## 2.3. Indicadores de sucesso (KPIs da Fase 1 — Itaberaí)

| Indicador | Definição | Meta inicial (90 dias) |
|---|---|---|
| Primeiras vendas | Total de pedidos pagos confirmados | 50 vendas |
| Validação comercial | Compradores únicos | 100 compradores |
| Taxa de degustação | Visitantes da página do cargo que iniciam o teste grátis | ≥ 25% |
| Conversão geral | Visitantes únicos da página do cargo → compra paga | ≥ 2,5% |
| Conversão pós-degustação | Usuários que concluem as 5 questões grátis → compra paga | ≥ 8% |
| Ticket médio | Receita bruta / número de pedidos pagos | ≥ R$ 22,00 (efeito Combo) |
| Engajamento | Média de questões respondidas por comprador nos primeiros 7 dias | ≥ 40 questões |
| Retenção D7 | Compradores que retornam para estudar em até 7 dias após a compra | ≥ 30% |
| Qualidade do banco | Taxa de questões sinalizadas com erro confirmado | < 2% do banco |
| Satisfação | Avaliação média dos compradores na plataforma | ≥ 4,3 / 5,0 |

---

# 3. Público-alvo e experiência

## 3.1. Público principal

Candidatos de concursos públicos municipais (nível fundamental, médio, técnico e superior), especialmente pessoas que:

- Estudam majoritariamente pelo **smartphone** (muitas vezes em 4G/conexão instável, em intervalos de trabalho ou transporte).
- Buscam praticar questões objetivas sem pagar mensalidades caras.
- Possuem familiaridade variada com tecnologia e preferem pagamento simples via **Pix Copia e Cola**.
- Frequentemente prestam para **mais de um cargo** no mesmo concurso (turnos diferentes).

## 3.2. Diretrizes de UX (Mobile-First)

- **Zero fricção inicial:** testar 5 questões reais do cargo antes de exigir cadastro.
- **Interface limpa e legível:** fontes confortáveis para leitura de enunciados longos no celular, bom contraste e área de toque generosa nas alternativas.
- **Transparência antes da compra:** exibir claramente na página do cargo a quantidade real de questões cadastradas por disciplina, a banca, a data prevista da prova e a regra de validade do acesso.
- **Checkout em poucos toques:** criação de conta rápida (e-mail/senha ou Google), QR Code + botão "Copiar código Pix" com detecção automática de pagamento em segundos na própria tela.
- **Botão "Reportar erro" visível em toda questão**, transmitindo seriedade e manutenção ativa do material.

---

# 4. Modelo de negócio e regras comerciais

## 4.1. Oferta e precificação

O sistema comercializará **Produtos (`products`)** flexíveis, podendo liberar 1 cargo ou um conjunto de cargos do mesmo concurso:

| Tipo de produto | Exemplo | Preço sugerido |
|---|---|---:|
| Cargo individual | Itaberaí — Assistente Administrativo | R$ 19,90 |
| Cargo individual | Itaberaí — Professor | R$ 19,90 |
| Cargo individual | Itaberaí — Agente de Saúde | R$ 19,90 |
| Combo / Passe do Concurso | Itaberaí — Todos os Cargos (ou 2 Cargos) | R$ 29,90 – R$ 34,90 |

Os preços, combos e cargos são 100% configuráveis no painel administrativo conforme o edital oficial.

## 4.2. Regras comerciais

- **Degustação gratuita sem login:** qualquer visitante pode responder até **5 questões demonstrativas** (`is_free_sample`) por cargo diretamente na página do preparatório, ver sua pontuação e um diagnóstico resumido.
- **Conta gratuita:** permite visualizar concursos, cargos, conteúdos programáticos, histórico de compras e acessar degustações.
- **Compra e liberação:**
  - Cada produto libera o conjunto de cargos vinculado a ele (`product_positions`).
  - Um usuário pode comprar múltiplos produtos na mesma conta; acessos são acumulativos.
  - O sistema deve impedir que o usuário compre novamente um cargo ao qual já possui acesso ativo (ou oferecer upgrade para o Combo pagando a diferença/valor promocional, caso configurado na Fase 2).
- **Cupons e atribuição de origem:**
  - Cupons configuráveis com desconto percentual ou valor fixo, validade, limite de usos totais e vínculo opcional a um concurso/produto.
  - Captura automática de parâmetros `utm_source`, `utm_medium`, `utm_campaign` e `ref` (código de parceiro/divulgador local) salvos no pedido.
- **Direito de arrependimento (CDC Art. 49) e estornos:**
  - Reembolsos dentro de 7 dias ou chargebacks confirmados pelo gateway devem **revogar automaticamente** o `access_grant` correspondente via webhook e registrar o motivo na auditoria.

## 4.3. Validade do acesso e prorrogação automática

- Por padrão, a validade do acesso é **vinculada à data da prova do concurso + período de carência configurável** (ex.: `exam_date + 30 dias`), com opção de validade fixa por produto caso a data da prova ainda não esteja publicada (ex.: 180 dias mínimos).
- **Regra de adiamento/suspensão:** caso o concurso seja adiado, ao atualizar `exam_date` no cadastro do concurso, o sistema **prorroga automaticamente** (ou via ação em lote no admin) o acesso de todos os compradores ativos daquele concurso cujo acesso é vinculado ao calendário da prova.
- Essa regra protege a reputação da marca em municípios onde adiamentos de edital são comuns.

## 4.4. Acesso gratuito vs. acesso pago

**Acesso gratuito (sem login para degustação; com login para navegação da conta):**
- Catálogo de concursos e cargos.
- Informações do edital (escolaridade, remuneração, banca, disciplinas, distribuição de questões e quantidade de questões disponíveis na plataforma).
- Mini-simulado/degustação de **5 questões grátis por cargo** com gabarito e explicação de amostra.

**Acesso pago (por cargo/combo adquirido):**
- Banco completo de questões daquele(s) cargo(s).
- **Modo Estudo** (questões avulsas com filtros + correção e comentário imediatos).
- **Modo Simulado** (simulado completo fiel ao edital com pesos e cronômetro, além de simulados personalizados).
- **Caderno de Erros** (refazer questões respondidas incorretamente) e **Favoritas**.
- Gabarito comentado completo (justificativa da correta e das incorretas).
- Histórico completo de tentativas e painel de desempenho por disciplina e assunto.

---

# 5. Estrutura funcional e arquitetura de conteúdo

A plataforma separa **Catálogo Comercial** de **Acervo de Questões**, evitando duplicação de conteúdo entre cargos e municípios:

### Nível 1 — Bancas (`exam_boards`) e Concursos (`contests`)
- Cada concurso pertence a um órgão/município, possui uma banca organizadora (alterável caso haja mudança) e datas-chave do calendário.

### Nível 2 — Cargos (`positions`) e Produtos (`products`)
- Cada concurso possui diversos cargos, cada um com sua **matriz programática** (`position_subjects` com quantidade de questões e peso na prova + `position_topics`).
- Um produto comercializável aponta para 1 cargo (individual) ou N cargos (Combo/Passe).

### Nível 3 — Acervo Compartilhado de Questões (`subjects` → `topics` → `questions`)
- Uma questão pertence a uma **Disciplina + Assunto + Banca + Escolaridade + Origem**, e opcionalmente a uma **Prova Anterior (`past_exams`)** ou a um **escopo municipal/específico** (ex.: Lei Orgânica de Itaberaí).
- Ao abrir o preparatório de um cargo, o sistema seleciona automaticamente as questões publicadas que atendem à matriz de disciplinas/assuntos/escolaridade daquele cargo (mais eventuais questões específicas do município/cargo).
- **Benefício:** ao lançar um segundo município de Goiás, 70%–80% do banco de Português, Matemática, Informática e Atualidades já está pronto e reutilizável, restando produzir apenas legislação local e especificidades da banca.

---

# 6. Requisitos funcionais

## RF01 — Cadastro, autenticação e controle de sessões

- Cadastro e login por **e-mail e senha** (e suporte opcional a **Login com Google**).
- Recuperação de senha via e-mail transacional.
- Edição de dados básicos (nome, e-mail, senha) e consulta ao histórico de pedidos e acessos ativos.
- **Perfis de acesso (`role`):** `student` (candidato), `reviewer` (revisor de conteúdo), `admin` (administrador).
- **Proteção contra compartilhamento de conta:** limite de **1 sessão ativa simultânea** (configurável até 2); ao fazer login em novo dispositivo, a sessão mais antiga é encerrada automaticamente com aviso amigável.

## RF02 — Catálogo de concursos e páginas públicas (SEO)

- Exibir concursos cadastrados em URLs semânticas indexáveis (ex.: `/concursos/prefeitura-de-itaberai-go`).
- Campos do concurso: nome do órgão, slug, município, estado, situação (`em_preparacao`, `inscricoes_abertas`, `inscricoes_encerradas`, `adiado`, `prova_realizada`, `resultado_publicado`), banca organizadora, data do edital, data prevista da prova, dias de carência pós-prova, descrição, imagem de capa e meta tags Open Graph.

## RF03 — Seleção de cargos e degustação gratuita

- Cada cargo possui URL própria (ex.: `/concursos/prefeitura-de-itaberai-go/assistente-administrativo`).
- Exibir: nome do cargo, escolaridade, remuneração, carga horária, disciplinas exigidas (com nº de questões e peso na prova oficial), **quantidade real de questões disponíveis na plataforma por disciplina**, preço individual e opção de Combo (se existir).
- **Degustação sem login:** botão destacado *"Testar 5 questões grátis agora"*. O visitante responde 5 questões marcadas como `is_free_sample`, recebe pontuação imediata, gabarito comentado de amostra e CTA direto para desbloquear o preparatório completo.

## RF04 — Pagamento, cupons e controle de acesso (Mercado Pago)

- Integração inicial com **Mercado Pago** encapsulada atrás de uma interface `PaymentProvider` (facilitando adicionar outros provedores no futuro).
- Formas de pagamento: **Pix (prioritário — QR Code + Copia e Cola)** e **Cartão de crédito**.
- Aplicação e validação de **cupom de desconto** antes de gerar a cobrança.
- Captura de UTMs e código de referência no pedido.
- **Prevenção de cobranças duplicadas:** se o usuário já possui um Pix pendente ainda válido para o mesmo produto/valor, reapresentar a cobrança existente em vez de criar múltiplas transações.
- **Confirmação confiável:** liberação automática **exclusivamente via webhook validado** (verificação de assinatura HMAC `x-signature` + consulta ao status na API do Mercado Pago + tabela `webhook_events` para idempotência).
- **Experiência pós-Pix:** tela de pagamento realiza verificação periódica (polling leve) para redirecionar automaticamente o aluno ao preparatório segundos após o pagamento ser confirmado.
- **Reembolso/Chargeback:** webhooks de estorno/reembolso/chargeback revogam automaticamente o `access_grant` e atualizam o status do pedido.
- Envio de e-mail transacional confirmando compra e link direto de acesso.

## RF05 — Banco de questões (Acervo rico e transparente)

Cada questão deve suportar:
- **Enunciado com formatação rica** (negrito, itálico, sublinhado, listas, tabelas e expressões matemáticas).
- **Texto-base compartilhado opcional** (`question_passages`) para blocos de questões (ex.: interpretação de texto ou tirinha usada nas questões 1 a 5).
- **Imagens no enunciado e/ou nas alternativas** (armazenadas no Cloudflare R2, otimizadas para 4G).
- **Tipos de questão:** múltipla escolha com 4 alternativas (A–D), 5 alternativas (A–E) ou Certo/Errado.
- **Metadados:** disciplina, assunto, banca, ano, escolaridade, nível de dificuldade (`facil`, `medio`, `dificil`), prova anterior (`past_exam_id`, opcional), escopo (`geral`, `municipal`, `cargo`), origem (`oficial`, `autoral`, `ia_revisada`), status editorial (`draft`, `in_review`, `published`, `annulled`, `archived`) e flag `is_free_sample`.
- **Explicação estruturada:** comentário geral + justificativa da alternativa correta + justificativa individual por alternativa incorreta (armazenada em banco, sem custo de IA em tempo real).
- **Identificação clara de origem:** nunca apresentar questão autoral ou gerada/adaptada por IA como se fosse oficial de prova anterior.
- **Diretriz prática de direitos autorais:** para questões de provas públicas anteriores, citar banca/órgão/ano e **evitar reproduzir integralmente obras protegidas de terceiros** (charges, crônicas, artigos jornalísticos com copyright restritivo — preferir questões autorais/adaptadas ou textos em domínio público/legislação oficial).

## RF06 — Modo Estudo (Treino com feedback imediato)

- Permite ao aluno responder questões avulsas do seu preparatório no ritmo que desejar.
- Filtros disponíveis: disciplina, assunto, banca, **prova anterior** (sem download de PDF no MVP), dificuldade, status (*não respondidas*, *erradas*, *favoritas*).
- Ao responder uma questão:
  - Envia a resposta ao servidor, que valida e retorna imediatamente se acertou/errou, a alternativa correta e a explicação completa.
  - Permite **favoritar** a questão, **ocultar/riscar alternativas** (eliminação) e **reportar erro**.
  - Registra a resposta no histórico de desempenho e atualiza o Caderno de Erros.

## RF07 — Modo Simulado (Provas cronometradas)

Formatos disponíveis:
- **Simulado Oficial do Edital:** respeita automaticamente a quantidade de questões, a distribuição por disciplina, os **pesos** e o tempo previstos no edital do cargo.
- **Simulado por Disciplina ou Assunto.**
- **Simulado por Prova Anterior** (resolvendo o conjunto de questões de uma prova cadastrada).
- **Simulado Personalizado:** escolha de quantidade de questões, disciplinas, dificuldade, tempo e opção de incluir ou excluir questões já respondidas.

Regras de execução:
- Uma questão por vez com navegação rápida (mapa de questões: respondida, em branco, marcada para revisão).
- **Persistência no servidor:** a tentativa nasce com `status = in_progress`, `started_at` e `expires_at`; cada resposta marcada é salva automaticamente no banco para o aluno poder fechar o navegador e retomar sem perder progresso.
- **Sigilo do gabarito:** durante o simulado, a API **nunca retorna** qual alternativa é correta nem as explicações.
- **Finalização:** ao clicar em finalizar ou expirar o tempo, o servidor calcula a pontuação (simples e ponderada pelos pesos do edital), registra a tentativa como `completed` e libera o gabarito completo com explicações e análise por disciplina.

## RF08 — Caderno de Erros, Revisão e Reporte de Questões

- **Caderno de Erros automático:** reúne todas as questões respondidas incorretamente pelo aluno (no Modo Estudo ou Simulado), com filtro por disciplina/assunto. Ao acertar a questão na revisão, o aluno pode marcá-la como "dominada" (saindo da fila ativa de erros, mantendo o histórico).
- **Questões Favoritas:** acesso rápido às questões salvas pelo aluno.
- **Reportar Erro (`question_reports`):** em qualquer questão (Modo Estudo, revisão de Simulado ou Caderno de Erros), o aluno pode reportar problema selecionando categoria (`gabarito_errado`, `erro_portugues_digitacao`, `questao_desatualizada_anulada`, `imagem_quebrada`, `explicacao_confusa`) + comentário opcional.

## RF09 — Painel de desempenho individual

Indicadores por preparatório:
- Total de questões respondidas, acertos, erros e percentual geral de aproveitamento.
- Aproveitamento por **disciplina** e por **assunto** (destacando os 3 pontos mais fracos para revisão imediata com link direto para treinar aquele assunto).
- Evolução de desempenho ao longo do tempo (por semana / por simulado).
- Histórico completo de simulados realizados com possibilidade de rever o gabarito de qualquer tentativa anterior.
- Avaliação voluntária do preparatório (1 a 5 estrelas + comentário opcional, exibida após o aluno completar um marco de uso, como 20 questões ou 1 simulado).

## RF10 — Inteligência artificial (Foco em qualidade e custo controlado)

A IA atua **prioritariamente na camada administrativa/editorial (offline ou em lote)** no MVP, garantindo qualidade revisada e **custo marginal zero por aluno**:

- **Explicação estruturada de questões (MVP — Admin/Batch):** geração de comentário da correta + justificativa de cada distrator em JSON estruturado (Zod), salvo no banco de dados após aprovação.
- **Geração de questões autorais com grounding obrigatório (MVP — Admin/Batch):** ao criar questões de **Lei Orgânica, Estatuto dos Servidores ou leis específicas**, o texto oficial atualizado da lei deve ser fornecido explicitamente no contexto do prompt, exigindo citação do artigo/inciso na explicação. Toda questão gerada entra obrigatoriamente como `draft` / `in_review` e só vai ao ar após aprovação humana.
- **Análise de editais e provas anteriores (Admin/CLI):** apoio para mapear tópicos do edital, classificar questões por assunto/dificuldade e identificar temas mais cobrados pela banca.
- **Recursos de IA voltados ao aluno (Fase 2+):** tutor de dúvidas sob demanda, plano de estudos adaptativo e recomendações avançadas — sempre com controle de cota/rate limit ou plano dedicado para proteger a margem.

## RF11 — Painel administrativo e Fábrica de Questões

Área protegida por role (`admin` / `reviewer`), com registro de ações sensíveis em `audit_logs`:

- **Concursos e Bancas:** criar, editar, ativar/desativar, alterar situação e atualizar data da prova (com opção de **prorrogar acessos vinculados em lote**).
- **Cargos e Matriz do Edital:** criar cargos, definir escolaridade/salário/carga horária, vincular disciplinas com quantidade de questões e peso, vincular assuntos.
- **Produtos e Cupons:** criar produtos individuais e combos (`product_positions`), definir preço, regra de validade e gerenciar cupons de desconto.
- **Fábrica de Questões (Importação e Curadoria):**
  - Cadastro manual com suporte a rich text, texto-base compartilhado e upload de imagens (R2).
  - **Importação em lote via JSON/CSV** com validação automática de estrutura e pré-visualização de erros.
  - **Fila de revisão editorial:** aprovar, editar, rejeitar ou anular questões em lote (`draft → in_review → published / annulled`).
  - Ação para gerar/regenerar explicação estruturada com IA no admin (com revisão antes de publicar).
  - **Fila de Reportes de Erro (`question_reports`):** visualizar alertas enviados por alunos, corrigir gabarito/enunciado ou anular a questão, marcando o reporte como resolvido.
- **Simulados Oficiais:** criar, configurar e publicar simulados curados por cargo.
- **Vendas, Acessos e Usuários:** consultar pedidos, pagamentos, cupons usados, origem UTM, acessos ativos/expirados/revogados, reembolsos, conceder acesso cortesia (ex.: divulgação/suporte) ou suspender conta por abuso, consultar histórico de uso e avaliações.

---

# 7. Requisitos não funcionais (Mensuráveis)

## RNF01 — Responsividade e Web App Instalável
- Funcionamento pleno em smartphones Android e iOS (viewport a partir de 360px), tablets e desktops.
- Manifesto Web App (`manifest.json`), ícones e meta tags para permitir "Adicionar à tela inicial" com aparência limpa de aplicativo.
- **Sem modo offline no MVP** (evita complexidade de sincronização e bugs de Service Worker em atualizações).

## RNF02 — Desempenho e consumo de dados
- **LCP < 2,5s** e **INP < 200ms** em conexão 4G móvel nas páginas públicas e na tela de questões.
- Imagens servidas em formato otimizado (WebP/AVIF) via Cloudflare CDN + `next/image`.
- Paginação/cursor em listagens de questões e relatórios administrativos; índices adequados no PostgreSQL.

## RNF03 — Segurança e proteção de conteúdo
- Senhas com hash seguro (Scrypt/Argon2 gerenciado pelo Better Auth).
- **Gabarito blindado:** nunca trafegar `is_correct` ou explicações antes da resposta (Modo Estudo) ou finalização (Modo Simulado).
- **Controle de acesso validado no servidor** em toda Server Action e Route Handler (verificação de `access_grant` ativo e não revogado).
- **Controle de sessões simultâneas** (máximo 1–2 dispositivos ativos por conta) + rate limiting nas rotas de questões, login e checkout (anti-scraping e anti-força bruta).
- Validação de assinatura HMAC e idempotência em todos os webhooks de pagamento.
- Sanitização de HTML/Markdown em enunciados para prevenir XSS.
- Tráfego 100% HTTPS (TLS automático via Cloudflare + proxy reverso na VPS) e segredos exclusivamente em variáveis de ambiente no servidor.

## RNF04 — Confiabilidade, Backup e Operação em VPS
- Aplicação containerizada com Docker (`restart: unless-stopped`) e healthcheck HTTP (`/api/health`).
- **Backup automatizado off-site obrigatório:** `pg_dump` diário compactado enviado automaticamente para bucket separado no **Cloudflare R2** (retenção mínima de 30 dias), com teste periódico de restauração.
- **Monitoramento ativo:** alertas automáticos de queda (UptimeRobot / Better Stack) e rastreamento de exceções em produção (Sentry).
- Logs estruturados de erros críticos (especialmente checkout, webhook e liberação de acesso).

## RNF05 — Escalabilidade e Manutenibilidade
- Arquitetura **monólito modular** em Next.js, com separação clara de domínios (`catalog`, `study`, `billing`, `admin`, `ai`).
- Independência de provedor via abstrações para **Pagamentos (`PaymentProvider`)** e **IA (`Vercel AI SDK`)**.
- Zero vendor lock-in de banco, autenticação ou hospedagem (portável entre VPS, Coolify, Railway ou cloud gerenciada).

## RNF06 — SEO e Compartilhamento Social
- Páginas públicas de catálogo, concursos e cargos renderizadas no servidor (SSR/ISR) com URLs amigáveis, `sitemap.xml` dinâmico, `robots.txt` e metadados Open Graph / Twitter Cards (garantindo prévia visual atrativa ao compartilhar links no WhatsApp e Instagram).

## RNF07 — LGPD e Conformidade
- Política de Privacidade, Termos de Uso e Política de Reembolso (CDC Art. 49) acessíveis antes da compra.
- Coleta mínima de dados (ex.: CPF solicitado apenas se/quando exigido pelo meio de pagamento).
- Fluxo funcional para o usuário solicitar exportação ou exclusão/anonimização da conta (preservando apenas registros fiscais/transacionais mínimos exigidos por lei).

---

# 8. Arquitetura tecnológica definida

A stack foi escolhida para maximizar **velocidade de entrega com desenvolvimento assistido por IA**, **custo mensal mínimo** (aproveitando a VPS já disponível) e **zero vendor lock-in**:

| Camada | Tecnologia definida | Papel e justificativa |
|---|---|---|
| **Framework Full-Stack** | **Next.js (App Router, `output: "standalone"`) + TypeScript** | Frontend + Backend unificados (Server Components, Server Actions, Route Handlers), excelente SEO e sem limite de timeout serverless na VPS. |
| **Interface (UI)** | **Tailwind CSS + shadcn/ui** | Mobile-first, componentes acessíveis (Radix/Base UI), código sob controle no repositório e agilidade no Painel Admin. |
| **Banco de Dados** | **PostgreSQL (Docker na VPS)** | Relacional robusto, latência mínima na rede local do servidor e custo zero adicional. |
| **ORM e Validação** | **Drizzle ORM + Zod** | Tipagem ponta a ponta, migrations versionadas em Git, queries SQL performáticas e validação estrita de entradas e webhooks. |
| **Autenticação** | **Better Auth** | Integrado ao Next.js + Drizzle/Postgres, sem custo por MAU, suporta e-mail/senha, Google OAuth, roles e limite de sessões simultâneas. |
| **Mídia e Backups** | **Cloudflare R2 + Cloudflare DNS/CDN** | Armazenamento compatível com S3 (10 GB grátis, **custo zero de egresso**) para imagens de questões, capas e backups diários do Postgres; CDN e proteção DDoS na frente da VPS. |
| **Infraestrutura / Deploy** | **VPS existente + Docker (Coolify ou Docker Compose + Caddy/Traefik)** | Deploy simples com HTTPS automático, custo fixo já coberto, sem restrição comercial de plano gratuito e sem pausas de banco. |
| **Pagamentos** | **Mercado Pago** (atrás de `PaymentProvider`) | Pix com taxa percentual baixa (~0,99%, ~R$ 0,20 em R$ 19,90) + cartão de crédito + alta confiança do público brasileiro. |
| **Inteligência Artificial** | **Vercel AI SDK (`ai`) + LLMs (ex.: Gemini Flash / Pro)** | Uso no Admin/CLI para pré-gerar explicações estruturadas e apoiar criação/classificação de questões com grounding em leis e editais. |
| **E-mail Transacional** | **Resend** (free tier até 3.000/mês) | Confirmação de compra, recuperação de senha e comunicados críticos. |
| **Analytics e Marketing** | **PostHog + Meta Pixel / GA4** | Funis de conversão (página → degustação → Pix → pago), comportamento mobile e otimização de campanhas locais. |
| **Observabilidade e Testes** | **Sentry + UptimeRobot/Better Stack + Vitest + Playwright** | Alertas de queda da VPS, captura de erros em produção e testes automatizados das regras críticas (nota, acesso, webhooks). |
| **Versionamento** | **Git + GitHub** | Histórico, branches, pull requests e CI básico (lint, typecheck e testes). |

> **Observação sobre Python:** não haverá backend FastAPI em produção. Scripts Python locais/CLI podem ser usados opcionalmente apenas de forma offline para extrair/converter PDFs de editais ou provas em JSON para o importador em lote do sistema.

---

# 9. Modelo de dados inicial (v2.0)

Modelo relacional normalizado, desacoplado e compatível com Drizzle ORM + Better Auth:

### Autenticação e Usuários
| Entidade | Responsabilidade e campos-chave |
|---|---|
| `users` | Dados cadastrais, `role` (`student`, `reviewer`, `admin`), `status` (`active`, `suspended`), timestamps |
| `sessions` | Sessões ativas (Better Auth), controle de limite de dispositivos simultâneos, IP/User-Agent |
| `accounts` | Provedores vinculados (e-mail/senha, Google OAuth) |
| `verifications` | Tokens de verificação de e-mail e recuperação de senha |

### Catálogo, Editais e Oferta Comercial
| Entidade | Responsabilidade e campos-chave |
|---|---|
| `exam_boards` | Bancas organizadoras (`name`, `slug`, `notes`) |
| `contests` | Concursos (`organ_name`, `slug`, `city`, `state`, `board_id`, `status`, `edital_date`, `exam_date`, `access_grace_days`, `cover_url`) |
| `positions` | Cargos de cada concurso (`contest_id`, `name`, `slug`, `education_level`, `salary_cents`, `workload`, `exam_duration_minutes`) |
| `products` | Itens vendáveis (`contest_id`, `type`: `single_position` \| `combo`, `title`, `price_cents`, `validity_mode`: `exam_date` \| `fixed_days`, `fixed_days`, `active`) |
| `product_positions` | Relação N:N entre `products` e `positions` (permite combos de 2+ cargos ou passe geral do concurso) |
| `coupons` | Cupons de desconto (`code`, `discount_type`, `discount_value`, `max_uses`, `used_count`, `valid_until`, `contest_id`, `active`) |

### Acervo Compartilhado de Questões
| Entidade | Responsabilidade e campos-chave |
|---|---|
| `subjects` | Disciplinas (`name`, `slug`) |
| `topics` | Assuntos hierárquicos vinculados a `subjects` (`subject_id`, `name`, `slug`) |
| `position_subjects` | Disciplinas exigidas pelo cargo (`position_id`, `subject_id`, `exam_question_count`, `weight`) |
| `position_topics` | Assuntos específicos do edital daquele cargo (`position_id`, `topic_id`) |
| `past_exams` | Provas anteriores (`board_id`, `organ_name`, `position_name`, `year`, `education_level`) |
| `question_passages` | Textos-base e imagens compartilhadas por blocos de questões (`title`, `content_md`, `image_url`, `source_reference`) |
| `questions` | Questões (`subject_id`, `topic_id`, `board_id`, `past_exam_id`, `passage_id`, `contest_scope_id`, `question_type`, `statement_md`, `image_url`, `difficulty`, `education_level`, `origin`, `status`, `is_free_sample`, `general_explanation_md`) |
| `alternatives` | Alternativas (`question_id`, `label`, `content_md`, `image_url`, `is_correct`, `explanation_md`, `sort_order`) |
| `question_reports` | Reportes de erro dos alunos (`question_id`, `user_id`, `category`, `description`, `status`, `resolved_by`, `resolved_at`) |

### Estudo, Simulados e Desempenho
| Entidade | Responsabilidade e campos-chave |
|---|---|
| `mock_exams` | Simulados oficiais/curados ou gerados (`position_id`, `title`, `type`: `official_blueprint` \| `custom` \| `past_exam`, `duration_minutes`, `published`) |
| `mock_exam_questions` | Questões ordenadas em um simulado (`mock_exam_id`, `question_id`, `sort_order`, `weight`) |
| `attempts` | Tentativas (`user_id`, `position_id`, `mock_exam_id`, `mode`: `study` \| `mock_exam` \| `error_notebook`, `status`: `in_progress` \| `completed` \| `abandoned`, `started_at`, `expires_at`, `finished_at`, `raw_score`, `weighted_score`) |
| `user_answers` | Respostas individuais (`user_id`, `attempt_id`, `question_id`, `selected_alternative_id`, `is_correct`, `marked_for_review`, `answered_at`) — histórico imutável de tentativas |
| `favorites` | Questões favoritadas pelo aluno (`user_id`, `question_id`) |
| `error_notebook_items` | Controle do Caderno de Erros (`user_id`, `question_id`, `wrong_count`, `mastered`, `last_answered_at`) |
| `reviews` | Avaliações dos alunos sobre o preparatório (`user_id`, `position_id`, `rating`, `comment`) |

### Vendas, Pagamentos, Acessos e Auditoria
| Entidade | Responsabilidade e campos-chave |
|---|---|
| `orders` | Pedidos (`user_id`, `product_id`, `coupon_id`, `original_amount_cents`, `discount_cents`, `final_amount_cents`, `status`, `utm_source`, `utm_medium`, `utm_campaign`, `ref_code`) |
| `payments` | Transações no gateway (`order_id`, `provider`, `provider_payment_id`, `method`: `pix` \| `card`, `status`, `pix_qr_code`, `pix_copy_paste`, `pix_expires_at`, `paid_at`, `refunded_at`) |
| `webhook_events` | Registro idempotente de webhooks recebidos (`provider`, `external_event_id` UNIQUE, `event_type`, `payload_json`, `processed_at`) |
| `access_grants` | Acessos ativos por cargo (`user_id`, `position_id`, `order_id`, `status`: `active` \| `expired` \| `revoked`, `granted_at`, `expires_at`, `sync_with_contest_exam_date`, `revoked_reason`) |
| `ai_generation_logs` | Auditoria de gerações de IA no admin (modelo, tokens, custo estimado, entidade-alvo, status de revisão) |
| `audit_logs` | Log de operações administrativas sensíveis (`actor_id`, `action`, `entity_type`, `entity_id`, `diff_json`, `created_at`) |

---

# 10. Fluxo principal do usuário (Otimizado para conversão)

1. Candidato chega à plataforma (Google, Instagram, WhatsApp ou indicação com UTM/cupom).
2. Visualiza o concurso de interesse (ex.: Prefeitura de Itaberaí – GO) e seleciona o cargo.
3. Na página do cargo, vê edital resumido, disciplinas, quantidade real de questões disponíveis e clica em **"Testar 5 questões grátis"** (sem login).
4. Responde às 5 questões demonstrativas, recebe a nota e explicações comentadas.
5. Clica em **"Desbloquear preparatório completo"** — vê opção de Cargo Individual (R$ 19,90) e Combo/Passe do Concurso (ex.: R$ 29,90), com campo para cupom.
6. Cria conta rápida (nome, e-mail e senha — ou entra em conta existente).
7. Escolhe **Pix** (padrão destacado) ou **Cartão**; paga pelo Mercado Pago (QR Code ou Copia e Cola).
8. O webhook autenticado confirma o pagamento em segundos, cria o(s) `access_grant(s)`, dispara o e-mail de boas-vindas e a tela libera automaticamente o acesso.
9. O candidato entra no ambiente do cargo e escolhe entre **Modo Estudo** (questões com filtro e gabarito imediato), **Modo Simulado** (cronometrado com pesos do edital) ou **Caderno de Erros**.
10. Acompanha sua evolução no painel de desempenho e reporta qualquer inconsistência encontrada nas questões.

---

# 11. Escopo do MVP — Primeira versão comercial

O MVP foca em **vender, entregar excelente experiência de estudo no celular e operar com segurança na VPS**, deixando recursos avançados de IA ao vivo e gamificação para depois.

## Incluído no MVP (Obrigatório)

- [ ] Landing page + páginas públicas de Concursos e Cargos com SEO e Open Graph.
- [ ] Degustação gratuita de **5 questões por cargo sem login**.
- [ ] Cadastro, login, recuperação de senha e controle de sessões simultâneas (Better Auth).
- [ ] Oferta de **Cargo individual** + **Combo/Passe do Concurso** + **Cupons** + captura de **UTMs**.
- [ ] Checkout integrado ao **Mercado Pago** (Pix + Cartão) com webhook validado, idempotência, polling de liberação automática e revogação automática por reembolso.
- [ ] Validade de acesso vinculada à data da prova com prorrogação em lote em caso de adiamento.
- [ ] Acervo de questões desacoplado com suporte a rich text, texto-base compartilhado, imagens (R2), 4/5 alternativas e Certo/Errado.
- [ ] **Modo Estudo** (filtros por disciplina, assunto, banca e prova anterior + feedback e explicação imediatos).
- [ ] **Modo Simulado** (simulado oficial com pesos do edital e cronômetro persistido no servidor + simulado personalizado + gabarito blindado até finalizar).
- [ ] **Caderno de Erros** automático + **Questões Favoritas**.
- [ ] Botão **"Reportar erro"** em todas as questões + avaliação simples do preparatório.
- [ ] Painel de desempenho individual (aproveitamento geral, por disciplina, por assunto e histórico de simulados).
- [ ] Painel administrativo completo (concursos, cargos, matriz do edital, produtos/combos, cupons, importação em lote JSON/CSV, curadoria editorial, fila de reportes de erro, vendas e acessos).
- [ ] Fluxo administrativo/CLI para pré-gerar explicações estruturadas e apoiar geração de questões de legislação local com IA (revisão humana obrigatória).
- [ ] E-mails transacionais (Resend), analytics (PostHog + Meta Pixel/GA4), monitoramento (Sentry + Uptime) e **backup diário automático do Postgres para o Cloudflare R2**.

## Funcionalidades posteriores (Fase 2+)

- [ ] Tutor / Professor com IA sob demanda (com controle de cota ou add-on).
- [ ] Plano de estudos automático e revisão espaçada adaptativa.
- [ ] Upgrade inteligente (pagar apenas a diferença para migrar de 1 cargo para o Combo).
- [ ] Ranking anônimo de simulados por cargo.
- [ ] Gamificação leve (ofensiva de estudos, metas diárias).
- [ ] Modo offline real via Service Worker (se os dados de uso justificarem).
- [ ] Notificações (WhatsApp/e-mail de lembrete de estudo e novidades do edital).
- [ ] Expansão para demais municípios de Goiás e concursos estaduais/federais.

---

# 12. Plano operacional do primeiro lançamento: Itaberaí – GO

Antes de abrir vendas do primeiro preparatório:

1. Confirmar banca organizadora definitiva e baixar o edital oficial + retificações.
2. Mapear cargos prioritários (maior volume de inscritos, ex.: Assistente Administrativo, Professor, Agente de Saúde/Endemias, Técnico de Enfermagem, etc.).
3. Cadastrar matriz de disciplinas, assuntos, quantidade de questões e pesos de cada cargo.
4. Reunir a legislação municipal exigida (Lei Orgânica de Itaberaí, Estatuto dos Servidores e leis específicas citadas no edital) e referências oficiais de História/Geografia local.
5. Popular o acervo via importação em lote:
   - Questões baseadas em provas anteriores da banca (respeitando direitos autorais de textos de terceiros).
   - Questões autorais inéditas de legislação municipal e conhecimentos locais (produzidas com apoio de IA ancorada na lei oficial + revisão humana rigorosa).
6. Pré-gerar e revisar os gabaritos comentados (alternativa correta + todas as incorretas).
7. Definir as 5 questões de degustação (`is_free_sample`) de maior qualidade para cada cargo.
8. Configurar produtos individuais (R$ 19,90), Combo/Passe de Itaberaí e cupons para parceiros locais.
9. Executar bateria completa de testes (Pix real em produção com valor simbólico/teste, webhook de aprovação, webhook de reembolso, bloqueio de acesso não pago e backup/restauração do banco).
10. Publicar, ativar Meta Pixel/PostHog e iniciar divulgação regional (grupos de WhatsApp, Instagram local e Google).

---

# 13. Estratégia de expansão

**Fase 1 — Validação (Itaberaí – GO)**
- Foco nos cargos de maior demanda de Itaberaí.
- Atingir 50–100 compradores, validar taxa de conversão pós-degustação, testar Combo vs. Individual e coletar feedback real dos candidatos.

**Fase 2 — Expansão Regional (Municípios de Goiás)**
- Reaproveitar 70%–80% do banco geral (Português, Matemática, Informática, Raciocínio Lógico, Direito Administrativo/Constitucional básico) para abrir novos municípios em poucos dias.
- Produzir rapidamente o módulo diferencial de Legislação Municipal + Conhecimentos Locais de cada nova cidade.
- Sistematizar o modelo de parcerias locais com cupons rastreáveis.

**Fase 3 — Consolidação**
- Concursos estaduais (GO e Centro-Oeste) e federais de entrada.
- Novos recursos de retenção (plano adaptativo, simulados nacionais/estaduais, add-ons de IA com cota).

---

# 14. Indicadores monitorados no Painel Administrativo

**Comerciais e Aquisição**
- Visitantes → degustações iniciadas → degustações concluídas → checkouts iniciados → vendas pagas.
- Faturamento bruto, taxa de gateway, faturamento líquido e ticket médio.
- Mix de vendas: Cargo Individual vs. Combo/Passe.
- Desempenho por concurso, cargo, cupom e origem UTM/parceiro.
- Taxa de Pix expirado vs. Pix pago e taxa de reembolso.

**Engajamento e Aprendizagem**
- Questões respondidas (Modo Estudo vs. Modo Simulado vs. Caderno de Erros).
- Simulados iniciados vs. finalizados.
- Usuários ativos (DAU/WAU) e retenção D7/D30.
- Disciplinas com menor média de acerto por concurso.

**Qualidade e Operação**
- Fila de questões sinalizadas (`question_reports` abertos vs. resolvidos).
- Questões com gabarito corrigido ou anuladas.
- Avaliação média dos compradores.
- Erros de webhook/pagamento e status do último backup no R2.

---

# 15. Matriz de riscos e mitigações

| Risco | Impacto | Mitigação |
|---|---|---|
| Adiamento ou suspensão do edital de Itaberaí | Médio/Alto | Validade vinculada à `exam_date` com prorrogação automática em lote; comunicação transparente na página |
| Mudança de banca organizadora | Médio | Banca é entidade desacoplada no concurso e nas questões |
| Alucinação da IA em legislação municipal | Alto | Grounding obrigatório com o texto oficial da lei + revisão humana obrigatória (`draft → published`) + botão "Reportar erro" |
| Custo descontrolado de API de IA | Alto | IA roda em lote no Admin e salva explicação no banco (custo zero por aluno no MVP) |
| Compartilhamento de login em grupos locais | Médio/Alto | Limite de sessões simultâneas no Better Auth + rate limiting anti-scraping |
| Vazamento de gabarito no navegador | Médio | Correção 100% server-side; `is_correct` nunca trafega antes da resposta/finalização |
| Queda ou perda de dados na VPS | Crítico | Docker com auto-restart + monitoramento uptime + backup diário `pg_dump` off-site no Cloudflare R2 com teste de restore |
| Duplicidade ou fraude em webhooks Pix | Alto | Validação de assinatura HMAC Mercado Pago + consulta de confirmação + tabela `webhook_events` idempotente |
| Questões com direitos autorais de terceiros | Médio/Alto | Evitar reprodução integral de charges/crônicas/textos jornalísticos protegidos; priorizar questões autorais e legislação pública |
| Baixa conversão de visitantes | Alto | Degustação de 5 questões grátis sem login + transparência de conteúdo + Pix Copia e Cola + Combo de cargos |

---

# 16. Critérios de aceite do MVP

O MVP será considerado pronto para vendas quando todos os critérios abaixo forem validados:

1. Visitante consegue acessar páginas públicas de concurso/cargo com SEO e preview Open Graph funcionando e responder **5 questões grátis sem login**.
2. Usuário consegue criar conta, fazer login, recuperar senha por e-mail e ao logar em outro dispositivo a sessão excedente é encerrada conforme limite configurado.
3. Usuário consegue selecionar Cargo Individual ou Combo, aplicar cupom válido e pagar via Pix (Mercado Pago) sem gerar cobranças duplicadas.
4. Webhook autenticado do Mercado Pago libera automaticamente o acesso correto em segundos (com idempotência garantida contra reenvios) e dispara e-mail de confirmação.
5. Webhook de reembolso/estorno revoga automaticamente o acesso e registra em `audit_logs`.
6. Usuário sem acesso ativo não consegue acessar questões pagas nem por URL direta nem por chamadas de API.
7. Durante o Modo Simulado e antes de responder no Modo Estudo, o payload da API não expõe `is_correct` nem explicações.
8. Aluno consegue estudar no **Modo Estudo** (com filtros, inclusive por prova anterior, e feedback imediato), realizar **Simulado cronometrado** (retomando se fechar o celular, com cálculo correto de pesos) e revisar erros no **Caderno de Erros** e **Favoritas**.
9. Enunciados com formatação rica, texto-base compartilhado e imagens (via R2) renderizam corretamente em telas de 360px+.
10. Aluno consegue reportar erro em qualquer questão e o admin consegue receber, corrigir e resolver o reporte na fila do painel.
11. Admin consegue importar questões em lote (JSON/CSV), revisar/aprovar no fluxo editorial e prorrogar acessos em lote caso a data da prova mude.
12. Operações críticas possuem testes automatizados (cálculo de nota/pesos, controle de acesso, idempotência de webhook e revogação).
13. Deploy na VPS opera em HTTPS via Cloudflare, com Sentry ativo, alerta de uptime configurado e backup diário automatizado do PostgreSQL restaurado com sucesso em teste no Cloudflare R2.

---

# 17. Diretrizes de desenvolvimento assistido por IA

- Executar entregas em fatias verticais pequenas e testáveis (ex.: Schema + Auth → Catálogo + Degustação → Checkout + Webhook → Modo Estudo/Simulado → Admin/Importador).
- Manter separação modular no código (`src/modules/{auth,catalog,study,billing,admin,ai}`).
- Validar todas as entradas e regras de negócio no servidor com Zod; nunca confiar em estado enviado pelo cliente.
- Versionar todas as alterações de banco via migrations do Drizzle (nunca alterar schema manualmente em produção).
- Cobrir obrigatoriamente com testes automatizados (Vitest/Playwright): cálculo de simulado/pesos, proteção de acesso, sigilo de gabarito, idempotência de webhooks e revogação por reembolso.
- Revisar todo código e toda questão gerada com apoio de IA antes de ir para produção.

---

# 18. Definição final do produto

O **Aprova Concursos** nasce como uma plataforma web mobile-first focada em concursos municipais, combinando preço acessível sem mensalidade (a partir de R$ 19,90 por cargo + Combo do Concurso), degustação sem atrito, questões comentadas com diferencial em legislação local e operação enxuta sobre a VPS existente com Cloudflare R2 e Mercado Pago.

**Princípio central:** entregar uma experiência de estudo rápida, confiável e sob medida para o concurso de Itaberaí – GO, construída sobre uma arquitetura modular e um banco de questões reutilizável que permitam escalar para novos municípios em poucos dias.

**Fim do PRD — Versão 2.0**
