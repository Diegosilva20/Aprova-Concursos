# PRD — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Status:** Em validação (candidato à revisão P-02)
- **Versão:** 1.0 (PRD canônico PDA)
- **Data:** 2026-12-22
- **Finalidade:** Estabelecer o documento canônico de produto, escopo, regras de negócio, jornadas, riscos e critérios de aceite do Aprova Concursos para orientar a revisão de produto e, após aprovação, o Plano Técnico, sem antecipar arquitetura ou escolhas tecnológicas.
- **Fontes usadas:**
  1. `docs/inputs/prd.md` — tipo: documento de requisitos de negócio (`fonte_negocio`); versão informada na fonte: 3.0; data: não informada no arquivo; SHA-256: `cce221e559e7e94bea28ec392bf6d1e8c18b4e71e441c93278b7ec2f9d3ab592`; autoridade: fonte primária de produto fornecida no repositório (observação: os trechos estritamente técnicos de stack, modelo físico de banco, endpoints e infraestrutura das seções 8, 9, 10 e 16 da fonte foram segregados para análise na etapa de Plano Técnico).
  2. `briefing fornecido na sessão` — tipo: direcionamento verbal do solicitante na sessão de 2026-12-22 (`fonte_negocio` complementar, sujeito a validação formal); SHA-256: não aplicável; autoridade: contexto complementar informado pelo dono do produto sobre início em pré-edital para Itaberaí – GO (com banca provável) e validação prática inicial com acessos cortesia.
- **Fontes descartadas e motivo:**
  1. `docs/inputs/ARCHITECTURE_STANDARDS.md` — tipo: documento técnico (`tecnico_ou_gerado`); SHA-256: `01249a9e94d2c15d0b8b3ed200530d0b0e0ffb599ceda9fe2f884311af0e4d5c`; descartada por ser template técnico de padrões arquiteturais sem autoridade de produto.
- **Nível de confiança:** Médio-alto para o núcleo funcional e comercial da primeira entrega (amplamente detalhado em `docs/inputs/prd.md`); médio quanto ao enquadramento operacional de pré-edital vs. pós-edital oficial e definições em aberto listadas na Seção 19.
- **Condição para avançar à arquitetura:** Revisão crítica do PRD (`P-02`) concluída sem achados bloqueantes e validação humana dos pontos críticos abertos na Seção 19 (especialmente enquadramento de lançamento em pré-edital, fatiamento da primeira entrega, política de pontuação para questões anuladas e carga mínima de questões por cargo).

---

## 1. Sumário executivo

O **Aprova Concursos** é uma plataforma digital voltada à preparação de candidatos para concursos públicos municipais, com foco inicial no concurso da **Prefeitura de Itaberaí – GO** e projeção de expansão para outros municípios de Goiás e, posteriormente, concursos estaduais e federais.

A proposta central combina estudo prático em smartphones, degustação gratuita sem necessidade de cadastro (5 questões reais por cargo), banco de questões comentadas com foco diferencial em **Legislação Municipal** e **Conhecimentos Locais**, dois modos complementares de prática (**Modo Estudo** com retorno imediato e **Modo Simulado** cronometrado com regras do edital) e acompanhamento individual de desempenho.

Comercialmente, a primeira entrega adota modelo de **pagamento único de R$ 19,90 por cargo via Pix**, sem mensalidade obrigatória, com liberação automática de acesso após confirmação confiável do pagamento e possibilidade de concessão administrativa de acessos cortesia.

---

## 2. Contexto e problema

Candidatos de concursos públicos municipais — especialmente de prefeituras de pequeno e médio porte — enfrentam lacunas pouco atendidas pelas grandes plataformas nacionais de preparação (`docs/inputs/prd.md`, Seção 1.2):

- Escassez de materiais e simulados direcionados ao cargo específico previsto no edital municipal.
- Ausência quase total de questões sobre **Legislação Municipal** (Lei Orgânica, Estatuto dos Servidores e leis locais) e **Conhecimentos Locais** (História e Geografia do município), negligenciados por grandes cursinhos.
- Alto custo e cobrança recorrente por assinatura mensal em plataformas tradicionais.
- Experiência inadequada em dispositivos móveis (materiais difíceis de ler em telas pequenas e excesso de etapas até começar a praticar).
- Falta de visibilidade clara sobre em quais disciplinas e assuntos o candidato apresenta maior índice de erro.

Adicionalmente, conforme `briefing fornecido na sessão` *(sujeito a validação)*, o edital oficial do concurso da Prefeitura de Itaberaí – GO ainda não foi publicado, existindo a necessidade prática de validar o uso da plataforma em cenário de pré-edital com uma banca organizadora provável e com primeiros usuários de teste via acesso cortesia.

---

## 3. Objetivo do produto

Oferecer uma plataforma web responsiva, simples e focada no celular que permita ao candidato de concursos municipais:

- Conhecer os concursos, cargos, disciplinas e a quantidade real de questões disponíveis antes de comprar.
- Experimentar a plataforma gratuitamente com 5 questões reais do cargo sem criar conta.
- Estudar questões comentadas (com justificativa da alternativa correta e das incorretas) de forma direcionada ao cargo escolhido.
- Praticar tanto no ritmo livre (**Modo Estudo**, incluindo filtro de questões erradas) quanto sob condições de prova (**Modo Simulado** cronometrado com pesos do edital).
- Identificar objetivamente seus pontos mais fracos por disciplina e assunto e acompanhar sua evolução ao longo do tempo.
- Permitir à equipe editorial gerir concursos, cargos, curadoria/versionamento de questões, reportes de erro e acessos de forma organizada e reaproveitável para futuros municípios.

---

## 4. Objetivos de negócio

Com base em `docs/inputs/prd.md` (Seções 2 e 4):

- Lançar rapidamente uma primeira versão comercial enxuta, segura e confiável direcionada ao concurso da Prefeitura de Itaberaí – GO.
- Validar demanda real e conversão comercial no modelo de pagamento único de **R$ 19,90 por cargo via Pix**, sem construir prematuramente recursos secundários (combos, cupons, cartão de crédito, gamificação ou tutoria de IA sob demanda).
- Manter o custo fixo adicional de operação inicial próximo de zero e custo marginal zero de inteligência artificial por aluno ativo (restringindo o uso de IA à etapa interna de preparação editorial do conteúdo).
- Estruturar um acervo de questões desacoplado de cargos específicos para reaproveitar a maior parte das disciplinas gerais (estimativa da fonte: 70% a 80%) na expansão para novos municípios de Goiás.
- Garantir conformidade legal (Direito do Consumidor, LGPD e direitos autorais) e controle editorial rigoroso para proteger a reputação da marca em mercados locais.

---

## 5. Público-alvo e perfis

### 5.1. Público-alvo principal (`docs/inputs/prd.md`, Seção 3.1)

