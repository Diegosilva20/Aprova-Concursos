# PRD — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Status:** Consolidado — candidato à revisão crítica (`P-02`) para liberação ao Plano Técnico
- **Versão:** 3.0 (PRD canônico PDA — consolidado sobre `docs/inputs/prd.md` v1.0 e `docs/inputs/PRD_DECISOES_V1.md` v1.0)
- **Data:** 2026-12-29
- **Finalidade:** Estabelecer o documento canônico de produto, escopo, jornadas, regras de negócio, riscos e critérios verificáveis de aceite do **Aprova Concursos**, consolidando fielmente a fonte original `docs/inputs/prd.md` (v1.0) e as decisões de negócio validadas pelo dono do produto em `docs/inputs/PRD_DECISOES_V1.md` (v1.0), sem impor decisões técnicas ou arquiteturais.
- **Histórico de atualização deste artefato:**
  - `v1.0` (2026-12-22): versão anterior baseada em `prd.md` v3.0 e briefing verbal (substituída em 2026-12-26 por `DEC-PROD-01`).
  - `v2.0` (2026-12-26): reemissão integral sobre `docs/inputs/prd.md` v1.0 (`dd28a45`), que evidenciou lacunas, ambiguidades e conflitos de fronteira do MVP e resultou em conclusão `bloqueado` na revisão crítica (`PRD_REVIEW.md` de 2026-12-26).
  - `v3.0` (2026-12-29): atualização completa incorporando as 26 decisões de negócio explicitamente aprovadas pelo dono do produto em `docs/inputs/PRD_DECISOES_V1.md` (`DEC-01` a `DEC-26`), resolvendo os 4 blocos bloqueantes (`PRD-RVW-001`, `PRD-RVW-002`, `PRD-RVW-005` e `PRD-RVW-008`), fortalecendo os critérios de aceite (`PRD-RVW-009`) e eliminando resíduos de vocabulário técnico (`PRD-RVW-007`).
- **Fontes usadas:**
  1. `docs/inputs/prd.md` — tipo: `fonte_negocio` (documento inicial de requisitos de produto); versão: `1.0`; data: não informada no arquivo (commit original de 2026-12-17); tamanho: `24.800 bytes`; SHA-256: `dc16d41dd328e0815d36b329720cd91389f94ea72b9844d1c2ca3a37ddb27aae`; autoridade: fonte primária de visão e requisitos base *(observação metodológica: as sugestões técnicas de arquitetura, stack, nomes de entidades e mecanismos de implementação das Seções 6/RF04, 7/RNF02-RNF03, 8, 9, 15 e 17 foram segregadas para avaliação exclusiva na etapa de Plano Técnico, conforme `DEC-26`)*.
  2. `docs/inputs/PRD_DECISOES_V1.md` — tipo: `fonte_negocio` (adendo versionado de decisões de produto); versão: `1.0`; data: `2026-12-29`; tamanho: `14.895 bytes`; SHA-256: `ee76b29c4e32b0dedad48c0fe78d451cb9058ed1ad1ca5ef4ab6bc46990f23f9`; autoridade: decisões explícitas do dono do produto que complementam e desambiguam `docs/inputs/prd.md` v1.0.
- **Fontes descartadas e motivo:**
  1. `docs/inputs/ARCHITECTURE_STANDARDS.md` — tipo: `tecnico_ou_gerado`; tamanho: `3.079 bytes`; SHA-256: `01249a9e94d2c15d0b8b3ed200530d0b0e0ffb599ceda9fe2f884311af0e4d5c`; descartada por ser template técnico inicial com placeholders (`a definir`/`TODO`), sem autoridade de produto.
- **Nível de confiança:** **Alto** para orientar o Plano Técnico — todas as regras estruturais de produto, escopo real da primeira entrega, ciclo de vida comercial, acervo, simulados, segurança de acesso e operação administrativa possuem evidência explícita nas duas fontes de negócio. Permanecem registradas na Seção 19 apenas dependências externas de lançamento e metas quantitativas a calibrar após a publicação do edital.
- **Condição para avançar à arquitetura:** Conclusão da revisão crítica do PRD (`P-02`) sem achados bloqueantes (`aprovado` ou `aprovado com ressalvas`).

---

## 1. Sumário executivo

O **Aprova Concursos** é uma plataforma web responsiva focada no uso em smartphones (com suporte básico à instalação na tela inicial e operação conectada à internet) dedicada à preparação para concursos públicos municipais de Goiás, tendo como primeiro produto o preparatório para o concurso da **Prefeitura de Itaberaí – GO** (`prd.md`, Cabeçalho e Seção 1.1; `PRD_DECISOES_V1.md`, `DEC-07`).

A plataforma organiza a navegação em três níveis (**Concursos → Cargos → Preparatórios**) sobre um **banco de questões desacoplado e compartilhável** entre cargos e futuros concursos, combinando maioria de questões de provas anteriores divulgadas publicamente pela banca organizadora (com explicações 100% próprias) e questões autorais ou assistidas por IA revisadas — com destaque editorial para **Legislação Municipal e Conhecimentos Locais** (`prd.md`, Seções 1.1 e 5; `PRD_DECISOES_V1.md`, `DEC-15` e `DEC-20`).

Comercialmente, adota modelo freemium com **catálogo público e demonstração gratuita de 5 questões por cargo sem exigir login** e venda individual por cargo em **pagamento único** (sem mensalidade obrigatória), via **Pix e Cartão de crédito**, com preço configurável por cargo no painel administrativo e valor padrão inicial de **R$ 19,90** em Itaberaí – GO (`prd.md`, Seções 2.2 e 4; `PRD_DECISOES_V1.md`, `DEC-06`, `DEC-09` e `DEC-10`). O produto suporta operação em modo **Pré-Edital** — voltado inicialmente à validação prática com testadores reais por meio de acesso cortesia ou antecipado — e expansão futura para outros municípios de Goiás, concursos estaduais e federais sem reestruturar a solução (`prd.md`, Seções 1.1 e 13; `PRD_DECISOES_V1.md`, `DEC-13`, `DEC-14` e `DEC-25`).

---

## 2. Contexto e problema

Conforme `docs/inputs/prd.md` (Seção 1.2), candidatos a concursos públicos municipais enfrentam lacunas mal atendidas pelos preparatórios tradicionais:

- Falta de materiais direcionados especificamente ao cargo pretendido no edital (incluindo conteúdos locais e legislação municipal).
- Dificuldade para reunir questões de provas anteriores compatíveis com o concurso e a banca organizadora.
- Necessidade de alternar entre várias plataformas distintas para praticar questões, fazer simulados e revisar erros.
- Falta de clareza sobre em quais disciplinas e assuntos apresentam menor aproveitamento.
- Dificuldade para identificar os assuntos mais recorrentes nas provas da banca.
- Alto custo de cursos preparatórios tradicionais, frequentemente atrelados a mensalidades recorrentes.

O Aprova Concursos propõe reunir prática direcionada, simulados fiéis ao edital, revisão estruturada e análise clara de desempenho em uma alternativa acessível, simples e pensada para quem estuda pelo celular (`prd.md`, Seções 1.2, 1.3 e 3).

---

## 3. Objetivo do produto

Entregar uma plataforma web responsiva, simples e focada no uso em smartphones que permita ao candidato de concursos públicos municipais (`prd.md`, Seções 1.3, 2.1, 3.2 e 18; `PRD_DECISOES_V1.md`, `DEC-01` a `DEC-26`):

- Explorar livremente concursos, cargos, disciplinas, pesos previstos e uma demonstração gratuita de 5 questões por cargo antes mesmo de criar conta.
- Adquirir acesso individual ao preparatório do cargo desejado em poucas etapas (via Pix ou Cartão de crédito) por valor acessível e sem assinatura recorrente.
- Estudar no **Modo Estudo livre** (questões avulsas com correção e explicação imediatas), realizar **Simulados cronometrados** (Completos com nota ponderada e Personalizados) e consolidar o aprendizado com **Revisão de questões** (favoritas, caderno de erradas e listas pessoais).
- Acompanhar seu desempenho individual por disciplina, assunto e histórico de simulados, recebendo indicações objetivas dos pontos que exigem revisão.
- Permitir à administração operar concursos, cargos, pesos, banco compartilhado de questões (com importação em lote e ciclo editorial), simulados, vendas, estornos, acessos de cortesia, qualidade de conteúdo e indicadores com o maior grau possível de reutilização entre novos municípios e bancas.

---

## 4. Objetivos de negócio