Candidatos a concursos públicos municipais (níveis fundamental, médio, técnico e superior), especialmente pessoas que:

- Estudam predominantemente pelo smartphone, frequentemente em redes móveis (4G) ou intervalos curtos do dia.
- Preferem pagamento único de baixo valor via Pix Copia e Cola, sem compromisso de mensalidade.
- Possuem graus variados de familiaridade com tecnologia e tendem a abandonar fluxos longos ou complexos.

### 5.2. Perfis de usuário na plataforma (`docs/inputs/prd.md`, RF01 e RF08)

| Perfil | Papel no produto | Principais permissões de negócio |
|---|---|---|
| **Visitante (não autenticado)** | Interessado explorando a plataforma | Navegar pelo catálogo de concursos e cargos, consultar informações do edital e quantidade de questões disponíveis, responder à degustação gratuita de 5 questões por cargo e iniciar criação de conta. |
| **Candidato (`student`)** | Usuário autenticado (gratuito ou comprador) | Gerenciar dados básicos da conta, consultar histórico de pedidos e validade dos acessos, comprar preparatórios por cargo, estudar nos cargos com acesso ativo (ou cortesia), realizar simulados, consultar painel de desempenho e reportar erros em questões. |
| **Revisor de conteúdo (`reviewer`)** | Operador editorial interno | Acessar área administrativa restrita para revisar, aprovar, versionar, corrigir ou anular questões e tratar reportes de erro. *(Escopo exato de separação entre `reviewer` e `admin` parcialmente detalhado na fonte — ver Seção 19.)* |
| **Administrador (`admin`)** | Gestor completo da plataforma | Todas as capacidades editoriais, gestão de bancas, concursos, cargos, matrizes de edital, importação em lote de questões, montagem de simulados oficiais, consulta de pedidos/pagamentos, reconciliação de pagamentos pendentes, concessão de acesso cortesia, revogação/reembolso e prorrogação em lote de validade. |

---

## 6. Escopo do produto

Esta seção descreve a **visão completa do produto** conforme documentada em `docs/inputs/prd.md` (englobando a primeira entrega e as evoluções mapeadas em `v1.1` e `v2.0`):

1. **Catálogo público e descoberta:** páginas públicas de concursos municipais, estaduais e federais, cargos, disciplinas, pesos e transparência sobre o volume real de questões disponíveis, com degustação gratuita sem cadastro.
2. **Contas, controle de acesso e proteção contra compartilhamento:** cadastro/login (e-mail/senha na entrega inicial; login social na evolução), recuperação de acesso, controle de validade de acesso por cargo e limite de sessões simultâneas.
3. **Comercialização flexível:** venda individual por cargo via Pix na primeira entrega; posteriormente combos/passes de concurso, cupons de desconto para parceiros locais e pagamento por cartão de crédito.
4. **Acervo compartilhado e curado de questões:** questões desacopladas por disciplina, assunto, banca e escolaridade, com suporte a escopo municipal/exclusivo de cargo, textos-base compartilhados, imagens, múltiplos formatos de questão (múltipla escolha na primeira entrega; Certo/Errado e imagens em alternativas em evoluções), explicações comentadas, procedência transparente e versionamento com histórico.
5. **Experiência de estudo e simulados:** Modo Estudo com filtros (incluindo revisão de erros e, futuramente, favoritas, listas pessoais e provas anteriores específicas), Modo Simulado cronometrado com pesos do edital e retomada de tentativa, além de futuras evoluções de plano adaptativo, revisão espaçada, ranking, gamificação, notificações e modo offline.
6. **Acompanhamento de desempenho e qualidade participativa:** painel individual por disciplina/assunto com destaque de pontos fracos, histórico de simulados, reporte de erro em questões e, futuramente, avaliações dos compradores.
7. **Operação editorial e apoio de IA:** backoffice para gestão do catálogo, importação em lote, curadoria com aprovação humana, gestão de reportes, pedidos e acessos; IA aplicada inicialmente na preparação offline de rascunhos/explicações e, em fases futuras, em recursos interativos com cota e interface integrada ao painel administrativo.

---

## 7. Escopo da primeira entrega

A primeira entrega declarada na fonte (`docs/inputs/prd.md`, Seções 7 e 12 — bloco "MVP — Lançamento e Validação") contempla:

1. **Catálogo público e degustação gratuita (RF02):**
   - Páginas públicas de concursos e cargos com informações do edital (requisitos, disciplinas, quantidade de questões e pesos), contagem real de questões disponíveis na plataforma, preço (R$ 19,90) e regra de validade.
   - Experiência pública de degustação de **5 questões reais por cargo sem exigir cadastro**, com pontuação, explicação de amostra e chamada para desbloquear o preparatório completo.
   - Páginas públicas preparadas para indexação em buscadores e pré-visualização em compartilhamentos (WhatsApp e redes sociais).
2. **Conta de usuário e controle de sessões (RF01):**
   - Cadastro e login por e-mail e senha, logout, recuperação de senha por e-mail e edição básica de perfil.
   - Consulta ao histórico de pedidos e acessos ativos com data de validade.
   - Limite de 1 sessão ativa simultânea (configurável até 2), encerrando automaticamente a sessão mais antiga ao autenticar em novo dispositivo com aviso amigável.
3. **Venda individual por cargo via Pix e gestão de direitos de acesso (RF03 e Seção 5):**
   - Oferta exclusiva de preparatório individual por cargo por **R$ 19,90** em pagamento único via Pix (QR Code e Copia e Cola com validade de 30 minutos e reaproveitamento de cobrança pendente válida).
   - Registro passivo de parâmetros de origem de campanha (`utm_source`, `utm_medium`, `utm_campaign`) nos pedidos.
   - Confirmação confiável de pagamento (sem depender do retorno do navegador), liberação automática de acesso, notificação por e-mail e redirecionamento automático na tela de pagamento.
   - Bloqueio de compra duplicada para cargo com acesso já ativo.
   - Revogação automática de acesso em caso de reembolso ou contestação/estorno, além de mecanismo administrativo de reconciliação para pedidos pendentes.
   - Validade de acesso até 30 dias após a data da prova, com prazo mínimo garantido de 180 dias corridos e prorrogação em lote em caso de adiamento.
4. **Acervo de questões, vínculo, versionamento e compliance editorial (RF04 e Seção 6):**
   - Questões de múltipla escolha (4 ou 5 alternativas), texto formatado, texto-base compartilhado opcional e imagem opcional no enunciado.
   - Vínculo em duas camadas (automático por disciplina/assunto/escolaridade para questões gerais; explícito por concurso/cargo e exceções manuais de inclusão/exclusão).
   - Explicação estruturada armazenada previamente (comentário geral + justificativa de cada alternativa) e exibição clara da procedência (`Autoral`, `Autoral (revisada)` ou `Prova pública — Banca/Órgão/Ano`).
   - Versionamento em 3 níveis (edição cosmética com histórico; correção de gabarito com recálculo das respostas/notas afetadas; arquivamento com nova versão ou anulação para mudanças substanciais/desatualização).
   - Processo de preparação assistida por IA restrito à etapa interna/offline, com aprovação humana obrigatória sob 6 critérios objetivos antes de publicar qualquer questão.
5. **Estudo, simulados, desempenho e reporte de erro (RF05, RF06 e RF07):**
   - **Modo Estudo:** resolução de questões do cargo adquirido com filtros por disciplina, assunto e status (*todas*, *não respondidas*, *somente que errei*), retorno imediato com explicação completa, eliminação visual de alternativas e botão "Reportar erro".
   - **Modo Simulado (2 formatos):** Simulado Oficial do Cargo (seguindo distribuição de disciplinas, pesos e tempo do edital) e Simulado Rápido por Disciplina (quantidade selecionável, ex.: 10, 20 ou 30 questões, com cronômetro), com salvamento incremental para retomada, sigilo do gabarito até a conclusão e correção com pontuação simples e ponderada.
   - **Painel de desempenho individual:** totais de respondidas, acertos, erros e aproveitamento geral, por disciplina e por assunto, destacando os 3 assuntos mais fracos com atalho para treino, mais histórico de simulados com revisão do gabarito.
   - **Reporte de erro:** envio de alerta categorizado com comentário opcional em qualquer questão.
6. **Painel administrativo enxuto (RF08):**
   - Gestão de bancas, concursos (incluindo status e prorrogação em lote de acessos ao alterar data da prova), cargos e matriz de disciplinas/assuntos/pesos.
   - Importação em lote de questões com pré-visualização de erros gravando como rascunho, edição manual com imagem/texto-base, fila de aprovação editorial sob os 6 critérios, controles de versionamento/anulação e fila de reportes de erro.
   - Montagem e publicação de simulados oficiais por cargo.
   - Gestão de pedidos, pagamentos, UTMs, acessos ativos/expirados/revogados, reconciliação manual de pagamento pendente, concessão de acesso cortesia e revogação/registro de reembolso com trilha de auditoria.

*(Nota: a Seção 17 e a Seção 22 analisam a recomendação de fatiar esta primeira entrega em um subconjunto ainda menor para validação prática inicial, diferenciando primeira entrega completa e MVP mínimo recomendado.)*

---

## 8. Fora de escopo

Explicitamente fora do escopo da primeira entrega (`docs/inputs/prd.md`, Seções 4.1, 8 e 12):

- **Adiados para evolução v1.1 (pós-validação de 30 a 50 vendas):**
  - Combos, pacotes multi-cargo e passe geral de concurso.
  - Sistema de cupons de desconto e gestão de parceiros/afiliados.
  - Pagamento por cartão de crédito ou boleto.
  - Login social (ex.: conta Google).
  - Questões favoritas, listas pessoais de revisão e caderno de erros dedicado com marcação "dominada".
  - Filtro dedicado por prova anterior específica (caderno fechado de prova) e download de PDFs de provas/editais.
  - Questões no formato Certo/Errado e imagens dentro de cada alternativa.
  - Sistema de avaliações (estrelas e comentários) dos compradores dentro da plataforma.
- **Adiados para evolução v2.0 (escala):**
  - Tutor/professor com IA sob demanda interagindo diretamente com o aluno.
  - Plano de estudos adaptativo e revisão espaçada automática.
  - Ranking de candidatos e gamificação (ofensivas, metas diárias).
  - Funcionamento offline real (estudo sem conexão com a internet).
  - Interface de geração assistida por IA integrada dentro do painel administrativo.
  - Notificações automatizadas de engajamento (WhatsApp/e-mail de lembrete de estudo).
  - Expansão operacional imediata para outros municípios, concursos estaduais e federais antes da validação em Itaberaí – GO.
- **Fora do escopo por proibição legal/editorial:**
  - Reprodução integral de obras protegidas de terceiros (charges, tirinhas, crônicas, poemas, reportagens jornalísticas) sem autorização formal do titular.
  - Apresentação de questões autorais ou assistidas por IA como se fossem questões oficiais de provas anteriores.

---

## 9. Jornadas principais

### 9.1. Jornada do visitante até a compra e início do estudo (`docs/inputs/prd.md`, Seção 11)
1. O candidato acessa a página do concurso ou cargo de interesse (via busca orgânica, WhatsApp ou redes sociais, com eventual parâmetro UTM).
2. Consulta informações do edital, disciplinas, quantidade real de questões disponíveis na plataforma, preço (R$ 19,90) e regra de validade.
3. Clica em **"Testar 5 questões grátis"** sem necessidade de cadastro, responde às 5 questões demonstrativas e visualiza sua pontuação e explicações de amostra.
4. Clica em **"Desbloquear preparatório completo por R$ 19,90"**, cria conta rápida (nome, e-mail e senha) ou acessa conta existente.
5. Solicita o pagamento via Pix, visualiza o QR Code e o código Copia e Cola (válidos por 30 minutos) e realiza o pagamento no banco.
6. Após confirmação confiável do pagamento, o sistema libera automaticamente o acesso ao cargo, envia e-mail de confirmação e redireciona a tela para o ambiente de estudos.

### 9.2. Jornada de estudo diário e revisão de erros (`docs/inputs/prd.md`, RF05 e RF07)
1. O aluno com acesso ativo (pago ou cortesia) entra no ambiente do cargo e acessa o **Modo Estudo**.
2. Filtra por disciplina, assunto e status (*todas*, *não respondidas* ou *somente que errei*).
3. Lê enunciado (com eventual texto-base e imagem), pode riscar visualmente alternativas para eliminação e seleciona sua resposta.
4. Recebe imediatamente o resultado (acerto/erro), o gabarito e a explicação completa da alternativa correta e das incorretas.
5. Caso identifique inconsistência, aciona **"Reportar erro"** informando categoria e comentário opcional.
6. Consulta o painel de desempenho, visualiza os 3 assuntos com menor aproveitamento e aciona o atalho direto para reforçar esses temas.

### 9.3. Jornada de simulado cronometrado (`docs/inputs/prd.md`, RF06)
1. O aluno seleciona **Simulado Oficial do Cargo** ou **Simulado Rápido por Disciplina**.
2. Responde uma questão por vez, navegando livremente, marcando questões para revisão e acompanhando o cronômetro; se fechar o dispositivo, pode retomar a tentativa em andamento sem perder as respostas já salvas.
3. Durante toda a execução, não tem acesso ao gabarito nem às explicações.
4. Ao finalizar (ou encerrar o tempo), visualiza pontuação simples e ponderada, desempenho por disciplina e gabarito comentado completo, com registro permanente no histórico.