Com base em `docs/inputs/prd.md` (Seções 2.1, 2.2, 4.1 e 13) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-09`, `DEC-10`, `DEC-13`, `DEC-14` e `DEC-25`):

- Construir uma plataforma comercializável e validar o produto no concurso da **Prefeitura de Itaberaí – GO**, utilizando a fase **pré-edital** para validação prática de usabilidade e qualidade com testadores reais (como candidatas ao cargo de Professor) e a fase **pós-edital** para tracionar as vendas iniciais.
- Comercializar acessos individuais por cargo em pagamento único (sem mensalidade obrigatória), com preço configurável por cargo e valor padrão inicial de **R$ 19,90** em Itaberaí – GO, aceitando **Pix e Cartão de crédito**.
- Permitir que o mesmo candidato adquira múltiplos preparatórios (outros cargos ou outros concursos) na mesma conta.
- Ampliar a base de compradores por meio de divulgação digital/regional, páginas públicas otimizadas para busca e compartilhamento em mensageiros e redes sociais.
- Estruturar o produto com acervo desacoplado e banca organizadora independente por concurso para escalar em três fases: (1) validação em Itaberaí – GO, (2) expansão regional para outros municípios de Goiás e novas bancas, e (3) consolidação em concursos estaduais e federais.

---

## 5. Público-alvo e perfis

### 5.1. Público-alvo principal (`prd.md`, Seção 3)

Pessoas que pretendem prestar concursos públicos municipais (especialmente de prefeituras) e que:

- Procuram preparação focada em um cargo específico.
- Não desejam investir em cursos preparatórios caros ou mensalidades recorrentes.
- Estudam preferencialmente pelo celular.
- Precisam praticar questões, fazer simulados e revisar erros de forma prática.
- Possuem níveis variados de familiaridade com tecnologia, exigindo interface intuitiva, linguagem simples, carregamento rápido e poucas etapas até começar a estudar.

### 5.2. Perfis de usuário no MVP (`prd.md`, Seções 4.2, 4.3, RF01 e RF10; `PRD_DECISOES_V1.md`, `DEC-06`, `DEC-14`, `DEC-21` e `DEC-22`)

A primeira entrega contempla exatamente **dois perfis de conta** (`Candidato` e `Administrador`), além do acesso público de visitantes não autenticados; perfis administrativos intermediários (como Editor/Revisor ou Suporte) ficam para a Fase 2 (`DEC-22`).

| Perfil | Papel no produto | Principais capacidades |
|---|---|---|
| **Visitante (não autenticado)** | Interessado navegando pela vitrine pública | Visualizar página inicial, catálogo de concursos, cargos, informações do preparatório (disciplinas, pesos, quantidade de questões, preço e aviso de pré-edital quando aplicável), responder à demonstração gratuita de 5 questões por cargo (com gabarito e explicação imediatos, sem histórico) e criar conta. |
| **Candidato (autenticado — gratuito ou comprador)** | Usuário com conta verificada por e-mail | Gerenciar dados básicos, recuperar senha, solicitar exclusão/anonimização de conta (LGPD), comprar preparatórios (Pix ou Cartão), consultar histórico/recibos de compra e — para os cargos com acesso ativo (pago ou cortesia) — usar Modo Estudo livre, Simulados cronometrados, Revisão completa (favoritas, caderno de erradas e listas pessoais), painel de desempenho com recomendações por regras, reportar erros em questões e avaliar o preparatório. |
| **Administrador** | Gestor único da plataforma no MVP | Acessar área administrativa protegida para gerenciar concursos (incluindo banca e situação/datas), cargos (requisitos, disciplinas, pesos, preço, validade e volume mínimo para venda), banco compartilhado de questões (cadastro manual, importação em lote JSON/CSV, mídia, ciclo editorial de revisão/aprovação/anulação, origem e remoção rápida), simulados, vendas/estornos, concessão manual de acesso (cortesia/teste) e suspensão justificada de acessos, além de consultar indicadores comerciais, de uso e de qualidade. |

---

## 6. Escopo do produto

Esta seção descreve a **visão completa do produto** contemplando tanto o MVP quanto as evoluções planejadas (`prd.md`, Seções 1, 4, 5, 6, 11 e 13; `PRD_DECISOES_V1.md`, `DEC-01` a `DEC-26`):

1. **Vitrine pública, descoberta e demonstração gratuita:** catálogo público de concursos e cargos com dados oficiais verificados (incluindo disciplinas, pesos, preço e aviso de pré-edital quando aplicável), páginas preparadas para descoberta em buscadores e compartilhamento social, e demonstração gratuita de 5 questões por cargo sem login.
2. **Conta de candidato e segurança de acesso:** cadastro com verificação obrigatória de e-mail, login com limite de 1 sessão ativa simultânea, logout, recuperação de senha, edição de dados básicos, histórico/recibos de compras e exclusão/anonimização de conta pela LGPD.
3. **Modelo freemium, pagamentos e ciclo de vida de acesso:** compra individual por cargo via Pix ou Cartão de crédito, confirmação confiável originada do provedor, liberação automática restrita ao cargo, bloqueio de recompra ativa, validade vinculada à prova (30 dias após a prova com piso de 180 dias e prorrogação automática em adiamentos), política de pré-edital/retificação, reembolso CDC (7 dias) e revogação automática em estorno/chargeback.
4. **Acervo compartilhado e curadoria editorial:** banco de questões desacoplado e compartilhável entre cargos/concursos, suportando múltipla escolha (4 ou 5 alternativas), Certo/Errado, formatação básica, imagem no enunciado e texto-base compartilhado; identificação clara de origem (`oficial` pública da banca, `autoral` ou `IA validada`), destaque para Legislação Municipal/Conhecimentos Locais, ciclo editorial explícito (`Em revisão` → `Publicada`, `Rejeitada` ou `Anulada`), importação em lote (JSON/CSV no MVP; upload direto de PDF na Fase 2) e remoção rápida sob contestação autoral.
5. **Prática de estudo, simulados e revisão:** Modo Estudo livre (questões avulsas com feedback imediato), Simulado Completo (espelho do edital com nota ponderada), Simulado Personalizado (filtros configuráveis) e cadernos pré-montados/provas anteriores publicados pelo admin; execução sigilosa com cronômetro contínuo, auto-finalização e limite de 1 simulado ativo por cargo; módulo completo de revisão (favoritas, caderno de erradas, refazer questões e listas pessoais).
6. **Desempenho individual, qualidade e IA:** painel individual de desempenho (questões respondidas, acertos, erros, aproveitamento geral, por disciplina, por assunto, evolução no tempo e histórico imutável com avisos de gabarito atualizado/questão anulada), recomendações de revisão por regras no MVP, botão de reportar erro em questão e avaliação do preparatório (1 a 5 estrelas); IA nos bastidores para produção/revisão editorial no MVP e evoluções de IA ao vivo nas fases seguintes (Professor com IA, recomendações personalizadas avançadas e análise avançada do perfil da banca).
7. **Painel administrativo e indicadores:** gestão completa do catálogo, acervo, simulados, vendas/estornos, acessos manuais de cortesia/teste (separados do faturamento), suspensão justificada auditada e monitoramento de indicadores comerciais, de uso e de qualidade.
8. **Evoluções de engajamento e escala (Fases 2 e 3):** perfis administrativos intermediários (Editor/Revisor e Suporte), upload direto de PDF com extração assistida no painel, imagens nas alternativas, ranking de candidatos, gamificação, plano de estudos automático, notificações, aplicativo nativo (se a demanda justificar) e expansão para outros municípios de Goiás, concursos estaduais e federais.

---

## 7. Escopo da primeira entrega

Conforme `docs/inputs/prd.md` (Seções 11 e 16) e a matriz oficial fechada em `docs/inputs/PRD_DECISOES_V1.md` (`DEC-01` a `DEC-26`), a **primeira entrega comercial (MVP)** será construída em **entrega única completa** (`DEC-26`) para o concurso da **Prefeitura de Itaberaí – GO**, contemplando obrigatoriamente:

1. **Vitrine pública, descoberta e demonstração (`DEC-06`, `DEC-08`):** página inicial, catálogo público de concursos e cargos sem exigência de login (com disciplinas, pesos, preço, aviso legal de independência da banca e aviso explícito quando em modo Pré-Edital), páginas públicas preparadas para buscadores e prévia de compartilhamento social, e demonstração gratuita de **5 questões por cargo sem login** (com correção e explicação imediatas, sem histórico).
2. **Contas, verificação e segurança (`RF01`, `DEC-21`, `DEC-24`):** cadastro (nome, e-mail, senha) com **verificação obrigatória de e-mail**, login com **limite de 1 sessão ativa simultânea**, logout, recuperação de senha, edição de dados básicos, consulta ao histórico/recibos de compras e botão de **exclusão de conta LGPD com anonimização automática**.
3. **Compra, acesso e ciclo de vida comercial (`RF04`, `DEC-09` a `DEC-13`):** compra individual por cargo via **Pix e Cartão de crédito** (preço configurável por cargo, padrão R$ 19,90 em Itaberaí), confirmação confiável originada do provedor, liberação automática restrita ao cargo, **bloqueio de recompra** de cargo ativo, **validade padrão de 30 dias após a prova com piso mínimo de 180 dias** (acompanhando automaticamente adiamentos da prova), operação em **modo Pré-Edital** com regra de atualização/troca/reembolso, e **revogação automática de acesso em estorno ou chargeback** (com reembolso CDC 7 dias via suporte/admin).
4. **Acervo compartilhado e formatos de questão (`RF05`, `DEC-15`, `DEC-16`, `DEC-19`, `DEC-20`):** banco de questões desacoplado e compartilhável entre cargos e concursos, suportando múltipla escolha (4 ou 5 alternativas), Certo/Errado, formatação básica, imagem no enunciado e texto-base compartilhado; identificação explícita de origem (`oficial` pública da banca, `autoral` ou `IA validada`), gabarito validado e explicações 100% próprias.
5. **Estudo livre, simulados cronometrados e revisão completa (`RF06`, `RF08`, `DEC-01`, `DEC-02`, `DEC-03`, `DEC-17`, `DEC-18`):**
   - **Modo Estudo livre:** questões avulsas filtradas por disciplina/assunto com correção e explicação imediatas.
   - **Simulados cronometrados:** **Simulado Completo** (espelho do edital com nota ponderada por pesos das disciplinas + % de acertos), **Simulado Personalizado** (filtros de disciplina, assunto, quantidade, dificuldade e inclusão de já respondidas, com nota simples + %) e cadernos pré-montados/provas anteriores publicados pelo admin; execução uma questão por vez, navegação, marcação para revisão, salvamento contínuo, **gabarito 100% sigiloso durante a prova**, **cronômetro contínuo**, **auto-finalização ao zerar o tempo** e **limite de 1 simulado em andamento por cargo**.
   - **Revisão completa (RF08):** favoritas, Caderno de Erradas (consultar/refazer erradas), consulta de explicações e listas pessoais de revisão.
6. **Desempenho individual, recomendações por regras e qualidade (`RF07`, `DEC-04`, `DEC-05`, `DEC-19`):** painel de desempenho com questões respondidas, acertos, erros, aproveitamento geral, por disciplina, por assunto, evolução no tempo, histórico imutável de simulados (com aviso visual quando questão teve gabarito corrigido ou foi anulada), **recomendações de revisão baseadas em regras** (disciplinas/assuntos com menor aproveitamento), botão **"Reportar erro na questão"** (motivo + observação) e **avaliação do preparatório** (1 a 5 estrelas + comentário opcional).
7. **Painel administrativo e governança editorial (`RF10`, `DEC-14`, `DEC-22`, `DEC-23`, `DEC-25`):** área protegida exclusiva para o perfil `Administrador` cobrindo gestão de concursos, cargos (incluindo pesos e trava de volume mínimo configurável para venda — referência 100 questões válidas), disciplinas/assuntos, questões (cadastro manual, **importação em lote JSON/CSV** com validação, **ciclo editorial** `Em revisão` → `Publicada` / `Rejeitada` / `Anulada` com aprovação individual ou em lote, correção de gabarito e remoção rápida), simulados, vendas/estornos, **concessão manual de acesso cortesia/teste** (separado do faturamento), suspensão justificada de contas com auditoria, tratamento de questões reportadas/avaliações e painel de indicadores comerciais, de uso e de qualidade.
8. **Experiência móvel, suporte enxuto e conformidade legal (`RNF01`, `RNF06`, `DEC-07`, `DEC-20`, `DEC-24`):** web responsivo mobile-first (a partir de 360 pixels de largura) com instalação básica na tela inicial (sem modo offline), canais visíveis de suporte via WhatsApp e e-mail, Política de Privacidade, Termos de Uso, aviso legal de independência das bancas e canal de contestação/remoção rápida (24h–48h).

---

## 8. Fora de escopo

### 8.1. Explicitamente adiados para funcionalidades posteriores (Fases 2 e 3) (`prd.md`, Seções 11 e 13; `PRD_DECISOES_V1.md`, `DEC-04`, `DEC-07`, `DEC-16`, `DEC-22`, `DEC-23` e `DEC-24`)
- Professor com IA (tutoria interativa) e qualquer chamada de IA ao vivo voltada ao aluno.
- Recomendações personalizadas avançadas baseadas em IA e análise avançada do perfil da banca.
- Funcionamento offline real (estudo e simulados sem conexão à internet).
- Imagens dentro das alternativas das questões.
- Upload direto de arquivos PDF no painel administrativo com extração automática integrada.
- Perfis administrativos intermediários (`Editor/Revisor`, `Suporte`).
- Sistema interno de chamados/tickets de suporte.
- Integração programática de emissão automática de NFS-e no código da plataforma.
- Ranking de candidatos, gamificação, plano de estudos automático e notificações.
- Aplicativo nativo (apenas futuro, caso a demanda justifique).
- Expansão comercial para outros municípios de Goiás (Fase 2) e concursos estaduais/federais (Fase 3) antes da validação em Itaberaí – GO.

### 8.2. Fora de escopo por proibição explícita das fontes (`prd.md`, Seções 2.2, RF04, RF05 e RF09; `PRD_DECISOES_V1.md`, `DEC-20`)
- Modelo obrigatório de assinatura mensal recorrente.
- Apresentação de questões autorais ou assistidas por IA como se fossem questões oficiais de provas anteriores.
- Cópia de explicações, comentários ou apostilas de terceiros/outros cursinhos, bem como reprodução indevida de obras protegidas de terceiros (charges, tirinhas, textos literários/jornalísticos pagos sem autorização).
- Invenção pela IA de informações sobre provas oficiais ou publicação de questões geradas/importadas sem validação humana prévia.
- Liberação de conteúdo pago baseada exclusivamente no retorno do navegador à página pós-pagamento.

### 8.3. Itens não previstos nas fontes aprovadas
- Combos multi-cargo, cupons de desconto e programas de afiliados/parceiros não constam nas fontes vigentes (`prd.md` v1.0 e `PRD_DECISOES_V1.md` v1.0).

---

## 9. Jornadas principais

### 9.1. Jornada de descoberta pública, demonstração e compra (`prd.md`, Seção 10; `PRD_DECISOES_V1.md`, `DEC-06`, `DEC-09` a `DEC-13`, `DEC-21`)
1. O visitante acessa a plataforma sem precisar fazer login e navega pelos concursos disponíveis.
2. Seleciona o concurso de interesse (ex.: Prefeitura de Itaberaí – GO) e consulta os cargos disponíveis.
3. Seleciona um cargo e visualiza requisitos, disciplinas, pesos previstos, quantidade de questões, preço e eventual aviso de modo Pré-Edital.
4. Opcionalmente, testa a **demonstração gratuita de 5 questões** do cargo sem login, conferindo correção e explicação imediatas.
5. Ao decidir comprar, cria uma conta (com **verificação obrigatória de e-mail**) ou faz login em conta existente (desconectando automaticamente eventual sessão anterior).
6. Caso já possua acesso ativo ao cargo, o sistema bloqueia compra duplicada e direciona para o preparatório; caso contrário, conclui o pagamento via **Pix ou Cartão de crédito**.
7. Após confirmação confiável originada do provedor de pagamento, o sistema libera automaticamente o acesso ao cargo (com validade calculada conforme `RN05`), registra a transação em "Minhas Compras" e envia confirmação/recibo por e-mail.

### 9.2. Jornada de estudo livre, simulado cronometrado e revisão (`prd.md`, RF06–RF08; `PRD_DECISOES_V1.md`, `DEC-01` a `DEC-05`, `DEC-17` a `DEC-19`)
1. O candidato com acesso ativo (pago ou cortesia) acessa o ambiente do cargo adquirido.
2. Pode praticar no **Modo Estudo livre** (filtrando por disciplina e assunto, recebendo correção e explicação imediatamente), marcar favoritas, criar listas pessoais de revisão ou refazer questões no **Caderno de Erradas**.
3. Para simular a prova, inicia um **Simulado Completo** (espelho do edital), **Simulado Personalizado** ou caderno publicado pelo admin (respeitando o limite de 1 simulado em andamento por cargo).
4. Responde uma questão por vez com salvamento contínuo, navegação, marcação para revisão, progresso e cronômetro contínuo — mantendo gabarito e explicações 100% sigilosos durante a execução. Se sair e retornar dentro do prazo, retoma de onde parou; se o tempo zerar, o simulado finaliza automaticamente.
5. Ao finalizar, visualiza pontuação (ponderada no Simulado Completo; simples no Personalizado), acertos, erros, gabarito comentado e explicações; o resultado fica registrado de forma imutável no histórico (exibindo selo de aviso se alguma questão tiver gabarito corrigido ou for anulada posteriormente).
6. Acompanha sua evolução no painel de desempenho com recomendações objetivas de revisão (disciplinas e assuntos com menor aproveitamento), podendo reportar erro em qualquer questão e avaliar o preparatório (1 a 5 estrelas).

### 9.3. Jornada de operação administrativa e editorial (`prd.md`, RF10 e Seções 12 e 14; `PRD_DECISOES_V1.md`, `DEC-14`, `DEC-20`, `DEC-23` e `DEC-25`)
1. O administrador acessa a área administrativa protegida.
2. Cadastra e atualiza concursos (banca, situação, datas de edital e prova), cargos (requisitos, preço, validade, disciplinas, pesos e mínimo de questões para liberar venda) e assuntos.
3. Alimenta o banco compartilhado cadastrando questões manualmente ou **importando em lote (JSON/CSV)** (extraídos previamente de PDFs ou produzidos com apoio editorial de IA); todas as questões entram como **`Em revisão`** (invisíveis ao candidato).
4. Revisa enunciados, mídias (imagens no enunciado e textos-base), origem/créditos, gabarito e explicações 100% próprias, aprovando questões individualmente ou em lote para **`Publicada`** (ou marcando como `Rejeitada`/`Anulada`).
5. Cria e publica simulados, atende questões reportadas e solicitações de remoção rápida (24h–48h), acompanha vendas/estornos, concede **acessos manuais de cortesia/teste** (com motivo e validade, sem poluir o faturamento), suspende acessos em casos justificados auditados e acompanha indicadores comerciais, de uso e de qualidade.

### 9.4. Jornada de pós-venda, reembolso e privacidade (`prd.md`, RNF06; `PRD_DECISOES_V1.md`, `DEC-12` e `DEC-24`)
1. Para dúvidas, suporte ou pedido de reembolso dentro do prazo legal (CDC — 7 dias), o candidato aciona o canal de WhatsApp ou e-mail visível no rodapé e em "Minhas Compras".
2. Confirmado o estorno ou eventual chargeback pelo provedor de pagamento, o sistema revoga automaticamente o acesso ao cargo preservando o registro financeiro.
3. Para exercer exclusão de dados (LGPD), o candidato aciona o botão de exclusão nas configurações da conta, confirma a ação e tem seu acesso encerrado e dados pessoais anonimizados automaticamente, mantendo anonimizados os registros financeiros obrigatórios por lei.

---

## 10. Regras de negócio de alto nível

Todas as regras abaixo derivam diretamente de `docs/inputs/prd.md` e `docs/inputs/PRD_DECISOES_V1.md`:

- **RN01 — Comercialização individual por cargo sem mensalidade:** a venda ocorre individualmente por cargo com pagamento único via **Pix ou Cartão de crédito**, preço configurável por cargo (padrão inicial R$ 19,90 em Itaberaí – GO) e sem assinatura mensal obrigatória; cada compra libera exclusivamente o preparatório do cargo correspondente (`prd.md`, Seções 2.2, 4.1 e 4.2; `PRD_DECISOES_V1.md`, `DEC-09` e `DEC-10`).
- **RN02 — Múltiplos preparatórios e bloqueio de recompra ativa:** um mesmo usuário pode comprar diferentes preparatórios na mesma conta (com histórico completo), mas é impedido de iniciar nova compra de um cargo cujo acesso já esteja ativo — só podendo recomprar após expiração ou revogação (`prd.md`, Seções 2.2 e 4.2; `PRD_DECISOES_V1.md`, `DEC-12`).
- **RN03 — Acesso protegido por compra válida ou cortesia auditada:** visitantes acessam livremente o catálogo público e a demonstração de 5 questões por cargo sem login; conteúdos pagos do preparatório são restritos a contas verificadas com acesso ativo (compra confirmada ou cortesia manual registrada pelo administrador) e não expirado/suspenso (`prd.md`, Seção 4.3, RNF03 e Seção 16 item 6; `PRD_DECISOES_V1.md`, `DEC-06`, `DEC-14` e `DEC-21`).
- **RN04 — Confirmação confiável de pagamento e revogação em estorno/chargeback:** o acesso pago jamais pode ser liberado apenas pelo retorno do navegador à página pós-pagamento, exigindo confirmação confiável originada do provedor; inversamente, todo estorno (incluindo direito de arrependimento CDC em 7 dias) ou chargeback confirmado pelo provedor revoga automaticamente o acesso correspondente, preservando integralmente os registros financeiros (`prd.md`, RF04; `PRD_DECISOES_V1.md`, `DEC-12`).
- **RN05 — Validade vinculada ao calendário da prova e adiamentos:** a validade padrão do acesso é **até 30 dias após a data prevista da prova, com piso mínimo de 180 dias corridos a partir da compra** (configurável por cargo); caso a prova seja adiada ou suspensa, a validade dos acessos ativos acompanha automaticamente a nova data oficial (`prd.md`, Seção 4.3 e RF10; `PRD_DECISOES_V1.md`, `DEC-11`).
- **RN06 — Operação pré-edital, retificações e prontidão mínima de venda:** preparatórios podem ser comercializados em modo Pré-Edital desde que exibam aviso explícito de referência anterior e garantam atualização gratuita na publicação do edital oficial ou retificações (com direito a troca de cargo ou reembolso integral se o cargo for cancelado no edital definitivo); a liberação comercial de cada cargo respeita volume mínimo configurável de questões publicadas (referência inicial: 100 questões válidas cobrindo todas as disciplinas do cargo) (`prd.md`, RF03; `PRD_DECISOES_V1.md`, `DEC-13` e `DEC-25`).
- **RN07 — Independência de banca e acervo compartilhável:** a banca organizadora é atributo de cada concurso, e o banco de questões é desacoplado e compartilhável entre cargos e concursos (por disciplina, assunto, banca e escolaridade), com vínculo opcional a concurso/cargo específico para conhecimentos locais (`prd.md`, Seções 5, 12 e 15; `PRD_DECISOES_V1.md`, `DEC-15`).
- **RN08 — Origem transparente, direitos autorais e ciclo editorial:** toda questão publicada possui origem identificada (`oficial` de prova pública da banca com crédito de banca/órgão/cargo/ano, `autoral` ou `IA validada`), gabarito validado e explicação 100% própria; questões autorais ou assistidas por IA jamais podem ser apresentadas como oficiais; toda questão importada ou gerada entra em estado `Em revisão` (invisível ao candidato) até aprovação humana; obras protegidas de terceiros são evitadas e conteúdos contestados estão sujeitos a remoção rápida em 24h–48h (`prd.md`, RF05 e RF09; `PRD_DECISOES_V1.md`, `DEC-20` e `DEC-23`).
- **RN09 — Execução sigilosa de simulado, pesos do edital e histórico congelado:** durante simulados cronometrados, gabarito e explicações permanecem 100% sigilosos, o cronômetro é contínuo, o encerramento é automático ao zerar o tempo e o limite é de 1 simulado em andamento por cargo; o Simulado Completo aplica os pesos configurados das disciplinas do cargo; o histórico de tentativas jamais é sobrescrito — em caso de correção de gabarito ou anulação posterior, a nota histórica permanece congelada com aviso visual claro na revisão da tentativa antiga, enquanto novas tentativas já utilizam a versão corrigida e excluem questões anuladas (`prd.md`, RF06 e Seção 9; `PRD_DECISOES_V1.md`, `DEC-17`, `DEC-18` e `DEC-19`).
- **RN10 — Governança de inteligência artificial:** no MVP, a IA atua exclusivamente nos bastidores editoriais (sem custo variável por aluno), não podendo inventar dados sobre provas oficiais, devendo fundamentar explicações no conteúdo da disciplina, informar incerteza quando não houver segurança suficiente e ter toda questão submetida à validação humana antes da publicação (`prd.md`, RF09; `PRD_DECISOES_V1.md`, `DEC-04` e `DEC-23`).
- **RN11 — Proteção contra rateio de conta, verificação de e-mail e ações administrativas auditadas:** a conta exige verificação obrigatória de e-mail no cadastro e permite no máximo **1 sessão ativa simultânea** (novo login encerra a anterior); concessões manuais de cortesia (separadas das métricas financeiras) e suspensões justificadas (abuso recorrente, fraude ou violação dos Termos de Uso) exigem motivo e registro em auditoria (`prd.md`, RF01, RF10 e RNF03; `PRD_DECISOES_V1.md`, `DEC-14` e `DEC-21`).
- **RN12 — Privacidade, coleta mínima e exclusão automatizada (LGPD):** a plataforma coleta apenas os dados necessários, disponibiliza Política de Privacidade, Termos de Uso, aviso de independência da banca e informações de tratamento de dados, e oferece exclusão de conta com anonimização automática dos dados pessoais preservando de forma anonimizada os registros financeiros exigidos por lei (`prd.md`, RNF06; `PRD_DECISOES_V1.md`, `DEC-20` e `DEC-24`).

---

## 11. Requisitos não funcionais de produto

Descritos estritamente em termos observáveis de produto a partir de `docs/inputs/prd.md` (Seções 3.2 e 7) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-07`, `DEC-08`, `DEC-21`, `DEC-24` e `DEC-25`), sem impor arquitetura ou tecnologias:

- **Responsividade, experiência móvel e instalabilidade básica (RNF01, `DEC-07` e `DEC-25`):** operação plena em smartphones Android e iOS (a partir de **360 pixels de largura de tela**, sem quebra de layout ou rolagem horizontal indevida), tablets e computadores, com linguagem simples, botões confortáveis ao toque, poucas etapas até iniciar o estudo e suporte básico à instalação na tela inicial do celular; funcionamento estritamente conectado à internet (sem modo offline no MVP).
- **Descoberta orgânica e compartilhamento (`DEC-08`):** páginas públicas de concursos e cargos com endereços legíveis, títulos e descrições claros para buscadores e prévia enriquecida (título, resumo e imagem) ao compartilhar links em mensageiros e redes sociais.
- **Desempenho percebido (RNF02 e `DEC-25`):** carregamento principal rápido em conexão móvel 4G, paginação no acervo de questões e carregamento progressivo de conteúdos. *(Limites numéricos exatos de tempo de resposta por operação: `Não informado nas fontes`; impacto: deverão ser pactuados como orçamentos técnicos verificáveis no Plano Técnico e no Plano de Qualidade.)*
- **Segurança, controle de acesso e auditoria (RNF03, `DEC-14` e `DEC-21`):** proteção adequada das credenciais, verificação obrigatória de e-mail no cadastro, limite de 1 sessão ativa simultânea por usuário, controle de acesso restrito aos perfis `Candidato` e `Administrador`, proteção da área administrativa, validação confiável de pagamentos/estornos, sigilo rigoroso do gabarito durante simulados, bloqueio efetivo de conteúdo pago a não autorizados e trilha de auditoria para operações administrativas relevantes (cortesias, suspensões, correções/anulações de gabarito e remoções autorais).
- **Capacidade de crescimento e extensibilidade de negócio (RNF04):** suporte à inclusão contínua de novos concursos, cargos, bancas, questões e usuários, além da futura troca ou adição de provedores de pagamento e capacidades de IA sem redesenhar o negócio.
- **Disponibilidade, confiabilidade e cópias de segurança (RNF05 e `DEC-25`):** tratamento claro de erros nas operações principais, registro de ocorrências, monitoramento de falhas, **cópia de segurança (backup) automática diária** dos dados e recuperação confiável de simulados interrompidos dentro do prazo. *(Metas formais de disponibilidade contínua e tempo máximo de restauração: `Não informado nas fontes`; impacto: a definir no Plano Técnico de acordo com a hospedagem escolhida.)*
- **Conformidade legal — LGPD e CDC (RNF06, `DEC-12` e `DEC-24`):** conformidade com a LGPD (documentos legais acessíveis, coleta mínima e exclusão de conta com anonimização automática preservando registros financeiros obrigatórios) e respeito ao direito de arrependimento de 7 dias do Código de Defesa do Consumidor.