### 9.4. Jornada editorial e operacional (Admin/Revisor) (`docs/inputs/prd.md`, RF08 e Seções 5–6)
1. O administrador cadastra banca, concurso, cargos, matriz de disciplinas/assuntos/pesos e simulados oficiais.
2. Prepara lotes de questões (autorais/assistidas por IA com base na legislação vigente) fora da plataforma e realiza importação em lote no painel, validando erros antes de salvar como rascunho (`draft`).
3. O revisor/administrador valida cada questão nos 6 critérios de qualidade, preenche referência/auditoria editorial e publica (`published`), selecionando as 5 questões de degustação por cargo.
4. Quando alunos reportam erros, a equipe analisa a fila de reportes e aplica o nível adequado de versionamento (correção cosmética, correção de gabarito com recálculo ou arquivamento/anulação).
5. Na operação comercial/suporte, o administrador consulta pedidos e acessos, pode conceder acesso cortesia, reconsultar pagamentos pendentes, prorrogar acessos em lote se a data da prova mudar ou registrar reembolsos/revogações.

---

## 10. Regras de negócio de alto nível

- **RN01 — Preço e unidade comercial da primeira entrega:** cada preparatório é comercializado individualmente por cargo pelo pagamento único de R$ 19,90 via Pix; compras de múltiplos cargos na mesma conta geram acessos independentes e acumulativos (`docs/inputs/prd.md`, Seção 4.1).
- **RN02 — Prevenção de compra e cobrança duplicadas:** usuários com acesso ativo a um cargo não podem comprá-lo novamente; se houver cobrança Pix pendente dentro da janela de 30 minutos para o mesmo usuário e cargo, ela deve ser reaproveitada em vez de gerar nova cobrança (`docs/inputs/prd.md`, Seções 4.1 e 5.1).
- **RN03 — Confirmação confiável de pagamento:** o acesso pago jamais é liberado com base apenas no retorno do navegador; exige confirmação confiável da transação aprovada com valor e pedido correspondentes, garantindo processamento único de eventos repetidos e oferecendo reconciliação administrativa em caso de falha de notificação (`docs/inputs/prd.md`, Seção 5.2).
- **RN04 — Validade e prorrogação de acesso:** o acesso pago vigora até 30 dias após a data oficial da prova do concurso, garantido sempre o mínimo de 180 dias corridos a partir da confirmação do pagamento (prevalecendo a data mais distante); em caso de adiamento/suspensão da prova, a atualização da data no concurso permite prorrogar em lote os acessos vinculados (`docs/inputs/prd.md`, Seção 5.3).
- **RN05 — Reembolso (CDC Art. 49) e revogação:** direito de arrependimento garantido por 7 dias corridos após a confirmação da compra; estornos, reembolsos ou contestações revogam imediatamente o direito de acesso preservando o histórico transacional/fiscal; revogações administrativas por abuso exigem justificativa auditada (`docs/inputs/prd.md`, Seção 5.4).
- **RN06 — Acesso cortesia:** administradores podem conceder acesso gratuito (cortesia) a cargos específicos para usuários determinados, com registro em auditoria (`docs/inputs/prd.md`, RF08).
- **RN07 — Controle de compartilhamento de conta:** cada conta possui limite de 1 sessão ativa simultânea (configurável até 2); novo login acima do limite encerra automaticamente a sessão mais antiga com aviso amigável (`docs/inputs/prd.md`, RF01).
- **RN08 — Sigilo do gabarito:** em nenhuma hipótese a resposta correta ou as explicações podem ficar acessíveis ao usuário antes do envio da resposta (Modo Estudo) ou da finalização da tentativa (Modo Simulado) (`docs/inputs/prd.md`, RF06 e RNF03).
- **RN09 — Vínculo de questões em duas camadas:** questões gerais vinculam-se automaticamente aos cargos compatíveis via disciplina, assunto e escolaridade; questões municipais vinculam-se ao concurso, questões específicas vinculam-se ao cargo e exceções manuais de inclusão/exclusão sobrepõem a regra automática (`docs/inputs/prd.md`, Seção 6.1).
- **RN10 — Versionamento em 3 níveis:** (1) alterações cosméticas mantêm histórico sem alterar notas passadas; (2) correções de gabarito salvam histórico e recalculam acertos e notas das tentativas afetadas com aviso de gabarito revisado; (3) mudanças substanciais em questões já respondidas arquivam a versão antiga e criam nova versão, enquanto questões inválidas/desatualizadas são anuladas e removidas de novos treinos/simulados, recebendo selo "Anulada" no histórico (`docs/inputs/prd.md`, Seção 6.2).
- **RN11 — Governança editorial e de IA:** questões produzidas com auxílio de IA nascem sempre como rascunho (`draft`) e só podem ser publicadas após validação humana de todos os 6 critérios (aderência ao edital/escolaridade, fundamentação legal vigente conferida na fonte oficial, unicidade do gabarito, explicação pedagógica da correta e de todas as incorretas, conformidade autoral/origem `ia_revisada` e registro de revisor/data/referência) (`docs/inputs/prd.md`, Seção 6.3).
- **RN12 — Procedência e compliance autoral:** priorizar questões autorais e `ia_revisada` baseadas em legislação pública oficial e textos próprios/domínio público; proibir cópia integral de obras protegidas de terceiros (tirinhas, charges, crônicas, poemas, reportagens) sem autorização formal; exibir claramente a origem da questão ao aluno; disponibilizar retirada (takedown) em até 24 horas para conteúdo contestado (`docs/inputs/prd.md`, Seção 5.5).
- **RN13 — Preservação de histórico de tentativas:** resultados de tentativas anteriores nunca são sobrescritos por novas tentativas do candidato (`docs/inputs/prd.md`, RF06 e RF07).

---

## 11. Requisitos não funcionais de produto

Traduzidos em termos observáveis de produto e negócio (sem imposição de arquitetura), conforme `docs/inputs/prd.md` (Seção 8):

- **Usabilidade e responsividade móvel:** operação plena em smartphones Android e iOS a partir de largura de 360px, com opção de adicionar à tela inicial do celular; funcionamento offline não é exigido na primeira entrega.
- **Rapidez percebida em rede móvel:** carregamento rápido das páginas públicas e de estudo em conexões 4G (referência da fonte: LCP inferior a 2,5 segundos e resposta de interação inferior a 200 ms) e consumo moderado de dados móveis na exibição de imagens.
- **Segurança percebida e proteção de acesso:** conteúdo pago inacessível a usuários sem acesso ativo por qualquer caminho; proteção de credenciais; sigilo do gabarito durante resolução; proteção contra uso abusivo/extração automatizada de questões; rastreabilidade (auditoria) das ações administrativas sensíveis.
- **Confiabilidade e continuidade:** preservação confiável dos dados de usuários, compras, acessos e histórico de respostas com política de cópias de segurança e recuperação, monitoramento de disponibilidade da plataforma e recuperação segura de tentativas de simulado interrompidas.
- **Descoberta orgânica e compartilhamento:** páginas públicas de concursos e cargos encontraveis em mecanismos de busca e com prévia visual limpa (título, descrição e imagem) ao compartilhar links em mensageiros e redes sociais.
- **Conformidade legal (LGPD e CDC):** disponibilização clara de Política de Privacidade, Termos de Uso, Política de Reembolso (7 dias) e canal de retirada autoral antes da compra; coleta mínima de dados pessoais; mecanismo para solicitação de exclusão ou anonimização de conta preservando apenas registros fiscais/transacionais exigidos por lei.

---

## 12. Indicadores de sucesso

Metas declaradas para os primeiros 90 dias da Fase 1 em Itaberaí – GO (`docs/inputs/prd.md`, Seção 2.2):

| Indicador | Definição | Meta inicial (90 dias) |
|---|---|---|
| Primeiras vendas | Total de pedidos Pix confirmados | 50 vendas |
| Validação comercial | Quantidade de compradores únicos | 100 compradores |
| Taxa de degustação | Visitantes da página do cargo que iniciam as 5 questões grátis | ≥ 25% |
| Conversão geral | Visitantes únicos da página do cargo que concluem compra paga | ≥ 2,5% |
| Conversão pós-degustação | Visitantes que concluem as 5 questões grátis e realizam compra paga | ≥ 8% |
| Engajamento inicial | Média de questões respondidas por comprador nos primeiros 7 dias | ≥ 40 questões |
| Retenção D7 | Compradores que retornam para estudar em até 7 dias após a compra | ≥ 30% |
| Qualidade do banco | Percentual do acervo sinalizado com erro confirmado | < 2% do acervo |

*Indicadores de acompanhamento operacional adicionais previstos implicitamente na fonte (sem meta numérica definida):* vendas por origem UTM, taxa de Pix expirado vs. pago, taxa de reembolso e fila de reportes abertos vs. resolvidos. *Nota:* metas de receita líquida, taxa de conclusão de simulados e satisfação/NPS constam como `Não informado nas fontes` na v3.0 (impacto: menor visibilidade sobre qualidade percebida e funil de simulados até definição humana).

---

## 13. Premissas

- **P01:** Candidatos de concursos municipais em Goiás aceitam pagar R$ 19,90 em pagamento único via Pix por um preparatório focado no cargo, sem mensalidade (`docs/inputs/prd.md`, Seções 1 e 4).
- **P02:** A oferta de questões comentadas de Legislação Municipal e Conhecimentos Locais constitui diferencial relevante frente a grandes plataformas nacionais (`docs/inputs/prd.md`, Seção 1.3).
- **P03:** A equipe conseguirá produzir, revisar e publicar um volume suficiente de questões autorais/assistidas por IA de qualidade antes da prova de Itaberaí – GO (`docs/inputs/prd.md`, Seções 6.3 e 13).
- **P04:** Existe uma infraestrutura já disponível do proprietário do projeto e intenção de operar com custo fixo adicional próximo de zero na fase de validação (`docs/inputs/prd.md`, Seção 2.1 — detalhes técnicos a validar no Plano Técnico).
- **P05:** A maior parte das disciplinas gerais (Português, Matemática, Informática) poderá ser reaproveitada em futuros concursos municipais de Goiás (`docs/inputs/prd.md`, Seção 12).
- **P06 (`briefing fornecido na sessão` — sujeita a validação):** O concurso de Itaberaí – GO inicia em fase de pré-edital (com banca provável) e contará com primeiros usuários reais em acesso cortesia para testar usabilidade e conteúdo antes da abertura ampla de vendas.

---

## 14. Riscos de negócio e produto

Consolidados a partir de `docs/inputs/prd.md` (Seção 14) e da análise das fontes:

| Risco | Impacto | Mitigação de produto/negócio prevista na fonte |
|---|---|---|
| Excesso de escopo atrasar o lançamento frente ao calendário do concurso | Alto | Travar primeira entrega em cargo individual (R$ 19,90), Pix único, 2 formatos de simulado e IA fora do runtime do aluno; avaliar fatiamento incremental (ver Seções 17 e 22). |
| Adiamento ou suspensão do concurso de Itaberaí – GO | Médio/Alto | Validade vinculada à prova (mínimo de 180 dias) com prorrogação em lote e comunicação transparente na página do cargo. |
| Alucinação ou erro jurídico em questões de legislação municipal | Alto | Fundamentação obrigatória no texto vigente da lei, revisão humana nos 6 critérios antes da publicação e botão "Reportar erro". |
| Correção de gabarito distorcer histórico e confiança do candidato | Médio | Histórico de versões de questões, recálculo de acertos/notas impactados e aviso visível de "Gabarito revisado". |
| Passivo de direitos autorais por uso indevido de provas ou textos de terceiros | Alto | Base prioritariamente autoral/`ia_revisada` sobre legislação pública e textos livres, proibição de obras protegidas de terceiros e canal de retirada em até 24h. |
| Falha, duplicidade ou fraude na confirmação de pagamentos Pix | Alto | Confirmação confiável independente do navegador, prevenção de cobranças duplicadas, reconciliação administrativa e revogação automática em estornos. |
| Compartilhamento indevido de contas em grupos locais | Médio/Alto | Limite de sessões simultâneas por conta e políticas de proteção contra extração abusiva. |
| Vazamento de gabarito comprometer a credibilidade dos simulados | Médio | Sigilo estrito do gabarito e das explicações até a resposta ou conclusão do simulado. |
| Baixa conversão ou baixa percepção de valor (especialmente se o banco iniciar pequeno) | Alto | Degustação gratuita de 5 questões sem login e transparência da quantidade real de questões por disciplina antes da compra. |
| Incerteza sobre banca/edital oficial em lançamento pré-edital *(identificado pelo `briefing fornecido na sessão`)* | Médio/Alto | Sinalizar explicitamente o caráter pré-edital na vitrine, manter banca e matriz de disciplinas editáveis e atualizar conteúdo após publicação do edital oficial. |

---

## 15. Dependências de negócio