---

## 12. Indicadores de sucesso

### 12.1. Objetivos comerciais e de validação (`prd.md`, Seção 2.3; `PRD_DECISOES_V1.md`, `DEC-25`)

| Indicador | Objetivo inicial nas fontes | Janela / Observação sobre mensuração |
|---|---|---|
| Validação de experiência pré-edital | Testes reais com candidatas (ex.: cargo de Professor via cortesia/pré-edital) | Durante a fase pré-edital (`DEC-25`); meta numérica de testadores: `Não informado nas fontes` |
| Primeiras vendas | 50 acessos pagos | Avaliada após a publicação do edital oficial de Itaberaí – GO (`DEC-25`); prazo fixo em dias: `Não informado nas fontes` |
| Validação comercial | 100 compradores | Avaliada após a publicação do edital oficial de Itaberaí – GO (`DEC-25`); prazo fixo em dias: `Não informado nas fontes` |
| Conversão | Medir visitantes que compram | Meta numérica percentual: `Não informado nas fontes` (revisada após o primeiro lançamento) |
| Engajamento | Simulados iniciados por comprador | Meta numérica: `Não informado nas fontes` (revisada após o primeiro lançamento) |
| Retenção | Usuários que retornam para estudar | Meta numérica e janela: `Não informado nas fontes` (revisada após o primeiro lançamento) |
| Satisfação | Nota de avaliação dos candidatos (1 a 5 estrelas) | Meta numérica média: `Não informado nas fontes`; coleta coberta no MVP por `DEC-05` |