- **D01 — Edital oficial ou definição de referência pré-edital de Itaberaí – GO:** obtenção do edital oficial (e retificações) ou definição formal de cargos, banca provável, disciplinas e pesos para início em pré-edital.
- **D02 — Legislação municipal atualizada e fontes locais:** acesso ao texto vigente da Lei Orgânica de Itaberaí, Estatuto dos Servidores, demais leis cobradas e referências confiáveis de História e Geografia do município.
- **D03 — Capacidade editorial e de revisão humana:** disponibilidade de pessoa(s) responsável(is) por revisar e aprovar os lotes iniciais de questões sob os 6 critérios de qualidade antes de liberar aos usuários.
- **D04 — Conta comercial ativa em provedor de pagamento Pix:** habilitação da conta recebedora para processar cobranças Pix, notificações de confirmação e eventuais estornos/reembolsos.
- **D05 — Documentos jurídicos publicados:** redação e publicação de Termos de Uso, Política de Privacidade (LGPD), Política de Reembolso (CDC Art. 49) e canal de contato para suporte e Notice & Takedown.
- **D06 — Canais de divulgação regional:** preparação de canais de aquisição (grupos locais, redes sociais, busca orgânica) quando o produto entrar em venda aberta.
- **D07 — Enquadramento fiscal/tributário:** `Não informado nas fontes` (impacto: necessidade de definir antes de escalar vendas se a operação ocorrerá sob CPF, MEI ou ME e qual será a política de emissão de recibo/NFS-e).

---

## 16. Entregáveis esperados

Para a primeira entrega de produto:

1. **Vitrine pública e degustação:** páginas públicas de concursos e cargos (com resumo do edital, contagem de questões, preço e validade) e fluxo interativo de 5 questões grátis sem login.
2. **Área autenticada do candidato:** cadastro, login, recuperação de senha, perfil, histórico de pedidos/acessos e controle de sessões simultâneas.
3. **Fluxo comercial Pix e gestão de direitos de acesso:** geração/reaproveitamento de Pix de R$ 19,90 por cargo, liberação automática pós-confirmação, e-mail de confirmação, bloqueio de acesso não pago e revogação em reembolso/estorno.
4. **Ambiente de estudos do cargo:** Modo Estudo (filtros por disciplina, assunto e erros + feedback imediato), Modo Simulado (Oficial do Cargo com pesos e Rápido por Disciplina, com retomada e sigilo de gabarito), painel de desempenho individual (com 3 pontos fracos e histórico) e reporte de erro.
5. **Painel administrativo e processo editorial:** gestão de bancas, concursos, cargos, matriz de edital, importação em lote de questões em rascunho, fluxo de aprovação humana nos 6 critérios, versionamento em 3 níveis, fila de reportes, simulados oficiais, pedidos/reconciliação, acessos cortesia e prorrogação em lote.
6. **Acervo inicial validado para Itaberaí – GO:** questões revisadas (incluindo Legislação Municipal/Conhecimentos Locais e 5 questões de degustação por cargo prioritário) e documentos legais (Privacidade, Termos, Reembolso e Takedown) publicados.

---

## 17. Priorização incremental

Diferenciando claramente a **primeira entrega declarada** (`docs/inputs/prd.md`, Seção 12) de um **fatiamento incremental recomendado** (sujeito à validação humana) para reduzir risco e colocar usuários reais estudando antes de concluir toda a operação comercial:

- **Marco 1A — Estudo e Validação Prática (MVP mínimo recomendado — *não aprovado ainda*):**
  - Autenticação básica (e-mail/senha + recuperação), liberação administrativa de **acesso cortesia**, cadastro de concurso/cargo (suportando estado pré-edital), importação/aprovação básica de questões, **Modo Estudo** (com filtro de erros e explicações), **Modo Simulado** básico e painel de desempenho.
  - *Objetivo:* permitir testes reais imediatos com primeiros candidatos em acesso cortesia, validando usabilidade no celular e qualidade das questões antes de investir no fluxo financeiro completo.
- **Marco 1B — Comercialização Aberta (completa a Primeira Entrega da fonte):**
  - Páginas públicas com SEO/compartilhamento social, degustação de 5 questões sem login, checkout Pix de R$ 19,90 com confirmação confiável, reconciliação administrativa, reembolso/revogação automática, controle de sessões simultâneas, reporte de erros estruturado, prorrogação em lote e versionamento completo em 3 níveis com recálculo de gabarito.
  - *Objetivo:* habilitar vendas abertas e medição completa dos KPIs de conversão de Itaberaí – GO.
- **Marco 2 — Evolução v1.1 (após validação de 30 a 50 vendas):**
  - Combos/passes de concurso, cupons para parceiros locais, pagamento com cartão de crédito, login social, favoritas/listas pessoais, caderno de erros dedicado, filtro por prova anterior específica, Certo/Errado, imagens em alternativas e avaliações dos compradores.
- **Marco 3 — Escala v2.0:**
  - Expansão para demais municípios de Goiás (reaproveitando acervo geral), recursos de IA voltados ao aluno com controle de cota, plano adaptativo, revisão espaçada, ranking, gamificação, notificações e eventual modo offline.

---

## 18. Critérios gerais de aceite e homologação

A primeira entrega será considerada apta para homologação comercial quando todos os critérios verificáveis abaixo forem atendidos:

1. **Catálogo e degustação sem atrito:** um visitante não autenticado acessa a página pública de um concurso e de um cargo (exibindo resumo do edital, contagem real de questões por disciplina, preço R$ 19,90 e regra de validade), visualiza prévia adequada ao compartilhar o link e conclui as **5 questões gratuitas** vendo pontuação e explicações de amostra.
2. **Conta e limite de sessões:** um candidato cria conta por e-mail/senha, realiza recuperação de senha por e-mail e, ao autenticar em um novo dispositivo acima do limite configurado, a sessão anterior é encerrada automaticamente com aviso claro.
3. **Compra Pix e liberação confiável:** um candidato sem acesso ativo gera cobrança Pix de R$ 19,90 (reaproveitando cobrança pendente dentro de 30 minutos sem duplicar), efetua o pagamento e recebe liberação automática do cargo + e-mail de confirmação somente após confirmação confiável do pagamento; tentativas de comprar o mesmo cargo com acesso ativo são bloqueadas.
4. **Reconciliação e revogação:** o administrador consegue confirmar um pedido pendente via ação de reconciliação caso a notificação falhe; ao ocorrer reembolso ou estorno, o acesso do usuário ao cargo é revogado imediatamente com registro em auditoria, mantendo o histórico do pedido.
5. **Proteção de acesso e sigilo de gabarito:** usuário sem acesso ativo (pago ou cortesia) é impedido de acessar conteúdo protegido por qualquer rota; durante o Modo Simulado e antes do envio da resposta no Modo Estudo, gabarito e explicações permanecem inacessíveis ao usuário.
6. **Prática de estudo e simulados:** aluno com acesso ativo filtra e resolve questões no Modo Estudo (incluindo filtro *"somente que errei"*) com retorno imediato; inicia, interrompe, retoma e conclui tanto o Simulado Oficial do Cargo (com cálculo correto de pontuação simples e ponderada pelos pesos) quanto o Simulado Rápido por Disciplina; e visualiza aproveitamento geral, por disciplina, por assunto (com 3 pontos mais fracos) e histórico de simulados.
7. **Formatação e experiência móvel:** enunciados com texto formatado, texto-base compartilhado e imagens exibem-se de forma legível e utilizável em telas móveis a partir de 360px.
8. **Qualidade, reportes e versionamento:** aluno reporta erro em uma questão; a equipe editorial visualiza o reporte, aplica correção cosmética (preservando notas), correção de gabarito (recalculando acertos/notas impactados com aviso visível) ou arquivamento/anulação (removendo de novos treinos/simulados e sinalizando no histórico).
9. **Operação editorial e prorrogação:** administrador importa lote de questões com pré-visualização de erros como rascunho, publica apenas após validação dos 6 critérios com registro de revisor/data/origem, concede acesso cortesia e prorroga acessos em lote ao alterar a data da prova do concurso.
10. **Conformidade legal visível:** Política de Privacidade, Termos de Uso, Política de Reembolso (7 dias) e canal de Notice & Takedown estão acessíveis antes da compra, e existe fluxo funcional para solicitação de exclusão/anonimização de conta.

---

## 19. Pontos para validação humana

### 19.1. Conflitos identificados
- **CONF-01 — Lançamento com edital oficial vs. pré-edital:** `docs/inputs/prd.md` (Seção 13, passo 1) pressupõe *"obter o edital oficial (e retificações) e confirmar banca, cargos prioritários, disciplinas, nº de questões e pesos"* antes do lançamento; já o `briefing fornecido na sessão` informa que o edital de Itaberaí – GO ainda não foi publicado e sugere iniciar em modo pré-edital com banca provável. **Ação necessária:** confirmar se a primeira entrega deve prever formalmente o estado `pré-edital` com aviso na vitrine e quais cargos serão priorizados nesse modo.

### 19.2. Ambiguidades
- **AMB-01 — Cálculo de pontuação para questões anuladas:** `docs/inputs/prd.md` (Seção 6.2) define que questões anuladas recebem selo *"Anulada"* nas tentativas antigas, mas não especifica se a questão anulada passa a contar ponto para todos os candidatos (padrão de concursos) ou é excluída do denominador da média/nota.
- **AMB-02 — Escopo exato do perfil `reviewer`:** a fonte diferencia `reviewer` e `admin` (RF01 e RF08), mas não delimita exatamente quais ações do painel administrativo ficam bloqueadas para `reviewer` (ex.: se pode importar lotes de questões ou apenas revisar/aprovar questões e tratar reportes).
- **AMB-03 — Contagem de "Somente que errei" após acertar posteriormente:** no Modo Estudo (RF05), não está especificado se uma questão respondida incorretamente no passado e acertada depois deixa automaticamente de aparecer no filtro *"somente que errei"* ou se o critério considera apenas a última resposta.
- **AMB-04 — Degustação gratuita e persistência:** não está definido se as 5 questões respondidas na degustação sem login devem ser migradas para o histórico do candidato após a criação da conta/compra ou descartadas.
- **AMB-05 — Regra de compatibilidade de escolaridade no vínculo automático:** `docs/inputs/prd.md` (Seção 6.1) menciona nível de escolaridade *"compatível"* com o cargo, sem explicitar se compatibilidade significa correspondência exata (ex.: apenas `médio` para cargo `médio`) ou hierárquica (ex.: `fundamental` + `médio` para cargo `médio`).

### 19.3. Lacunas (`Não informado nas fontes`)
- **LAC-01 — Volume mínimo de questões por cargo para abertura comercial:** `Não informado nas fontes`. *Impacto:* risco de abrir vendas com banco insuficiente em alguma disciplina, gerando frustração e pedidos de reembolso.
- **LAC-02 — Lista nominal de cargos prioritários de Itaberaí – GO:** `Não informado nas fontes` (a fonte cita apenas exemplos ilustrativos como Técnico de Enfermagem e Professor). *Impacto:* impede dimensionar o esforço editorial inicial.
- **LAC-03 — Prazo/SLA de atendimento humano para reembolso (CDC 7 dias) e suporte:** `Não informado nas fontes` (apenas o prazo de 24h para Notice & Takedown foi citado). *Impacto:* risco operacional/jurídico no atendimento pós-venda.
- **LAC-04 — Enquadramento fiscal e emissão de comprovante/NFS-e:** `Não informado nas fontes`. *Impacto:* necessidade de definição comercial/contábil antes de escalar vendas.
- **LAC-05 — Retenção e anonimização de dados na exclusão de conta:** `Não informado nas fontes` quais dados de respostas/estatísticas agregadas permanecem anonimizados e qual o prazo máximo de atendimento da solicitação LGPD.
- **LAC-06 — Política de suspensão de conta por compartilhamento abusivo:** `Não informado nas fontes` qual critério caracteriza uso abusivo (ex.: número de trocas de dispositivo em determinado período) e se há aviso prévio antes da suspensão.

### 19.4. Hipóteses
- **HIP-01:** O preço único de R$ 19,90 via Pix maximiza a taxa de validação inicial em concursos municipais de Goiás frente a tickets maiores ou assinatura mensal.
- **HIP-02:** A degustação de 5 questões reais sem cadastro eleva significativamente a conversão (meta ≥ 8% pós-degustação).
- **HIP-03:** O foco em Legislação Municipal e Conhecimentos Locais cria diferenciação suficiente para converter candidatos sem competir diretamente em volume nacional de questões.
- **HIP-04:** O limite de 1 sessão simultânea inibe adequadamente o compartilhamento de credenciais sem gerar atrito excessivo para usuários legítimos que alternam entre celular e computador.

### 19.5. Perguntas abertas para decisão antes do Plano Técnico
1. O primeiro lançamento ocorrerá em **modo pré-edital** (com banca provável e aviso explícito na vitrine) ou apenas após a publicação do edital oficial de Itaberaí – GO?
2. Você aprova fatiar a primeira entrega em **Marco 1A (Estudo + Acesso Cortesia para testes reais)** seguido do **Marco 1B (Degustação + Pix R$ 19,90 + Versionamento completo)**, ou prefere manter todos os itens juntos na primeira entrega?
3. Em caso de **anulação de questão**, a pontuação de tentativas já concluídas deve atribuir ponto a todos os candidatos ou excluir a questão do cálculo?
4. No filtro **"somente que errei"**, uma questão deve sair do filtro assim que o aluno acertá-la na tentativa mais recente?
5. Qual é a regra exata de **compatibilidade de escolaridade** no vínculo automático (exata ou cumulativa) e qual o **volume mínimo de questões** desejado antes de abrir vendas de um cargo?
6. O perfil **`reviewer`** precisa existir já na primeira entrega ou apenas `student` e `admin` bastam inicialmente?
7. As preferências tecnológicas registradas em `docs/inputs/prd.md` (Seções 8, 9 e 10 — incluindo provedor Pix específico, hospedagem e banco) devem ser tratadas como **restrições obrigatórias** ou como **ponto de partida revisável** no Plano Técnico (`pda:architecture`)?