*Nota:* conforme `prd.md` (linha 82), as metas numéricas serão calibradas após o primeiro lançamento, e acessos manuais de cortesia (`DEC-14`) permanecem separados dos indicadores de vendas pagas e faturamento.

### 12.2. Indicadores operacionais no painel administrativo (`prd.md`, Seção 14; `PRD_DECISOES_V1.md`, `DEC-05` e `DEC-14`)

- **Comerciais:** total de usuários cadastrados, total de compradores pagos, quantidade de vendas pagas, faturamento bruto, ticket médio, conversão de visitantes em compradores, vendas por concurso, vendas por cargo e (em indicador separado) quantidade de acessos manuais de cortesia/teste.
- **Utilização:** simulados iniciados, simulados finalizados, questões respondidas (Modo Estudo e Simulados), média de acertos, usuários ativos e frequência de utilização.
- **Qualidade:** questões reportadas por erro (com fila de tratamento), questões com gabarito corrigido/anulado, avaliações dos usuários (nota média e comentários), problemas de pagamento/estornos/chargebacks e erros identificados na plataforma.

---

## 13. Premissas

- **P01:** Existe demanda real entre candidatos de concursos municipais de Goiás — iniciando por Itaberaí – GO — dispostos a pagar R$ 19,90 em pagamento único (Pix ou Cartão) por um preparatório focado no cargo (`prd.md`, Seções 1, 2 e 4; `PRD_DECISOES_V1.md`, `DEC-09` e `DEC-10`).
- **P02:** A fase pré-edital permitirá validar usabilidade e qualidade do acervo com testadores reais antes do pico de demanda comercial trazido pela publicação do edital oficial de Itaberaí – GO (`PRD_DECISOES_V1.md`, `DEC-13` e `DEC-25`).
- **P03:** Será possível compor ao menos o volume mínimo configurável de questões válidas por cargo (referência inicial: 100 questões cobrindo todas as disciplinas) combinando provas anteriores públicas da banca (com explicações próprias) e questões autorais/IA revisadas com destaque para legislação municipal (`prd.md`, RF05 e Seção 12; `PRD_DECISOES_V1.md`, `DEC-20` e `DEC-25`).
- **P04:** A estrutura de três níveis sobre banco compartilhado e banca desacoplada permitirá expandir para outros municípios de Goiás com baixo custo marginal de adaptação (`prd.md`, Seções 5, 12 e 18; `PRD_DECISOES_V1.md`, `DEC-15`).
- **P05:** A divulgação digital e regional apoiada por páginas públicas otimizadas para buscadores e compartilhamento em mensageiros atrairá tráfego qualificado (`prd.md`, Seção 2.2; `PRD_DECISOES_V1.md`, `DEC-06` e `DEC-08`).

---

## 14. Riscos de negócio e produto

Consolidados de `docs/inputs/prd.md` (Seção 15) e `docs/inputs/PRD_DECISOES_V1.md`:

| Risco | Origem | Mitigação definida nas fontes |
|---|---|---|
| Mudança na banca organizadora | `prd.md` Seção 15 | Manter banca como atributo independente por concurso e banco de questões compartilhado (`DEC-15`). |
| Atraso ou retificação do edital (incluindo cancelamento de cargo) | `prd.md` Seção 15; `DEC-13` | Operar em modo Pré-Edital com aviso explícito, atualização gratuita garantida na saída/retificação do edital e troca de cargo ou reembolso integral em caso de cancelamento de cargo. |
| Adiamento ou suspensão da data da prova | `DEC-11` | Prorrogar automaticamente a validade dos acessos ativos acompanhando a nova data oficial da prova, com piso mínimo de 180 dias. |
| Poucas questões disponíveis para cargos ou legislação local | `prd.md` Seção 15; `DEC-20` e `DEC-25` | Complementar provas públicas com questões autorais/IA revisadas (destaque em Legislação Municipal) e exigir mínimo configurável de questões (ref. 100) para liberar vendas. |
| Gabaritos incorretos ou desatualizados | `prd.md` Seção 15; `DEC-05`, `DEC-19` e `DEC-23` | Ciclo editorial (`Em revisão` → `Publicada`), botão de reporte de erro pelo candidato e atualização/anulação preservando histórico congelado com aviso visual. |
| Custo elevado de uso de IA por aluno | `prd.md` Seção 15; `DEC-04` | Restringir IA no MVP exclusivamente aos bastidores editoriais (zero custo variável por aluno em tempo real). |
| Contestações de direitos autorais (especialmente obras de terceiros em provas) | `prd.md` Seção 15; `DEC-20` | Priorizar cadernos públicos com crédito oficial e explicações 100% próprias, filtrar charges/tirinhas/textos pagos de terceiros, exibir aviso legal e operar remoção rápida (24h–48h). |
| Fraudes, estornos ou chargebacks em pagamentos (Pix e Cartão) | `prd.md` Seção 15 e RF04; `DEC-09` e `DEC-12` | Confirmar liberações somente por comunicação confiável do provedor e revogar acesso automaticamente em estorno ou chargeback. |
| Compartilhamento indevido de logins (rateio em grupos locais) | `DEC-21` | Limitar a 1 sessão ativa simultânea por conta e aplicar suspensão justificada auditada em casos de abuso recorrente. |
| Baixa conversão ou baixa adesão comercial | `prd.md` Seção 15; `DEC-06` e `DEC-25` | Oferecer catálogo público + 5 questões gratuitas sem login, validar experiência com testadores reais no pré-edital e validar demanda em Itaberaí antes de expandir. |
| Concentração de escopo na entrega única completa | `DEC-26` (análise de produto) | Mitigar no `DEVELOPMENT_PLAN.md` decompondo a construção interna em incrementos ordenados e verificáveis antes da liberação externa única (ver Seção 22). |