---

## 20. Decisões de produto

| ID | Decisão | Status | Origem |
|---|---|---|---|
| **DEC-PROD-01** | Iniciar comercialização exclusivamente com preparatório individual por cargo pelo preço único de R$ 19,90 via Pix (sem mensalidade, sem combos, sem cupons e sem cartão na primeira entrega). | Confirmada na fonte | `docs/inputs/prd.md` (Seção 4.1) |
| **DEC-PROD-02** | Oferecer degustação gratuita de 5 questões reais por cargo sem exigir cadastro prévio. | Confirmada na fonte | `docs/inputs/prd.md` (Seções 3.2, 4.2 e RF02) |
| **DEC-PROD-03** | Vincular validade do acesso pago a 30 dias após a data da prova, com prazo mínimo garantido de 180 dias corridos e prorrogação em lote em caso de adiamento. | Confirmada na fonte | `docs/inputs/prd.md` (Seção 5.3) |
| **DEC-PROD-04** | Adotar base prioritariamente autoral e `ia_revisada` modelada no estilo da banca sobre legislação pública e textos livres, proibindo reprodução integral de obras protegidas de terceiros e mantendo política de Notice & Takedown em 24h. | Confirmada na fonte | `docs/inputs/prd.md` (Seção 5.5) |
| **DEC-PROD-05** | Restringir o uso de IA na primeira entrega à etapa interna/offline de preparação de conteúdo, com aprovação humana obrigatória sob 6 critérios antes da publicação (custo marginal zero por aluno). | Confirmada na fonte | `docs/inputs/prd.md` (Seção 6.3) |
| **DEC-PROD-06** | Entregar Modo Estudo (com feedback imediato e filtro de erros) e Modo Simulado em 2 formatos (Oficial do Cargo com pesos e Rápido por Disciplina), adiando modo offline, favoritas/listas, provas anteriores dedicadas, Certo/Errado e avaliações para evoluções futuras. | Confirmada na fonte | `docs/inputs/prd.md` (RF05, RF06 e Seção 12) |
| **DEC-PROD-07** | Segregar todas as escolhas de arquitetura, stack, banco de dados e infraestrutura presentes em `docs/inputs/prd.md` para avaliação formal na etapa de Plano Técnico (`P-03`). | Decisão metodológica PDA | Contrato PDA P-01 |
| **DEC-PROD-08** | Operação inicial em modo pré-edital (banca provável) com validação prática prévia via acesso cortesia antes da venda aberta. | Pendente de validação formal | `briefing fornecido na sessão` |

---

## 21. Glossário

- **Acesso cortesia:** liberação gratuita de um preparatório de cargo concedida administrativamente, sem transação financeira.
- **Banca organizadora:** instituição responsável por elaborar e aplicar as provas de um concurso público.
- **Cargo / Preparatório:** posição prevista no edital de um concurso e seu respectivo ambiente de estudos, matriz de disciplinas, questões e simulados.
- **Degustação gratuita:** conjunto de 5 questões demonstrativas de um cargo acessíveis por visitantes sem cadastro.
- **Gate editorial (6 critérios):** verificação humana obrigatória antes de publicar qualquer questão produzida com apoio de inteligência artificial.
- **Matriz do edital:** conjunto de disciplinas, assuntos, quantidade de questões e pesos definidos para um cargo.
- **Modo Estudo:** modo de resolução livre de questões com filtros e retorno imediato de acerto/erro e explicações.
- **Modo Simulado:** modo cronometrado de resolução de prova com sigilo de gabarito até a finalização e cálculo de pontuação simples e ponderada.
- **Notice & Takedown:** procedimento para despublicação rápida (até 24h) de conteúdo mediante notificação fundamentada de titular de direitos autorais ou banca.
- **Pix Copia e Cola:** código textual de pagamento Pix gerado para colagem direta no aplicativo bancário do pagador.
- **Pré-edital:** período anterior à publicação oficial do edital do concurso, no qual o estudo se baseia em editais anteriores e na banca organizadora mais provável.
- **Reconciliação de pagamento:** verificação ativa realizada pela administração para confirmar um pagamento Pix pendente quando a notificação automática falha ou atrasa.
- **Texto-base compartilhado:** texto ou imagem única utilizada como referência comum para um bloco de questões.

---

## 22. Observação crítica sobre o escopo

Embora `docs/inputs/prd.md` já tenha realizado cortes relevantes em relação a visões anteriores (adiando combos, cupons, cartão, login social, favoritas, avaliações e IA ao vivo), **o escopo declarado para a primeira entrega (Seção 7) ainda apresenta amplitude operacional relevante para um produto em estágio inicial de validação**:

- Combina em uma única entrega: vitrine pública otimizada para buscadores, degustação anônima, fluxo financeiro Pix completo (com prevenção de duplicidade, confirmação dupla, reconciliação e revogação automática em estorno), controle de sessões simultâneas, vínculo de questões em duas camadas com exceções manuais, **versionamento de questões em 3 níveis com recálculo retroativo de notas**, simulados ponderados retomáveis, reporte de erros e painel administrativo completo com importador em lote e fila editorial de 6 critérios.
- **Risco identificado:** tentar entregar todo esse conjunto simultaneamente — especialmente o **versionamento com recálculo retroativo de tentativas** e o **fluxo comercial completo** — pode atrasar o momento em que os primeiros candidatos começam efetivamente a estudar e fornecer feedback real, sobretudo considerando o cenário de pré-edital apontado na sessão.
- **Recomendação explícita (sujeita à decisão humana):** adotar o fatiamento proposto na Seção 17 (**Marco 1A — Estudo e Acesso Cortesia** para validar usabilidade e banco de questões com usuários reais; **Marco 1B — Degustação + Venda Pix R$ 19,90 + Versionamento completo** para abertura comercial), e avaliar se o recálculo automático retroativo de notas (Nível 2 do versionamento) é estritamente necessário no dia 1 ou pode ser simplificado inicialmente.
- **Nota sobre conteúdo técnico na fonte:** `docs/inputs/prd.md` contém especificações técnicas detalhadas (stack, hospedagem, banco, autenticação técnica, modelo físico de tabelas e protocolos de webhook). Elas não foram incorporadas como requisitos de produto neste PRD canônico para preservar a separação entre *o quê* (produto) e *como* (arquitetura), devendo ser avaliadas criticamente na etapa de Plano Técnico (`pda:architecture`) à luz da simplicidade operacional desejada pelo proprietário do projeto.