---

## 15. Dependências de negócio

Conforme `docs/inputs/prd.md` (Seção 12, RF04 e RNF06) e `docs/inputs/PRD_DECISOES_V1.md`:

- **D01 — Levantamento de referência pré-edital e, posteriormente, confirmação da banca e do edital oficial de Itaberaí – GO:** necessários para configurar cargos, disciplinas, quantidades de questões e pesos (com atualização gratuita pós-edital).
- **D02 — Levantamento de provas anteriores públicas e produção/revisão editorial do acervo inicial:** montar e aprovar o mínimo configurável de questões por cargo (referência inicial: 100 questões válidas por cargo), com explicações 100% próprias e filtro contra obras protegidas de terceiros, preparando arquivos estruturados (JSON/CSV) para importação no painel.
- **D03 — Contratação/habilitação de provedor de pagamento com suporte a Pix e Cartão de crédito:** necessário para cobrança, confirmação confiável de pagamentos e notificações de estorno/chargeback.
- **D04 — Definição contábil/fiscal externa antes da abertura comercial aberta (`DEC-24`):** alinhamento externo com contador sobre enquadramento fiscal (ME/Simples ou equivalente) e eventual rotina externa de emissão de NFS-e (fora do código do MVP).
- **D05 — Elaboração e publicação dos documentos legais:** Política de Privacidade, Termos de Uso (incluindo regras de pré-edital, validade, reembolso CDC 7 dias, sessão única e aviso legal de independência das bancas).
- **D06 — Definição dos canais operacionais de suporte e contestação autoral:** número de WhatsApp e endereço de e-mail oficiais para atendimento ao candidato e recebimento de pedidos de reembolso ou remoção rápida (24h–48h).
- **D07 — Recrutamento de testadores iniciais (pré-edital) e estratégia de divulgação regional (pós-edital):** validação inicial com candidatas reais (ex.: Professor) seguida de divulgação digital/regional em Itaberaí – GO.

---

## 16. Entregáveis esperados

Para a primeira entrega comercial completa (MVP — entrega única, conforme `DEC-26`):

1. **Vitrine pública e demonstração sem login:** página inicial, catálogo de concursos/cargos com disciplinas, pesos, preço e eventual aviso pré-edital, páginas otimizadas para busca/compartilhamento social e demonstração interativa de 5 questões gratuitas por cargo.
2. **Gestão de contas, segurança e LGPD:** cadastro com verificação obrigatória de e-mail, login com 1 sessão ativa simultânea, recuperação de senha, edição de dados básicos, histórico/recibos de compras e exclusão de conta com anonimização automática.
3. **Fluxo comercial Pix + Cartão e ciclo de vida de acesso:** checkout com confirmação confiável do provedor, liberação automática restrita ao cargo, bloqueio de recompra ativa, validade automática (30 dias após prova / piso 180 dias + prorrogação por adiamento) e revogação automática em estorno/chargeback.
4. **Ambiente completo de estudo, simulados e revisão:** banco compartilhado de questões (4/5 alternativas, Certo/Errado, formatação básica, imagem no enunciado e texto-base compartilhado), Modo Estudo livre, Simulado Completo (nota ponderada), Simulado Personalizado e cadernos publicados (gabarito sigiloso, cronômetro contínuo, auto-finalização e limite de 1 simulado ativo por cargo) e Revisão completa (favoritas, Caderno de Erradas e listas pessoais).
5. **Painel de desempenho e feedback de qualidade:** métricas individuais, evolução, histórico imutável com selos de correção/anulação, recomendações de revisão por regras, botão de reportar erro em questão e avaliação de 1 a 5 estrelas.
6. **Painel administrativo e curadoria editorial:** módulos de concursos, cargos (com pesos e trava de mínimo de questões), disciplinas/assuntos, questões (manual, importação em lote JSON/CSV, ciclo editorial `Em revisão` → `Publicada`/`Rejeitada`/`Anulada` e remoção rápida), simulados, vendas/estornos, concessão manual de acesso cortesia/teste (separado do faturamento), suspensão justificada auditada e indicadores comerciais, de uso e de qualidade.
7. **Conformidade legal, suporte e conteúdo inicial de Itaberaí – GO:** documentos legais publicados, links de WhatsApp/e-mail de suporte ativos, backup automático diário configurado e primeiros preparatórios de Itaberaí – GO (incluindo cargo de validação pré-edital) populados, revisados e testados ponta a ponta.

---

## 17. Priorização incremental

Diferenciando claramente a **primeira entrega aprovada pelo dono do produto** (`DEC-26`), a **recomendação de sequenciamento interno de construção** e as **fases futuras** (`prd.md`, Seções 11 e 13):

- **Primeira entrega comercial aprovada (MVP — entrega única externa, `DEC-26`):** entrega integral de todos os 8 blocos da Seção 7 antes da liberação aos primeiros testadores.
- **Sequenciamento interno recomendado para a etapa de Roadmap (`DEVELOPMENT_PLAN.md`, sem alterar o lançamento único decidido):** embora a liberação aos usuários ocorra apenas com o MVP completo, recomenda-se organizar a construção interna em incrementos testáveis para reduzir risco de integração:
  1. Fundações de conta (verificação de e-mail, sessão única, LGPD), catálogo público e painel administrativo de cadastros/acervo (importação JSON/CSV + ciclo editorial).
  2. Experiência de estudo (demonstração gratuita, Modo Estudo livre, Simulados Completo/Personalizado com pesos/cronômetro contínuo, Revisão completa RF08, desempenho e reporte/avaliação).
  3. Fluxo financeiro e operação (Pix + Cartão, confirmação confiável, validade/adiamentos, bloqueio de recompra, revogação em estorno/chargeback, cortesia manual, indicadores e backups).
- **Evoluções futuras (`prd.md`, Seções 11 e 13; `PRD_DECISOES_V1.md`):**
  - **Fase 2 — Expansão regional e produtividade operacional:** novos municípios de Goiás, novas bancas, upload direto de PDF no painel admin com extração assistida, perfis administrativos intermediários (`Editor/Revisor`, `Suporte`), imagens nas alternativas, recomendações personalizadas avançadas e análise avançada do perfil da banca.
  - **Fase 3 — Consolidação:** concursos estaduais e federais, Professor com IA, plano de estudos automático, ranking de candidatos, gamificação, notificações e eventual aplicativo nativo.

---

## 18. Critérios gerais de aceite e homologação

Critérios observáveis e verificáveis consolidados de `docs/inputs/prd.md` (Seção 16) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-01` a `DEC-26`):

1. **Catálogo público, descoberta e demonstração sem login:** um visitante sem conta consegue navegar por concursos, cargos, disciplinas, pesos, preço e eventual aviso de modo Pré-Edital, e consegue responder a **5 questões gratuitas de demonstração** por cargo visualizando gabarito e explicação imediatamente; as páginas públicas exibem títulos, descrições e prévia válida para compartilhamento em mensageiros/redes sociais.
2. **Cadastro verificado, sessão única e exclusão LGPD:** um candidato consegue criar conta (nome, e-mail e senha), só acessa a área autenticada/compra após **confirmar o e-mail**, consegue entrar, sair, recuperar senha e editar dados básicos; ao fazer login em um segundo dispositivo, a sessão anterior é desconectada automaticamente; ao acionar a exclusão de conta (LGPD), o acesso é encerrado e os dados pessoais são anonimizados preservando de forma anonimizada eventuais registros financeiros.
3. **Compra (Pix e Cartão), liberação confiável e bloqueio de recompra:** um candidato verificado consegue comprar um preparatório via **Pix ou Cartão de crédito**; o acesso ao cargo é liberado automaticamente **somente** após confirmação confiável do provedor de pagamento (nunca pelo mero retorno do navegador), constando com recibo em "Minhas Compras" e por e-mail; tentativas de recomprar um cargo com acesso ativo são bloqueadas com redirecionamento ao preparatório.
4. **Validade, adiamento, reembolso e revogação automática:** o acesso liberado calcula corretamente a expiração (**30 dias após a data da prova com piso mínimo de 180 dias da compra**); ao alterar a data da prova para mais tarde (adiamento), a validade dos acessos ativos acompanha automaticamente; usuários sem acesso ativo ou com acesso expirado/suspenso ficam bloqueados de acessar o conteúdo pago; a confirmação de **estorno ou chargeback** pelo provedor revoga automaticamente o acesso mantendo o registro financeiro intacto.
5. **Acervo, formatos, origem e ciclo editorial:** questões suportam múltipla escolha (4 ou 5 alternativas), Certo/Errado, formatação básica, imagem no enunciado e texto-base compartilhado, podendo ser reutilizadas entre cargos/concursos; questões importadas em lote (JSON/CSV) entram em estado **`Em revisão`** e permanecem invisíveis aos candidatos até aprovação do administrador; toda questão publicada exibe origem identificada (`oficial` com referência da prova, `autoral` ou `IA validada`), gabarito validado e explicação própria; cargos abaixo do volume mínimo configurável de questões válidas (ref. 100) não são liberados para venda sem atender ao critério.
6. **Modo Estudo livre e Revisão completa (RF08):** um candidato com acesso ativo consegue responder questões avulsas por disciplina/assunto com correção e explicação imediatas, marcar/desmarcar favoritas, consultar e refazer questões no Caderno de Erradas e criar/gerenciar listas pessoais de revisão, tudo persistido entre sessões.
7. **Simulados cronometrados, sigilo, pesos e histórico congelado:** um candidato com acesso ativo consegue iniciar **Simulado Completo** (com nota ponderada pelos pesos das disciplinas), **Simulado Personalizado** (com filtros) ou caderno publicado pelo admin; durante a execução o gabarito e explicações permanecem 100% inacessíveis, as respostas são salvas continuamente, não é permitido abrir um segundo simulado simultâneo no mesmo cargo, o cronômetro corre continuamente ao fechar/reabrir a tela e o simulado finaliza automaticamente quando o tempo zera; ao corrigir gabarito ou anular questão já respondida, tentativas anteriores mantêm a pontuação original congelada com selo/aviso claro e novas tentativas usam o gabarito atualizado (excluindo anuladas).
8. **Desempenho, recomendações por regras e qualidade:** após sair e entrar novamente, o candidato visualiza histórico de simulados e painel de desempenho coerentes (totais, percentuais por disciplina/assunto, evolução e indicação das disciplinas/assuntos com menor aproveitamento), consegue **reportar erro em questão** e **avaliar o preparatório (1 a 5 estrelas)**, refletindo ambos no painel administrativo.
9. **Painel administrativo, cortesia auditada e permissões:** usuários comuns são bloqueados de acessar a área administrativa; o administrador consegue gerenciar concursos, cargos, disciplinas/pesos, questões (manual, importação JSON/CSV, aprovação, correção/anulação e remoção rápida), simulados, vendas/estornos, **conceder acesso manual de cortesia/teste** (registrado em auditoria e excluído do faturamento comercial) e suspender acessos com justificativa auditada.
10. **Experiência móvel, confiabilidade, suporte e conformidade legal:** todas as jornadas principais operam sem quebra de layout ou rolagem horizontal indevida em smartphones a partir de **360 pixels de largura** e em desktops, oferecem instalação básica na tela inicial, apresentam mensagens claras em falhas nas operações principais, contam com **backup automático diário** e monitoramento de erros, e exibem de forma acessível Política de Privacidade, Termos de Uso, aviso de independência das bancas e canais de suporte (WhatsApp e e-mail).

---

## 19. Pontos para validação humana

Esta seção consolida o estado atual de ambiguidades, lacunas, hipóteses e perguntas abertas após a incorporação de `docs/inputs/PRD_DECISOES_V1.md` (v1.0). Todos os conflitos internos (`CONF-01`–`CONF-06`), ambiguidades estruturais (`AMB-01`–`AMB-07`) e lacunas bloqueantes (`LAC-01`–`LAC-12`) levantados na versão 2.0 foram resolvidos pelas decisões `DEC-01` a `DEC-26`.

### 19.1. Ambiguidades
- **Nenhuma ambiguidade estrutural bloqueante pendente** nas fontes verificadas (`prd.md` v1.0 + `PRD_DECISOES_V1.md` v1.0). Todas as ambiguidades anteriores (`AMB-01`–`AMB-07`) e conflitos de fronteira do MVP (`CONF-01`–`CONF-06`) foram formalmente resolvidos em `PRD_DECISOES_V1.md`.
- *Atenção residual de escopo (não bloqueante):* a escolha por **entrega única completa** (`DEC-26`) somada à ampliação do MVP (Modo Estudo, Simulados Completo/Personalizado com pesos, RF08 completo, Pix + Cartão, reporte/avaliação, importação JSON/CSV com ciclo editorial, cortesia manual e anonimização LGPD) torna a primeira entrega densa — recomenda-se acompanhar o tamanho no Roadmap (`DEVELOPMENT_PLAN.md`) para evitar atraso em relação ao edital de Itaberaí – GO.

### 19.2. Lacunas (`Não informado nas fontes`)
As lacunas abaixo **não bloqueiam o Plano Técnico**, mas precisam de preenchimento operacional antes da abertura comercial aberta:

- **LAC-OP-01 — Parâmetros numéricos de metas pós-edital e janela temporal (`prd.md`, Seção 2.3; `DEC-25`):** `Não informado nas fontes` o prazo fixo (em dias/meses pós-edital) para alcançar 50 acessos e 100 compradores, bem como metas numéricas de conversão, engajamento, retenção, satisfação e quantidade de testadores no pré-edital. *Impacto:* impede julgar sucesso quantitativo além do volume bruto de vendas até que sejam calibrados após o lançamento inicial.
- **LAC-OP-02 — Limites quantitativos de desempenho e disponibilidade (`prd.md`, RNF02 e RNF05; `DEC-25`):** `Não informado nas fontes` o tempo máximo numérico de carregamento por tela em 4G e as metas formais de disponibilidade contínua e tempo máximo de restauração de backups. *Impacto:* deverão ser traduzidos em orçamentos objetivos no Plano Técnico (`P-03`) e no Plano de Qualidade (`P-05`).
- **LAC-OP-03 — Enquadramento contábil/fiscal externo e rotina de emissão de nota fiscal (`DEC-24`):** `Não informado nas fontes` (decidido explicitamente como pendência externa fora do código do MVP). *Impacto:* obrigatório resolver com contador antes de abrir vendas comerciais amplas.
- **LAC-OP-04 — Dados oficiais finais do concurso de Itaberaí – GO e canais definitivos de atendimento (`prd.md`, Seção 12; `DEC-24`):** `Não informado nas fontes` a banca definitiva, o edital oficial, a lista final de cargos/pesos, o número oficial de WhatsApp e o e-mail de suporte/contestação. *Impacto:* dependências operacionais para configurar o preparatório final e os textos legais.

### 19.3. Hipóteses
- **HIP-01:** Candidatos a concursos municipais de Goiás aceitam pagar R$ 19,90 em pagamento único (Pix ou Cartão) por um preparatório focado no cargo.
- **HIP-02:** A demonstração gratuita de 5 questões sem login aumentará a confiança e a conversão do tráfego regional (buscadores, WhatsApp e redes sociais).
- **HIP-03:** A validação prática no modo Pré-Edital com testadores reais (ex.: candidatas ao cargo de Professor) permitirá refinar a experiência antes do pico de demanda pós-edital em Itaberaí – GO.
- **HIP-04:** A combinação de maioria de questões de provas anteriores públicas (com explicações próprias) + questões autorais/IA com foco em Legislação Municipal será percebida como diferencial forte frente a plataformas genéricas.
- **HIP-05:** O banco compartilhado e a arquitetura desacoplada por banca permitirão escalar para novos municípios de Goiás com baixo custo marginal.

### 19.4. Perguntas abertas (para etapas operacionais e de lançamento — não bloqueiam a arquitetura)
1. **Calibração pós-lançamento (`LAC-OP-01`):** após os primeiros testes com usuárias de pré-edital e a publicação do edital de Itaberaí – GO, quais serão as metas numéricas de conversão, retenção e nota média de satisfação?
2. **Operação comercial externa (`LAC-OP-03` e `LAC-OP-04`):** qual será o enquadramento fiscal definitivo com contador, o provedor de pagamento contratado (com suporte a Pix + Cartão) e os canais oficiais (WhatsApp e e-mail) a publicar no rodapé e nos Termos de Uso?
3. **Validação jurídica adicional (`DEC-20`):** caso alguma banca futura adote restrição contratual expressa em seus cadernos públicos, qual será o protocolo de revisão jurídica antes de importar provas dessa banca específica?

---

## 20. Decisões de produto

| ID | Decisão | Status | Origem |
|---|---|---|---|
| **DEC-PROD-01** | Reemitir o PRD canônico a partir de `docs/inputs/prd.md` v1.0 (`dd28a45`), consolidando posteriormente as decisões aprovadas passo a passo em `docs/inputs/PRD_DECISOES_V1.md` (v1.0). | Aprovada | Dono do produto (2026-12-26 e 2026-12-29); `PRD_DECISOES_V1.md` |
| **DEC-PROD-02** | Adotar o concurso da **Prefeitura de Itaberaí – GO** como primeiro produto de validação (pré-edital focado em validação de experiência com testadores reais e metas de 50 acessos / 100 compradores avaliadas pós-edital). | Aprovada | `prd.md` (Seções 1.1, 2.1, 2.3 e 12); `PRD_DECISOES_V1.md` (`DEC-13`, `DEC-25`) |
| **DEC-PROD-03** | Comercializar acessos individuais por cargo em pagamento único via **Pix e Cartão de crédito**, preço configurável por cargo (padrão inicial R$ 19,90 em Itaberaí), sem mensalidade obrigatória, com múltiplos preparatórios na mesma conta e bloqueio de recompra de cargo ativo. | Aprovada | `prd.md` (Seções 2.2, 4.1 e 4.2); `PRD_DECISOES_V1.md` (`DEC-09`, `DEC-10`, `DEC-12`) |
| **DEC-PROD-04** | Disponibilizar catálogo público e demonstração gratuita de **5 questões por cargo sem login**, com páginas públicas otimizadas para busca e compartilhamento social; exigir confirmação confiável do provedor para liberar acesso pago e revogar automaticamente em estorno/chargeback (CDC 7 dias via suporte/admin). | Aprovada | `prd.md` (Seção 4.3, RF04); `PRD_DECISOES_V1.md` (`DEC-06`, `DEC-08`, `DEC-12`) |
| **DEC-PROD-05** | Fixar validade padrão do acesso em **30 dias após a data da prova com piso mínimo de 180 dias da compra** (acompanhando automaticamente adiamentos da prova) e permitir modo **Pré-Edital** com aviso explícito, atualização gratuita e troca/reembolso se o cargo for cancelado no edital definitivo. | Aprovada | `prd.md` (Seção 4.3); `PRD_DECISOES_V1.md` (`DEC-11`, `DEC-13`) |
| **DEC-PROD-06** | Definir a fronteira oficial do MVP com: **Modo Estudo livre**, **Simulado Completo** (nota ponderada pelos pesos do edital) + **Simulado Personalizado** + cadernos publicados pelo admin, **Revisão completa (RF08)**, **recomendações por regras**, **reporte de erro em questão** e **avaliação do preparatório (1–5 estrelas)**; restringir **IA aos bastidores editoriais** no MVP. | Aprovada | `prd.md` (Seção 11, RF06–RF09); `PRD_DECISOES_V1.md` (`DEC-01` a `DEC-05`, `DEC-17`) |
| **DEC-PROD-07** | Estruturar o acervo de forma **desacoplada e compartilhável** entre cargos/concursos e bancas, suportando 4/5 alternativas, Certo/Errado, formatação básica, imagem no enunciado e texto-base compartilhado (sem imagem nas alternativas no MVP), com importação em lote **JSON/CSV** e **ciclo editorial explícito** (`Em revisão` → `Publicada`/`Rejeitada`/`Anulada`). | Aprovada | `prd.md` (Seções 5, 9, RF05 e RF10); `PRD_DECISOES_V1.md` (`DEC-15`, `DEC-16`, `DEC-23`) |
| **DEC-PROD-08** | Adotar maioria de questões de provas anteriores públicas da banca (com crédito oficial e **explicações 100% próprias**) + questões autorais/IA revisadas com destaque para **Legislação Municipal e Conhecimentos Locais**, filtro contra obras protegidas de terceiros, aviso legal e **remoção rápida em 24h–48h**. | Aprovada | `prd.md` (RF05, RF09); `PRD_DECISOES_V1.md` (`DEC-20`) |
| **DEC-PROD-09** | Definir execução de simulado com **gabarito 100% sigiloso**, **cronômetro contínuo**, **auto-finalização ao zerar o tempo** e limite de **1 simulado ativo por cargo**; preservar **histórico de tentativas congelado** exibindo selo de aviso quando um gabarito é corrigido ou questão é anulada. | Aprovada | `prd.md` (RF06, Seção 9); `PRD_DECISOES_V1.md` (`DEC-18`, `DEC-19`) |
| **DEC-PROD-10** | Definir plataforma web responsiva mobile-first (a partir de **360 pixels**) com instalação básica na tela inicial (**sem modo offline** no MVP), **verificação obrigatória de e-mail**, **1 sessão ativa simultânea**, apenas perfis `Candidato` e `Administrador`, **concessão manual de cortesia auditada** (separada do faturamento), volume mínimo configurável por cargo (ref. 100 questões) e **backup automático diário**. | Aprovada | `prd.md` (RF01, RF10, RNF01, RNF03, RNF05); `PRD_DECISOES_V1.md` (`DEC-07`, `DEC-14`, `DEC-21`, `DEC-22`, `DEC-25`) |
| **DEC-PROD-11** | Adotar operação enxuta no MVP: suporte por **WhatsApp e e-mail** (sem sistema de tickets), recibo na conta/e-mail **sem integração de NFS-e no código** (enquadramento fiscal externo) e **exclusão de conta LGPD com anonimização automática** preservando registros financeiros obrigatórios. | Aprovada | `prd.md` (RNF06); `PRD_DECISOES_V1.md` (`DEC-24`) |
| **DEC-PROD-12** | Construir o MVP em **entrega única completa** antes da liberação aos primeiros testadores e manter fora do MVP: IA ao vivo (Professor com IA, recomendações/análise avançadas), modo offline, imagens nas alternativas, upload direto de PDF no admin, perfis intermediários, ranking, gamificação, plano automático, notificações e app nativo. | Aprovada | `prd.md` (Seções 11 e 13); `PRD_DECISOES_V1.md` (`DEC-04`, `DEC-07`, `DEC-16`, `DEC-22`, `DEC-23`, `DEC-26`) |
| **DEC-PROD-13** | Segregar todas as sugestões técnicas de stack, modelo físico de dados e mecanismos de implementação de `docs/inputs/prd.md` (Seções 8, 9 e trechos de RF04/RNF02-03/17) exclusivamente como referência revisável na etapa de Plano Técnico (`P-03`). | Aprovada | Contrato PDA P-01; `prd.md` (Seção 8, linha 538); `PRD_DECISOES_V1.md` (`DEC-26`) |

---

## 21. Glossário

- **Acesso de cortesia/teste:** liberação manual e auditada de um preparatório concedida pelo administrador a um usuário cadastrado (com motivo e validade), contabilizada separadamente das vendas pagas e do faturamento.
- **Banca organizadora:** instituição responsável por elaborar, aplicar e corrigir as provas de um concurso público; atributo independente de cada concurso.
- **Caderno de Erradas:** visualização dentro do módulo de revisão que reúne questões respondidas incorretamente pelo candidato para consulta de explicações e nova resolução.
- **Cargo:** função pública prevista no edital de um concurso, com requisitos, disciplinas, pesos e conteúdo programático próprios.
- **Ciclo editorial:** sequência de estados de governança de uma questão (`Em revisão` → `Publicada`, `Rejeitada` ou `Anulada`), garantindo validação humana antes da exibição aos candidatos.
- **Concurso:** processo seletivo ou concurso público promovido por um órgão (ex.: prefeitura municipal) que agrupa um ou mais cargos.
- **Modo Estudo livre:** prática de questões avulsas filtradas por disciplina e assunto com exibição imediata de gabarito e explicação.
- **Modo Pré-Edital:** oferta antecipada de um preparatório baseada no último edital ou referência oficial anterior, com aviso explícito e garantia de atualização gratuita após o edital oficial ou retificações.
- **Preparatório:** ambiente de estudos vinculado a um cargo específico, reunindo disciplinas, pesos, questões, simulados, revisões e desempenho individual.
- **Questão autoral:** questão inédita elaborada especificamente para a plataforma (incluindo Legislação Municipal e Conhecimentos Locais), claramente identificada como não oficial.
- **Questão oficial:** questão proveniente de prova anterior divulgada publicamente pela banca organizadora, acompanhada de referência à prova de origem e explicação 100% própria.
- **Simulado:** sessão cronometrada de resolução de questões com gabarito sigiloso durante a prova, cronômetro contínuo, salvamento contínuo de respostas, finalização automática ao zerar o tempo e histórico imutável.

---

## 22. Observação crítica sobre o escopo

Com a incorporação das decisões de `docs/inputs/PRD_DECISOES_V1.md`, o PRD atingiu **maturidade completa para orientar responsavelmente o Plano Técnico (`P-03`)**: não há conflitos internos abertos, a fronteira entre MVP e Fases 2/3 é inequívoca e todas as regras críticas de negócio (comercial, validade, estornos, acervo compartilhado, formatos, pesos, simulados, segurança e LGPD) estão fechadas e verificáveis.

Ainda assim, sob a ótica de gestão de produto, há **dois pontos de atenção importantes para o planejamento técnico e de entregas**:

1. **Densidade do MVP em entrega única (`DEC-26`):** a combinação de Modo Estudo livre, Simulado Completo ponderado + Personalizado, Revisão completa (RF08 com listas pessoais), Pix + Cartão com estorno/chargeback, demonstração sem login, reporte de erro/avaliação, painel admin completo com importação JSON/CSV + ciclo editorial + cortesia auditada e anonimização LGPD constitui um **MVP funcionalmente robusto**, não minimalista. Como o dono do produto definiu liberação externa única (`DEC-26`), o `DEVELOPMENT_PLAN.md` deverá sequenciar rigorosamente os incrementos internos de construção e validação para preservar qualidade e prazo frente ao calendário do concurso de Itaberaí – GO.
2. **Alinhamento dos artefatos técnicos existentes:** os documentos gerados anteriormente no repositório (`TECHNICAL_PLAN.md`, `DEVELOPMENT_PLAN.md`, `QUALITY_PLAN.md` e `TASK_BREAKDOWN.md`) refletiam a versão anterior do PRD (baseada em `prd.md` v3.0) e precisarão ser revisados ou reemitidos após a aprovação desta versão (`v3.0`) na revisão crítica (`P-02`).
