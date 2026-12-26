# PRD — Aprova Concursos

## Cabeçalho do documento

- **Produto:** Aprova Concursos
- **Status:** Em validação (reemitido a partir da fonte `prd.md` v1.0; candidato à revisão crítica P-02)
- **Versão:** 2.0 (PRD canônico PDA — reemitido sobre a fonte v1.0)
- **Data:** 2026-12-26
- **Finalidade:** Estabelecer o documento canônico de produto, escopo, jornadas, regras de negócio, riscos e critérios de aceite do **Aprova Concursos** fielmente ancorado na fonte de negócio `docs/inputs/prd.md` (v1.0), sem definir arquitetura ou escolhas tecnológicas, explicitando lacunas, ambiguidades e inconsistências internas para validação humana e revisão crítica (`P-02`).
- **Histórico de atualização deste artefato:** A versão anterior deste PRD canônico (`v1.0`, de 2026-12-22) havia sido gerada sobre `docs/inputs/prd.md` v3.0 (SHA-256 `cce221e559e7e94bea28ec392bf6d1e8c18b4e71e441c93278b7ec2f9d3ab592`) e um briefing verbal não versionado. Por solicitação explícita do dono do produto em 2026-12-26, a fonte foi restaurada para a **versão 1.0** (`dd28a45`), motivo pelo qual o PRD foi integralmente reemitido sem perpetuar regras ou decisões originadas nas versões v2.0/v3.0 ou na sessão anterior que não possuam evidência na fonte atual.
- **Fontes usadas:**
  1. `docs/inputs/prd.md` — tipo: `fonte_negocio` (documento inicial de requisitos de produto); versão informada na fonte: `1.0`; data: não informada no arquivo (commit original de 2026-12-17); tamanho: `24.800 bytes`; SHA-256: `dc16d41dd328e0815d36b329720cd91389f94ea72b9844d1c2ca3a37ddb27aae`; autoridade: fonte primária de negócio fornecida no repositório *(observação metodológica: as sugestões técnicas de arquitetura, stack, nomes de tabelas/entidades e protocolos nas Seções 6/RF04, 7/RNF02-RNF03, 8, 9, 15 e 17 da fonte foram segregadas para avaliação exclusiva na etapa de Plano Técnico)*.
- **Fontes descartadas e motivo:**
  1. `docs/inputs/ARCHITECTURE_STANDARDS.md` — tipo: `tecnico_ou_gerado`; tamanho: `3.079 bytes`; SHA-256: `01249a9e94d2c15d0b8b3ed200530d0b0e0ffb599ceda9fe2f884311af0e4d5c`; descartada por ser template técnico inicial em branco (placeholders `a definir`/`TODO`), sem autoridade de produto.
- **Nível de confiança:** Médio — o propósito geral, o público, o modelo de venda individual por cargo e o primeiro concurso-alvo (Prefeitura de Itaberaí – GO) são claros, mas a fonte v1.0 apresenta lacunas de regras de negócio essenciais (como validade de acesso, política de reembolso, uso de IA na primeira entrega e fronteira exata do MVP) e inconsistências internas registradas na Seção 19.
- **Condição para avançar à arquitetura:** Conclusão da revisão crítica do PRD (`P-02`) sem achados bloqueantes e validação humana das decisões em aberto listadas na Seção 19 (em especial: regra de validade de acesso, fronteira real do MVP quanto a simulados/questões avulsas/revisão/IA, escopo da demonstração gratuita, meios de pagamento iniciais e política de direitos autorais/reembolso).

---

## 1. Sumário executivo

O **Aprova Concursos** é uma plataforma digital de preparação para concursos públicos, concebida inicialmente para **concursos municipais de Goiás**, tendo como primeiro produto comercial o preparatório para o concurso da **Prefeitura de Itaberaí – GO** (`docs/inputs/prd.md`, Cabeçalho e Seção 1.1).

A plataforma organiza o estudo em três níveis (**Concursos → Cargos → Preparatórios**) e oferece banco de questões, simulados, provas anteriores, acompanhamento de desempenho individual e recursos complementares de inteligência artificial para explicação de questões e recomendações de estudo (`docs/inputs/prd.md`, Seções 1.1 e 5).

Comercialmente, adota um modelo freemium com **pagamento único por cargo** — preço inicial de **R$ 19,90 por cargo**, sem mensalidade obrigatória — permitindo que um mesmo candidato adquira múltiplos preparatórios na mesma conta, com liberação automática após confirmação confiável do pagamento (`docs/inputs/prd.md`, Seções 2.2, 4 e RF04). A estrutura do produto deve nascer reutilizável para expandir para novos municípios, órgãos públicos e bancas organizadoras sem redesenhar a solução (`docs/inputs/prd.md`, Seções 1.1, 2.1, 5 e 18).

---

## 2. Contexto e problema

Conforme `docs/inputs/prd.md` (Seção 1.2), candidatos a concursos públicos municipais enfrentam um conjunto de dificuldades pouco atendidas pelos preparatórios tradicionais:

- Falta de materiais de estudo direcionados especificamente ao cargo pretendido no edital.
- Dificuldade para localizar questões de provas anteriores compatíveis com o concurso e a banca.
- Necessidade de alternar entre diversas plataformas distintas para estudar.
- Falta de clareza sobre em quais disciplinas e assuntos o candidato apresenta maior dificuldade.
- Dificuldade para identificar quais assuntos são mais recorrentes nas provas da banca.
- Alto custo de cursos preparatórios tradicionais (frequentemente vinculados a mensalidades).

O Aprova Concursos propõe reunir essas necessidades em uma alternativa acessível, simples, prática no celular e direcionada ao concurso, ao cargo e à banca do candidato (`docs/inputs/prd.md`, Seções 1.2, 1.3 e 3).

---

## 3. Objetivo do produto

Entregar uma plataforma web responsiva, simples e focada no uso em smartphones que permita ao candidato de concursos públicos municipais (`docs/inputs/prd.md`, Seções 1.3, 2.1, 3.2 e 18):

- Navegar por concursos e cargos com informações claras provenientes do edital ou de fontes oficiais verificadas.
- Adquirir acesso individual ao preparatório do cargo desejado em poucas etapas e por valor acessível.
- Praticar questões e realizar simulados cronometrados com correção automática e gabarito comentado.
- Acompanhar seu desempenho individual por disciplina, assunto e histórico de simulados, identificando com clareza onde precisa focar sua revisão.
- Permitir à administração gerenciar concursos, cargos, disciplinas, questões, simulados, vendas e usuários com o maior grau possível de automação e reutilização de conteúdo entre novos concursos e bancas.

---

## 4. Objetivos de negócio

Com base em `docs/inputs/prd.md` (Seções 2.1, 2.2, 4.1 e 13):

- Criar uma plataforma comercializável e validar o modelo de negócio utilizando o concurso da **Prefeitura de Itaberaí – GO** como primeiro lançamento.
- Comercializar acessos individuais por cargo pelo preço inicial de **R$ 19,90** em pagamento único, sem mensalidade obrigatória.
- Possibilitar que o mesmo usuário adquira múltiplos preparatórios (outros cargos ou outros concursos) na mesma conta.
- Ampliar a base de compradores por meio de divulgação digital e regional.
- Construir uma estrutura reutilizável e independente de banca específica para expandir gradualmente em três fases: (1) validação em Itaberaí – GO, (2) expansão regional para outros municípios de Goiás e novas bancas, e (3) consolidação em concursos estaduais e federais.

---

## 5. Público-alvo e perfis

### 5.1. Público-alvo principal (`docs/inputs/prd.md`, Seção 3)

Pessoas que pretendem prestar concursos públicos municipais (especialmente de prefeituras) e que:

- Procuram materiais focados em um cargo específico.
- Não desejam investir em cursos preparatórios caros ou recorrentes.
- Estudam preferencialmente pelo celular.
- Precisam praticar questões e simulados de forma prática.
- Possuem níveis variados de familiaridade com tecnologia, exigindo interface intuitiva, linguagem simples, carregamento rápido e poucas etapas até começar a estudar.

### 5.2. Perfis de usuário identificados na fonte (`docs/inputs/prd.md`, Seções 4.2, 4.3, RF01, RF10 e RNF03)

| Perfil | Papel no produto | Principais capacidades descritas na fonte |
|---|---|---|
| **Visitante / Candidato gratuito** | Interessado ou usuário sem compra ativa para o cargo | Criar conta gratuita, autenticar-se, visualizar concursos e cargos, consultar informações gerais do preparatório e visualizar demonstração de questões. *(Ambiguidade sobre exigência de login antes da navegação/demonstração — ver Seção 19.2.)* |
| **Candidato comprador** | Usuário autenticado com acesso ativo a um ou mais cargos | Acessar o banco completo de questões do(s) cargo(s) adquirido(s), realizar simulados, consultar correção automática, explicações, histórico de compras/simulados, estatísticas individuais, recursos de revisão e recomendações de estudo conforme disponibilidade da entrega. |
| **Administrador** | Gestor da plataforma | Acessar área administrativa protegida para gerenciar concursos, cargos, disciplinas/assuntos, questões (cadastro, importação, edição, aprovação/rejeição, origem/direitos), simulados, vendas/reembolsos, usuários (incluindo suspensão justificada de acessos) e acompanhar indicadores comerciais, de uso e de qualidade. |

*Nota:* RNF03 cita "controle de acesso por perfil", porém a fonte não define perfis intermediários (como revisor editorial ou suporte) — registrado como lacuna na Seção 19.3.

---

## 6. Escopo do produto

Esta seção representa a **visão completa do produto** descrita em `docs/inputs/prd.md` (Seções 1, 4, 5, 6, 11 e 13), englobando tanto a primeira entrega comercial quanto as evoluções previstas para fases posteriores:

1. **Conta de usuário e histórico (RF01):** cadastro (nome, e-mail, senha), login, logout, recuperação de senha, edição de dados básicos e consulta ao histórico de compras.
2. **Catálogo de concursos e cargos (RF02 e RF03):** listagem de concursos (órgão, município, estado, situação, banca, datas de edital e prova quando disponíveis, descrição e imagem) e cargos (nome, escolaridade, remuneração, carga horária, disciplinas exigidas, quantidade de questões prevista, informações do preparatório e preço), com dados provenientes do edital ou fontes oficiais verificadas.
3. **Modelo freemium, pagamentos e controle de acesso (Seção 4 e RF04):** visualização gratuita do catálogo e demonstração de questões; compra individual por cargo (Pix e cartão, se disponibilizado pelo provedor); confirmação confiável e liberação automática de acesso por cargo; registro de transações e controle de validade do acesso.
4. **Acervo de questões e provas anteriores (Seção 5 e RF05):** questões organizadas por concurso, cargo, banca, disciplina, assunto, dificuldade, ano da prova e origem (`oficial` com autorização de uso, `autoral` e `gerada/adaptada com IA após revisão`), com enunciado, alternativas, resposta correta, explicação, referência à prova e identificação clara de origem; reutilização de questões compatíveis entre diferentes simulados.
5. **Simulados diversificados (RF06):** simulado completo, por disciplina, por assunto, personalizado, com questões aleatórias e com provas anteriores; configurações de quantidade, disciplinas, tempo, dificuldade e inclusão de questões já respondidas; execução uma questão por vez com navegação, marcação para revisão, progresso, tempo restante e salvamento contínuo; finalização com pontuação, acertos/erros, gabarito, explicações e histórico preservado.
6. **Desempenho individual e revisão (RF07 e RF08):** painel com questões respondidas, acertos, erros, aproveitamento geral, por disciplina e por assunto, evolução no tempo e histórico de simulados; revisão com questões favoritas, questões respondidas incorretamente, refazer questões, consultar explicações e lista pessoal de revisão.
7. **Recursos de Inteligência Artificial (RF09 e Seção 11):** explicação didática da alternativa correta e das incorretas, análise de desempenho com recomendação de revisão, análise do perfil da banca e geração de questões autorais com validação prévia; na evolução do produto, professor com IA, recomendações personalizadas, análise avançada do perfil da banca e plano de estudos automático.
8. **Painel administrativo e indicadores (RF10 e Seção 14):** gestão completa de concursos, cargos, disciplinas/assuntos, questões, simulados, vendas e usuários, além do acompanhamento de indicadores comerciais, de utilização e de qualidade.
9. **Evoluções de engajamento e escala (Seções 11 e 13):** ranking de candidatos, gamificação, notificações, aplicativo nativo (se a demanda justificar) e expansão para outros municípios de Goiás, concursos estaduais e federais.

---

## 7. Escopo da primeira entrega

Conforme `docs/inputs/prd.md` (Seção 11 — *"MVP — Primeira versão comercial"* e Seção 16 — *"Critérios de aceite do MVP"*), a primeira entrega declarada na fonte visa disponibilizar um produto mínimo comercializável para o concurso da **Prefeitura de Itaberaí – GO**, contemplando:

1. **Vitrine e descoberta:** página inicial da plataforma, catálogo de concursos, seleção de cargos e página de apresentação do preparatório.
2. **Contas de usuário:** cadastro, login, logout, recuperação de senha, edição de dados básicos e consulta ao histórico de compras (RF01 + Seção 11).
3. **Compra e controle de acesso por cargo:** integração com pagamento (Pix e, condicionalmente, cartão se disponibilizado pelo provedor — ver ambiguidade `AMB-04`), confirmação confiável de pagamento, liberação automática de acesso restrito ao cargo comprado e controle de validade do acesso.
4. **Banco de questões estruturado:** organização por disciplina e assunto, identificação de origem da questão e gabarito validado.
5. **Simulados cronometrados e correção:** realização de simulados cronometrados com salvamento de respostas, correção automática, cálculo de pontuação, gabarito comentado e histórico persistente de simulados.
6. **Painel básico de desempenho:** visualização de resultados, acertos, erros, aproveitamento e histórico preservado entre sessões.
7. **Painel administrativo:** gestão de concursos, cargos, disciplinas/assuntos, questões (cadastro, edição, importação, aprovação/rejeição, origem/direitos), simulados, vendas e usuários.
8. **Base legal mínima:** disponibilização de Política de Privacidade, Termos de Uso, informações sobre tratamento de dados e mecanismo de solicitação de exclusão de conta (RNF06).

*Atenção às inconsistências de fronteira do MVP na fonte v1.0:* itens descritos no corpo dos RFs — como **demonstração gratuita de questões** (Seção 4.3), **resolução avulsa de questões fora de simulado** (Seção 10 e Critério 7), **quais dos 6 formatos de simulado** (RF06), **revisão de questões / favoritas / lista pessoal** (RF08), **escopo exato de IA no MVP** (RF09) e **sinalização de erro / avaliação por usuários** (Seções 2.3 e 14) — não estão explicitamente classificados entre "obrigatórias" e "posteriores" na Seção 11. Essas indefinições estão detalhadas nas Seções 19 e 22 para decisão humana antes da arquitetura.

---

## 8. Fora de escopo

### 8.1. Explicitamente adiados para funcionalidades posteriores (`docs/inputs/prd.md`, Seção 11 e Seção 13)
- Professor com IA (tutoria interativa).
- Recomendações personalizadas.
- Análise avançada do perfil da banca.
- Ranking de candidatos.
- Gamificação.
- Plano de estudos automático.
- Notificações.
- Aplicativo nativo (apenas futuro, caso a demanda justifique).
- Expansão para outros municípios de Goiás (Fase 2) e concursos estaduais/federais (Fase 3) antes da validação do concurso de Itaberaí – GO.

### 8.2. Fora de escopo por regra explícita da fonte (`docs/inputs/prd.md`, Seções 2.2, RF05 e RF09)
- Modelo obrigatório de assinatura mensal recorrente.
- Apresentação de questões autorais ou assistidas por IA como se fossem questões oficiais de provas anteriores.
- Uso de questões oficiais de provas anteriores sem verificação de direitos/autorização de uso.
- Invenção pela IA de informações sobre provas oficiais ou publicação de questões geradas por IA sem validação prévia.
- Liberação de conteúdo pago baseada exclusivamente no retorno do navegador à página pós-pagamento.

### 8.3. Itens não previstos na fonte v1.0
- Combos multi-cargo, cupons de desconto, programas de afiliados/parceiros e funcionalidades introduzidas apenas em versões posteriores descartadas (`v2.0`/`v3.0`) não fazem parte deste PRD.

---

## 9. Jornadas principais

### 9.1. Jornada de descoberta, compra e estudo do candidato (`docs/inputs/prd.md`, Seção 10)
1. O candidato acessa a plataforma e visualiza os concursos disponíveis.
2. Seleciona o concurso de interesse (ex.: Prefeitura de Itaberaí – GO) e consulta os cargos disponíveis.
3. Seleciona um cargo e consulta as informações do preparatório (requisitos, disciplinas, quantidade prevista de questões e preço).
4. Cria uma conta gratuita ou faz login em uma conta existente.
5. Realiza o pagamento do preparatório do cargo (preço inicial de R$ 19,90).
6. Após confirmação confiável do pagamento pelo provedor, o sistema libera automaticamente o acesso ao preparatório correspondente.
7. O candidato acessa as disciplinas do preparatório, responde questões e realiza simulados.
8. Ao finalizar um simulado, consulta pontuação, acertos, erros, gabarito e explicações, e acompanha sua evolução no painel de desempenho *(observação: o passo 15 da Seção 10 inclui "Recebe recomendações de revisão", em conflito com a Seção 11 — ver `CONF-01`)*.

### 9.2. Jornada de execução de simulado (`docs/inputs/prd.md`, RF06)
1. O candidato com acesso ativo escolhe o tipo/configuração do simulado disponível.
2. Responde uma questão por vez, podendo avançar, retornar, marcar questões para revisão e acompanhar progresso e tempo restante, com respostas salvas durante a execução.
3. Ao finalizar, visualiza pontuação calculada, acertos, erros, gabarito comentado e registro permanente no histórico.

### 9.3. Jornada de revisão de questões (`docs/inputs/prd.md`, RF08 — *sujeita à definição de escopo no MVP*)
1. O candidato consulta questões marcadas como favoritas ou respondidas incorretamente.
2. Refaz questões, consulta explicações e organiza sua lista pessoal de revisão.

### 9.4. Jornada de operação administrativa (`docs/inputs/prd.md`, RF10 e Seções 12 e 14)
1. O administrador acessa a área administrativa protegida.
2. Cadastra e atualiza concursos (incluindo banca organizadora e situação), cargos (requisitos, preço, validade), disciplinas e assuntos.
3. Cadastra manualmente ou importa questões, identifica origem e direitos de uso, revisa enunciados, gabaritos e explicações, e aprova ou rejeita questões antes de publicá-las.
4. Cria, configura e publica simulados.
5. Monitora vendas, pagamentos, acessos liberados, pendências/reembolsos, usuários (podendo suspender acessos em situações justificadas) e indicadores comerciais, de uso e de qualidade.

---

## 10. Regras de negócio de alto nível

Todas as regras abaixo derivam diretamente de `docs/inputs/prd.md`:

- **RN01 — Comercialização individual por cargo sem mensalidade:** a venda ocorre individualmente por cargo com pagamento único (preço inicial R$ 19,90), sem assinatura mensal obrigatória; cada compra libera exclusivamente o preparatório do cargo correspondente (`docs/inputs/prd.md`, Seções 2.2, 4.1 e 4.2).
- **RN02 — Múltiplos preparatórios na mesma conta:** um mesmo usuário pode comprar diferentes preparatórios usando a mesma conta, mantendo todas as compras registradas em seu histórico (`docs/inputs/prd.md`, Seções 2.2 e 4.2).
- **RN03 — Acesso protegido por compra válida:** usuários sem compra confirmada (ou com acesso inválido/suspenso) não podem acessar conteúdos pagos do preparatório (`docs/inputs/prd.md`, Seção 4.3, RNF03 e Seção 16 item 6).
- **RN04 — Confirmação confiável de pagamento:** o conteúdo pago jamais pode ser liberado apenas porque o usuário retornou à página de pagamento; exige confirmação confiável originada do provedor de pagamento (`docs/inputs/prd.md`, RF04).
- **RN05 — Validade configurável do acesso:** cada preparatório deve ter validade configurável, preferencialmente vinculada ao calendário do concurso, sendo obrigatória a definição dessa regra antes da comercialização (`docs/inputs/prd.md`, Seção 4.3 e RF10).
- **RN06 — Veracidade e fontes oficiais do catálogo:** os dados de concursos e cargos apresentados ao candidato devem originar-se do edital ou de fontes oficiais verificadas (`docs/inputs/prd.md`, RF03).
- **RN07 — Independência de banca organizadora:** a banca organizadora é um atributo de cada concurso, não uma restrição fixa da plataforma, permitindo suportar múltiplas bancas e eventuais mudanças de banca (`docs/inputs/prd.md`, Seções 12 e 15).
- **RN08 — Transparência de origem e direitos das questões:** toda questão publicada deve ter origem identificada (`oficial` de prova anterior quando houver autorização de uso, `autoral` ou `gerada/adaptada com IA após revisão e validação`) e gabarito validado; questões autorais ou assistidas por IA jamais podem ser apresentadas como oficiais (`docs/inputs/prd.md`, RF05 e Seção 16 item 15).
- **RN09 — Reutilização de questões e imutabilidade do histórico:** uma mesma questão pode ser reutilizada em diferentes simulados compatíveis com seus conteúdos; o histórico de tentativas do candidato deve ser preservado sem sobrescrever resultados anteriores (`docs/inputs/prd.md`, Seção 9 e Seção 16 item 10).
- **RN10 — Governança de inteligência artificial:** a IA não pode inventar informações sobre provas oficiais, deve fundamentar explicações no conteúdo da disciplina, informar quando não houver segurança suficiente para responder e ter todas as questões geradas validadas antes de integrar o banco principal (`docs/inputs/prd.md`, RF09).
- **RN11 — Suspensão administrativa justificada:** a administração pode suspender acessos de usuários apenas em situações justificadas, com registro de operações administrativas importantes (`docs/inputs/prd.md`, RF10 e RNF03).
- **RN12 — Coleta mínima e direitos de privacidade (LGPD):** a plataforma deve coletar apenas os dados necessários, disponibilizar Política de Privacidade, Termos de Uso e informações sobre tratamento de dados, e oferecer mecanismo para solicitação de exclusão de conta (`docs/inputs/prd.md`, RNF06).

---

## 11. Requisitos não funcionais de produto

Traduzidos em termos observáveis de produto a partir de `docs/inputs/prd.md` (Cabeçalho, Seção 3.2 e Seção 7 — RNF01 a RNF06), sem impor arquitetura ou tecnologias:

- **Responsividade e experiência móvel (RNF01 e Seção 3.2):** funcionamento adequado em smartphones Android, iPhones, tablets e computadores/notebooks, com navegação intuitiva, linguagem simples, elementos de fácil leitura/toque e poucas etapas até iniciar o estudo. *(A fonte cita "PWA" no cabeçalho sem detalhar requisitos de instalação ou modo offline — ver `AMB-06`.)*
- **Desempenho percebido (RNF02):** carregamento rápido das páginas, paginação na navegação do banco de questões e carregamento progressivo de conteúdos. *(Metas quantitativas de tempo de resposta ou desempenho em rede móvel: `Não informado nas fontes`; impacto: impede verificação objetiva de desempenho sem definição posterior.)*
- **Segurança e controle de acesso (RNF03):** proteção adequada de credenciais de acesso, controle de permissões por perfil, proteção da área administrativa, validação confiável de pagamentos, bloqueio efetivo de conteúdo pago a usuários não autorizados e registro (auditoria) de operações administrativas importantes.
- **Capacidade de crescimento e extensibilidade de negócio (RNF04):** o produto deve suportar a adição contínua de novos concursos, novos cargos, ampliação do volume de questões e usuários, além da futura troca ou adição de provedores de pagamento e capacidades de IA sem reestruturação do negócio.
- **Disponibilidade e confiabilidade (RNF05):** tratamento adequado de erros nas operações principais, registro de ocorrências, cópias de segurança dos dados, monitoramento de falhas e capacidade de recuperar operações interrompidas (como simulados em andamento). *(Metas de SLA/RPO/RTO: `Não informado nas fontes`; impacto: nível mínimo de disponibilidade e recuperação não está pactuado.)*
- **Conformidade legal — LGPD (RNF06):** conformidade com a Lei Geral de Proteção de Dados, com documentos legais acessíveis, transparência no tratamento de dados, coleta mínima e mecanismo de solicitação de exclusão de conta. *(Conformidade específica com CDC — direito de arrependimento de 7 dias — `Não informado nas fontes`; ver `LAC-03`.)*

---

## 12. Indicadores de sucesso

### 12.1. Objetivos iniciais declarados (`docs/inputs/prd.md`, Seção 2.3)

| Indicador | Objetivo inicial na fonte | Observação sobre mensuração |
|---|---|---|
| Primeiras vendas | 50 acessos | Prazo-alvo: `Não informado nas fontes` |
| Validação comercial | 100 compradores | Prazo-alvo: `Não informado nas fontes` |
| Conversão | Medir visitantes que compram | Meta numérica: `Não informado nas fontes` |
| Engajamento | Simulados iniciados por comprador | Meta numérica: `Não informado nas fontes` |
| Retenção | Usuários que retornam para estudar | Meta numérica e janela (ex.: D7/D30): `Não informado nas fontes` |
| Satisfação | Avaliação dos candidatos | Meta numérica e mecanismo de coleta: `Não informado nas fontes` |

*Nota da fonte:* as metas serão revisadas após o primeiro lançamento (`docs/inputs/prd.md`, linha 82).

### 12.2. Indicadores operacionais previstos para o painel administrativo (`docs/inputs/prd.md`, Seção 14)

- **Comerciais:** total de usuários cadastrados, total de compradores, quantidade de vendas, faturamento bruto, ticket médio, conversão de visitantes em compradores, vendas por concurso e vendas por cargo.
- **Utilização:** simulados iniciados, simulados finalizados, questões respondidas, média de acertos, usuários ativos e frequência de utilização.
- **Qualidade:** questões sinalizadas, questões com gabarito corrigido, avaliações dos usuários, problemas de pagamento e erros identificados na plataforma. *(Inconsistência: não existem requisitos funcionais na fonte para os candidatos sinalizarem questões ou registrarem avaliações — ver `CONF-04`.)*

---

## 13. Premissas

- **P01:** Existe demanda real entre candidatos de concursos municipais de Goiás — iniciando por Itaberaí – GO — dispostos a pagar R$ 19,90 em pagamento único por um preparatório focado no cargo (`docs/inputs/prd.md`, Seções 1, 2 e 4).
- **P02:** Os dados oficiais do concurso de Itaberaí – GO (banca organizadora definitiva, edital oficial, cargos, disciplinas, quantidades de questões e pesos) estarão disponíveis antes da publicação comercial do primeiro preparatório (`docs/inputs/prd.md`, Seção 12).
- **P03:** Será possível montar um banco de questões relevante combinando questões de provas anteriores com uso autorizado e questões autorais/assistidas por IA revisadas antes do lançamento (`docs/inputs/prd.md`, Seções RF05 e 12).
- **P04:** Uma estrutura organizada por Concursos → Cargos → Preparatórios com banca desacoplada permitirá expandir para outros municípios sem reescrever o produto (`docs/inputs/prd.md`, Seções 5, 12 e 18).
- **P05:** A divulgação digital e regional será capaz de atrair visitantes qualificados para os preparatórios municipais (`docs/inputs/prd.md`, Seção 2.2).

---

## 14. Riscos de negócio e produto

Consolidados diretamente de `docs/inputs/prd.md` (Seção 15) com complementação dos riscos evidenciados pelas lacunas da própria fonte:

| Risco | Origem na fonte | Mitigação prevista na fonte / Observação |
|---|---|---|
| Mudança na banca organizadora | Seção 15 | Manter banca como atributo independente por concurso. |
| Atraso na publicação do edital | Seção 15 | Preparar a estrutura antes da publicação do edital *(nota: a fonte não define se haverá operação pré-edital)*. |
| Poucas questões disponíveis para o cargo | Seção 15 | Produzir questões autorais revisadas para complementar provas anteriores. |
| Gabaritos incorretos ou desatualizados | Seção 15 | Revisão e validação prévia *(lacuna: não define efeito de correção retroativa no histórico — ver `LAC-05`)*. |
| Custo elevado de uso de IA | Seção 15 | Limitar chamadas e reutilizar respostas geradas *(depende de definir se IA roda ao vivo ou offline — ver `CONF-01`)*. |
| Baixa conversão de visitantes | Seção 15 | Testar preço, divulgação e experiência do usuário. |
| Cópia indevida de conteúdo protegido por direitos autorais | Seção 15 | Verificar direitos de utilização antes de publicar questões oficiais *(lacuna operacional de critério e retirada — ver `LAC-04`)*. |
| Fraudes ou inconsistências em pagamentos | Seção 15 e RF04 | Confirmar transações exclusivamente por comunicação confiável do provedor (não pelo retorno do navegador). |
| Baixa adesão comercial ao produto | Seção 15 | Validar demanda em Itaberaí – GO antes de investir em expansão. |
| Indefinição de escopo do MVP gerar atraso ou retrabalho | Análise das inconsistências (Seções 6, 11 e 16) | Resolver conflitos da Seção 19 antes de avançar para o Plano Técnico. |

---

## 15. Dependências de negócio

Conforme `docs/inputs/prd.md` (Seção 12 — passos 1 a 12, RF04 e RNF06):

- **D01 — Confirmação da banca e obtenção do edital oficial de Itaberaí – GO:** indispensáveis para mapear cargos, disciplinas, quantidades de questões e pesos reais.
- **D02 — Levantamento de provas anteriores e verificação de autorização de uso:** necessário para compor o acervo oficial sem risco autoral.
- **D03 — Produção e revisão humana de questões autorais, gabaritos e explicações:** necessário para cobrir lacunas de provas anteriores e validar qualquer questão assistida por IA.
- **D04 — Definição da política comercial pendente:** regra exata de validade do acesso (exigida pela Seção 4.3 antes da comercialização), definição de meios de pagamento iniciais e política de reembolso.
- **D05 — Contratação/habilitação de provedor de pagamento:** necessário para processar compras por Pix (e cartão, caso incluído) e confirmar transações automaticamente.
- **D06 — Elaboração e publicação dos documentos legais (LGPD):** Política de Privacidade, Termos de Uso e orientações de tratamento/exclusão de dados.
- **D07 — Estratégia de divulgação digital e regional:** necessária para gerar tráfego inicial para o concurso de Itaberaí – GO.
- **D08 — Enquadramento fiscal e suporte ao comprador:** `Não informado nas fontes` *(impacto: operação comercial real depende de definição fiscal/recibo e canal de atendimento ao cliente)*.

---

## 16. Entregáveis esperados

Para a primeira entrega comercial (sujeita ao fechamento das pendências de escopo da Seção 19):

1. **Vitrine de concursos e cargos:** página inicial, catálogo de concursos, listagem de cargos e página de apresentação do preparatório com dados verificados do edital e preço.
2. **Gestão de contas de candidatos:** cadastro, login, logout, recuperação de senha, edição básica de dados e histórico de compras.
3. **Fluxo de compra e liberação automática por cargo:** pagamento integrado com confirmação confiável, registro de transação, liberação restrita ao cargo comprado e controle de validade do acesso.
4. **Ambiente de questões e simulados:** banco de questões organizado por disciplina/assunto com origem identificada e gabarito validado, simulados cronometrados com salvamento durante a execução, correção automática, gabarito comentado e histórico persistente.
5. **Painel básico de desempenho:** resumo de resultados, aproveitamento e histórico de simulados do candidato.
6. **Painel administrativo:** módulos de gestão de concursos, cargos, disciplinas/assuntos, questões (incluindo importação e aprovação), simulados, vendas, usuários e acompanhamento de indicadores.
7. **Conformidade legal e conteúdo inicial de Itaberaí – GO:** documentos LGPD publicados e primeiros preparatórios de Itaberaí configurados, revisados e testados ponta a ponta.

---

## 17. Priorização incremental

Diferenciando claramente a **primeira entrega declarada na fonte** (`docs/inputs/prd.md`, Seção 11) de um **fatiamento incremental recomendado** *(sugestão de produto sujeita à validação humana — não aprovada ainda)*:

- **Primeira entrega declarada (MVP da fonte — Seção 11):** contempla vitrine, cadastro/login, pagamento com liberação automática, banco de questões, simulados cronometrados, correção, gabarito comentado, histórico, painel básico de desempenho, controle de acesso por cargo e painel administrativo completo.
- **Fatiamento sugerido para reduzir risco *(recomendação pendente de validação)*:**
  - **Fatia 1 — Núcleo de estudo e curadoria administrativa:** cadastro/login, catálogo de concursos/cargos, painel administrativo básico (concursos, cargos, disciplinas, questões com origem/validação), prática de questões e simulado cronometrado básico + painel básico de desempenho.
  - **Fatia 2 — Comercialização e operação (completa o MVP comercial):** integração de pagamento com confirmação confiável, liberação automática e validade de acesso, demonstração gratuita (se aprovada), gestão de vendas/reembolsos, páginas LGPD e indicadores administrativos.
- **Evoluções futuras previstas na fonte (`docs/inputs/prd.md`, Seções 11 e 13):**
  - **Fase 2 — Expansão regional e aprofundamento:** novos municípios de Goiás, novas bancas, melhoria do painel de desempenho, recursos de revisão/recomendações personalizadas e análise avançada do perfil da banca.
  - **Fase 3 — Consolidação:** concursos estaduais e federais, professor com IA, plano de estudos automático, ranking, gamificação, notificações e eventual aplicativo nativo.

---

## 18. Critérios gerais de aceite e homologação

Consolidados a partir de `docs/inputs/prd.md` (Seção 16) e reescritos de forma observável e verificável sem adicionar regras externas à fonte:

1. **Cadastro e autenticação:** um candidato consegue criar conta (nome, e-mail e senha), entrar, sair, recuperar a senha e editar seus dados básicos.
2. **Navegação de catálogo e preparatório:** um usuário consegue visualizar concursos cadastrados, listar os cargos de um concurso e consultar as informações e o preço do preparatório selecionado.
3. **Compra e liberação confiável:** um candidato consegue concluir a compra de um preparatório; o acesso ao cargo correspondente é liberado automaticamente **somente** após confirmação confiável do provedor de pagamento (nunca apenas pelo retorno à tela de pagamento) e a compra passa a constar em seu histórico.
4. **Proteção de acesso por cargo e validade:** um usuário sem compra confirmada (ou com acesso expirado/suspenso) é impedido de acessar o conteúdo protegido do preparatório; a compra de um cargo libera exclusivamente aquele cargo, permitindo comprar cargos adicionais na mesma conta.
5. **Resolução de questões e simulado cronometrado:** um candidato com acesso ativo consegue responder questões, iniciar e finalizar um simulado cronometrado (com salvamento das respostas durante a execução), visualizar a pontuação calculada corretamente, acertos, erros, gabarito e explicações.
6. **Persistência de histórico e desempenho:** após sair da conta e autenticar-se novamente, o candidato continua visualizando seu histórico de simulados sem sobrescrita de tentativas anteriores e seu painel de desempenho exibe totais e percentuais coerentes com as respostas registradas.
7. **Operação administrativa e integridade editorial:** um administrador autenticado consegue cadastrar, editar e ativar/desativar concursos, cargos, disciplinas/assuntos, questões e simulados, consultar vendas/acessos e suspender acessos; usuários comuns não conseguem acessar a área administrativa; toda questão publicada exibe origem identificada e possui gabarito validado.
8. **Uso em dispositivos móveis e tratamento de falhas:** as telas principais (catálogo, compra, questões, simulado e desempenho) operam sem quebra de layout ou perda de funcionalidade em smartphones Android/iOS e desktops, apresentando mensagens claras em falhas nas operações principais.
9. **Conformidade LGPD básica:** Política de Privacidade, Termos de Uso, informações de tratamento de dados e mecanismo para solicitação de exclusão de conta estão acessíveis na plataforma.

*(Nota: critérios adicionais ligados à demonstração gratuita, revisão/favoritas, pesos na pontuação, IA, reembolso e sinalização de erros dependem das definições humanas da Seção 19.)*

---

## 19. Pontos para validação humana

Esta seção registra de forma transparente as **inconsistências internas**, **ambiguidades**, **lacunas** e **hipóteses** presentes em `docs/inputs/prd.md` (v1.0), que precisam ser decididas pelo dono do produto.

### 19.1. Conflitos e inconsistências internas identificados na fonte
- **CONF-01 — Papel da IA e de recomendações de revisão na primeira entrega:** a Seção 1.3 (Proposta de valor), Seção 4.3 (Acesso pago: *"Recomendações de revisão"*), RF09 (explicação de questões, análise de desempenho, perfil da banca e geração de questões) e Seção 10 (passo 15: *"Recebe recomendações de revisão"*) tratam IA e recomendações como parte do fluxo principal; porém a Seção 11 (MVP) move *"Professor com IA"*, *"Recomendações personalizadas"* e *"Análise avançada do perfil da banca"* para **Funcionalidades posteriores**, sem esclarecer se explicações geradas por IA, geração de questões no admin ou recomendações simples entram no MVP.
- **CONF-02 — Revisão de questões (RF08) ausente do recorte do MVP:** RF08 especifica favoritas, questões respondidas incorretamente, refazer questões e lista pessoal de revisão (e a Seção 9 prevê `favorites`), mas a Seção 11 não inclui RF08 nem em *"Funcionalidades obrigatórias"* nem em *"Funcionalidades posteriores"*.
- **CONF-03 — Demonstração gratuita de questões sem cobertura funcional nem de aceite:** a Seção 4.3 inclui *"Visualização de uma demonstração de questões"* no acesso gratuito, mas RF02, RF03, o Fluxo principal (Seção 10), o MVP (Seção 11) e os Critérios de aceite (Seção 16) não mencionam nem definem como essa demonstração funciona (quantas questões, com ou sem login, se mostra gabarito/explicação).
- **CONF-04 — Indicadores de "questões sinalizadas" e "avaliações dos usuários" sem requisito funcional correspondente:** as Seções 2.3 e 14 exigem acompanhar avaliações dos candidatos e questões sinalizadas no painel administrativo, mas nenhum requisito funcional (RF01–RF10) prevê formulários ou ações para o candidato reportar erro em questão ou avaliar o preparatório.
- **CONF-05 — Pesos de disciplinas citados no lançamento, mas ausentes no modelo de cargo e simulado:** a Seção 12 (passo 5) exige levantar *"quantidade de questões e os pesos"* do edital de Itaberaí, mas RF03 não lista pesos na exibição do cargo e RF06 não especifica se a pontuação do simulado é simples ou ponderada por pesos.
- **CONF-06 — Resolução de questões avulsas vs. apenas simulados:** a Seção 10 (passo 12: *"Realiza questões e simulados"*) e a Seção 16 (item 7: *"responder questões"* separado do item 8: *"finalizar um simulado"*) sugerem um modo de responder questões fora de simulado (treino livre), mas RF05 descreve apenas organização do banco e RF06 detalha apenas simulados (sem especificar um modo de treino com gabarito imediato).

### 19.2. Ambiguidades
- **AMB-01 — Acesso ao catálogo antes do login:** a Seção 4.3 agrupa *"Cadastro e autenticação"* com *"Visualização dos concursos/cargos"* no acesso gratuito, enquanto o Fluxo principal (Seção 10) permite navegar por concursos, cargos e detalhes do preparatório antes de criar conta (passo 7). Precisa confirmar se o catálogo e a demonstração são públicos sem login.
- **AMB-02 — Quais formatos de simulado entram no MVP:** RF06 lista 6 formatos (completo, disciplina, assunto, personalizado, aleatório e provas anteriores) + 5 filtros configuráveis, enquanto a Seção 11 resume o MVP em *"Simulados cronometrados"*. Precisa confirmar quais formatos são obrigatórios na primeira entrega.
- **AMB-03 — Preço fixo de R$ 19,90 ou variável por cargo:** a fonte alterna entre *"a partir de R$ 19,90"* / *"preço inicial de R$ 19,90"* / admin *"Definir preço"* (Cabeçalho, Seções 2.2, 4.1, RF10) e menções diretas a *"R$ 19,90"* (Seções 10 e 18). Precisa confirmar se todos os cargos de Itaberaí terão o mesmo preço no lançamento.
- **AMB-04 — Meios de pagamento na primeira entrega:** RF04 exige Pix e menciona *"Pagamento por cartão, se disponibilizado pelo provedor"*. Precisa confirmar se cartão entra obrigatoriamente na primeira entrega ou se o lançamento iniciará apenas com Pix.
- **AMB-05 — Exibição de gabarito durante o simulado e tempo expirado:** RF06 determina apresentar gabarito e explicações *"Ao finalizar"*, mas não explicita a regra de sigilo durante a execução nem o comportamento exato quando o tempo cronometrado expira (finalização automática com respostas salvas ou bloqueio).
- **AMB-06 — Escopo do termo "PWA" no cabeçalho:** o cabeçalho cita *"Plataforma web responsiva (PWA)"*, mas RNF01 trata apenas de responsividade em diferentes dispositivos. Não está claro se exige instalabilidade no celular e/ou modo offline no MVP.
- **AMB-07 — Reutilização de questões entre concursos/cargos:** RF05 organiza questões por *"Concurso, Cargo, Banca, Disciplina, Assunto..."*, enquanto a Seção 9 afirma que uma mesma questão deve poder ser reutilizada em diferentes simulados compatíveis. Falta definir se uma questão pertence a um único concurso/cargo ou pode ser compartilhada entre múltiplos cargos e municípios.

### 19.3. Lacunas (`Não informado nas fontes`)
- **LAC-01 — Regra de validade do acesso (exigência explícita da própria fonte):** `Não informado nas fontes` (a Seção 4.3 declara que *"deverá ser definida antes da comercialização"*), incluindo comportamento em caso de **adiamento ou suspensão da prova**. *Impacto:* bloqueia desenho comercial, comunicação ao comprador e controle de expiração.
- **LAC-02 — Regra para tentativa de recompra de cargo já ativo:** `Não informado nas fontes`. *Impacto:* risco de cobrança duplicada e pedidos de estorno.
- **LAC-03 — Política de reembolso (CDC Art. 49) e revogação de acesso em estornos/chargebacks:** `Não informado nas fontes` (RF10 cita apenas *"Consultar pedidos pendentes e reembolsos"*). *Impacto:* alto risco jurídico e operacional na abertura comercial.
- **LAC-04 — Critério prático de direitos autorais para provas anteriores e obras de terceiros:** `Não informado nas fontes` como será obtida/comprovada a autorização de uso de provas anteriores citada em RF05, como tratar textos/charges de terceiros em questões de interpretação e qual o processo de retirada se houver contestação. *Impacto:* risco jurídico e possível travamento na montagem do banco de Itaberaí.
- **LAC-05 — Impacto da correção de gabarito ou anulação de questão sobre tentativas já concluídas:** `Não informado nas fontes`. *Impacto:* conflito potencial entre RF10 (*"Corrigir gabaritos"*) e Seção 9 (*"sem sobrescrever resultados anteriores"*), afetando a confiabilidade do painel de desempenho.
- **LAC-06 — Formatos e recursos multimídia das questões:** `Não informado nas fontes` se as questões terão 4 ou 5 alternativas, suporte a Certo/Errado, imagens no enunciado/alternativas, textos-base compartilhados ou formatação rica. *Impacto:* risco de incompatibilidade com provas reais (ex.: gráficos, tabelas, tirinhas, interpretação de texto).
- **LAC-07 — Controle contra compartilhamento de contas:** `Não informado nas fontes` se há limite de dispositivos/sessões simultâneas ou critério objetivo para a suspensão justificada prevista em RF10. *Impacto:* vulnerabilidade comercial a rateio de logins em grupos locais.
- **LAC-08 — Perfis administrativos além de `Administrador`:** `Não informado nas fontes` se existe perfil separado para revisor/editor de conteúdo. *Impacto:* influencia controle de permissões (RNF03).
- **LAC-09 — Metas quantitativas de KPIs, prazos e volume mínimo de questões por cargo:** `Não informado nas fontes` o horizonte temporal das metas de 50/100 vendas, metas numéricas de conversão/engajamento/retenção/satisfação e a quantidade mínima de questões necessária para lançar cada cargo de Itaberaí. *Impacto:* dificulta medir sucesso e definir prontidão de lançamento.
- **LAC-10 — Enquadramento fiscal, suporte pós-venda e fluxo operacional de exclusão LGPD:** `Não informado nas fontes` (canal/SLA de suporte, emissão de comprovante/NFS-e e tratamento de dados transacionais/respostas ao excluir a conta). *Impacto:* pendências obrigatórias antes da operação comercial aberta.
- **LAC-11 — Descoberta orgânica e compartilhamento (SEO / Open Graph):** `Não informado nas fontes` se páginas públicas de concursos/cargos precisam ser otimizadas para busca orgânica e compartilhamento em mensageiros/redes sociais. *Impacto:* afeta diretamente a estratégia de aquisição regional prevista na Seção 2.2.
- **LAC-12 — Critérios de importação em lote no painel administrativo:** `Não informado nas fontes` o formato esperado para *"Importar questões"* (RF10) e se há fluxo formal de revisão/status editorial antes de publicar. *Impacto:* afeta a meta de *"automatizar o máximo possível da administração dos conteúdos"* (Seção 2.1).

### 19.4. Hipóteses
- **HIP-01:** Candidatos a concursos municipais de Goiás aceitam pagar R$ 19,90 em pagamento único por um preparatório focado no cargo.
- **HIP-02:** O concurso da Prefeitura de Itaberaí – GO terá demanda suficiente para validar comercialmente a plataforma (50 acessos iniciais / 100 compradores).
- **HIP-03:** A combinação de questões de provas anteriores autorizadas e questões autorais/revisadas será percebida como suficientemente valiosa para converter e reter candidatos estudando pelo celular.
- **HIP-04:** O mesmo modelo de preparatórios individuais por cargo escalará para outros municípios de Goiás com baixo custo marginal de adaptação.

### 19.5. Perguntas abertas para decisão humana (antes de avançar ao Plano Técnico)
1. **Regra de validade do acesso (`LAC-01`):** qual será a validade padrão do preparatório (ex.: dias após a data da prova, prazo mínimo fixo ou ambos) e o que acontece se a prova de Itaberaí for adiada?
2. **Modos de estudo e simulados no MVP (`CONF-06` e `AMB-02`):** o MVP deve ter um **Modo Estudo** (questões avulsas com feedback imediato) separado do **Modo Simulado**, e quais dos 6 formatos de simulado do RF06 entram na primeira entrega?
3. **Revisão de questões e sinais de qualidade no MVP (`CONF-02` e `CONF-04`):** favoritas/erros/lista pessoal (RF08), botão de sinalizar/reportar erro em questão e avaliação do preparatório entram no MVP ou ficam para uma etapa posterior?
4. **Papel da IA na primeira entrega (`CONF-01`):** na primeira entrega, a IA será usada apenas internamente na preparação/revisão de explicações e questões (sem custo por aluno) ou também haverá recurso de IA voltado diretamente ao candidato?
5. **Demonstração gratuita e acesso público (`CONF-03` e `AMB-01`):** o catálogo de concursos/cargos e a demonstração de questões serão acessíveis sem cadastro? Quantas questões de demonstração devem ser liberadas?
6. **Meios de pagamento, preço e reembolso (`AMB-03`, `AMB-04`, `LAC-02`, `LAC-03`):** o lançamento terá preço único de R$ 19,90 para todos os cargos, começará só com Pix ou Pix + cartão, bloqueará compra duplicada de cargo ativo e revogará automaticamente o acesso em reembolso (CDC 7 dias)?
7. **Conteúdo, direitos autorais e diferenciação (`CONF-05`, `LAC-04`, `LAC-05`, `LAC-06`, `AMB-07`):**
   - As questões precisam suportar imagens, textos-base compartilhados e 4/5 alternativas (ou Certo/Errado)?
   - A pontuação dos simulados precisa considerar pesos por disciplina do edital?
   - Como será tratado o risco autoral de provas anteriores e textos de terceiros (e você deseja incluir diferencial explícito de Legislação Municipal / Conhecimentos Locais)?
   - O que deve ocorrer com notas anteriores quando um gabarito é corrigido ou uma questão é anulada?
8. **PWA, compartilhamento de conta e fatiamento (`AMB-06`, `LAC-07`, Seção 17):** "PWA" significa apenas site responsivo/instalável ou exige modo offline? Deseja controle contra compartilhamento de contas? Aprova fatiar o MVP conforme a Seção 17 ou manter entrega única?
9. **Preferências técnicas da fonte (`docs/inputs/prd.md`, Seção 8):** a própria fonte afirma que *"A escolha definitiva das tecnologias deverá ocorrer durante o planejamento técnico"*; confirma que as tecnologias sugeridas na Seção 8 são apenas referência revisável no `pda:architecture`?

---

## 20. Decisões de produto

| ID | Decisão | Status | Origem |
|---|---|---|---|
| **DEC-PROD-01** | Reemitir o PRD canônico a partir de `docs/inputs/prd.md` v1.0 (`dd28a45`), substituindo a versão canônica anterior (`v1.0` de 2026-12-22 baseada em `prd.md` v3.0 e briefing verbal) para revisar todas as evoluções conscientemente passo a passo. | Confirmada na sessão | Instrução explícita do dono do produto (2026-12-26) |
| **DEC-PROD-02** | Adotar o concurso da **Prefeitura de Itaberaí – GO** como primeiro preparatório de validação do modelo de negócio em concursos municipais de Goiás. | Confirmada na fonte | `docs/inputs/prd.md` (Cabeçalho, Seções 1.1, 2.1 e 12) |
| **DEC-PROD-03** | Comercializar acessos individuais por cargo sob modelo freemium com pagamento único (preço inicial R$ 19,90), sem mensalidade obrigatória, permitindo múltiplos preparatórios na mesma conta. | Confirmada na fonte | `docs/inputs/prd.md` (Seções 2.2, 4.1, 4.2 e 4.3) |
| **DEC-PROD-04** | Estruturar o produto em três níveis (**Concursos → Cargos → Preparatórios**) com banca organizadora desacoplada por concurso, permitindo expansão para outros municípios e bancas sem reestruturação do sistema. | Confirmada na fonte | `docs/inputs/prd.md` (Seções 5, 12 e 18) |
| **DEC-PROD-05** | Exigir confirmação confiável do provedor de pagamento para liberar acesso (proibindo liberação apenas pelo retorno do navegador à página pós-pagamento). | Confirmada na fonte | `docs/inputs/prd.md` (RF04) |
| **DEC-PROD-06** | Exigir identificação clara da origem de cada questão publicada (`oficial` autorizada, `autoral` ou `IA validada`), proibindo apresentar questões autorais ou geradas por IA como oficiais, e exigir validação prévia de questões geradas por IA. | Confirmada na fonte | `docs/inputs/prd.md` (RF05, RF09 e Seção 16 item 15) |
| **DEC-PROD-07** | Manter fora da primeira entrega: professor com IA, recomendações personalizadas, análise avançada do perfil da banca, ranking, gamificação, plano de estudos automático, notificações, aplicativo nativo e expansão geográfica imediata. | Confirmada na fonte | `docs/inputs/prd.md` (Seção 11 e Seção 13) |
| **DEC-PROD-08** | Segregar as sugestões de stack, modelo físico de banco e detalhes técnicos presentes em `docs/inputs/prd.md` (Seções 8, 9 e trechos de RF04/RNF02-03/17) para deliberação exclusiva no Plano Técnico (`P-03`). | Decisão metodológica PDA | Contrato PDA P-01 e `docs/inputs/prd.md` (Seção 8, linha 538) |

*Nota sobre decisões substituídas:* as decisões `DEC-PROD-01` a `DEC-PROD-08` da versão canônica anterior (`v1.0`, de 2026-12-22 — que fixavam regras exclusivas da v3.0 como Pix único sem cartão, 5 questões sem login, validade de 30 dias + mínimo 180 dias, versionamento em 3 níveis, 6 critérios de IA, Notice & Takedown 24h e modo pré-edital) foram **substituídas** pela decisão `DEC-PROD-01` acima e somente retornarão ao PRD se forem explicitamente reaprovadas pelo dono do produto durante a validação da Seção 19.

---

## 21. Glossário

- **Banca organizadora:** instituição responsável por elaborar, aplicar e corrigir as provas de um concurso público; atributo independente de cada concurso na plataforma.
- **Cargo:** função pública prevista no edital de um concurso, com requisitos próprios de escolaridade, disciplinas e conteúdo programático.
- **Concurso:** processo seletivo ou concurso público promovido por um órgão (ex.: prefeitura municipal) que agrupa um ou mais cargos.
- **Modelo freemium:** oferta na qual o usuário acessa gratuitamente recursos básicos (catálogo, informações gerais e demonstração) e paga para desbloquear o preparatório completo de cada cargo.
- **Preparatório:** ambiente de estudos vinculado a um cargo específico, reunindo disciplinas, assuntos, questões, simulados, provas anteriores, estatísticas e revisões.
- **Questão autoral:** questão inédita elaborada especificamente para o preparatório, claramente identificada como não oficial.
- **Questão oficial:** questão proveniente de prova anterior de concurso público, publicada somente quando verificados os direitos/autorização de uso e referenciada à prova de origem.
- **Simulado:** sessão cronometrada de resolução de questões com salvamento contínuo de respostas, correção automática, cálculo de pontuação e gabarito comentado ao final.

---

## 22. Observação crítica sobre o escopo

A fonte `docs/inputs/prd.md` (v1.0) tem como virtude a clareza de visão, a simplicidade comercial (pagamento único de R$ 19,90 por cargo, foco em Itaberaí – GO) e a abertura para decidir a arquitetura na etapa técnica. No entanto, **como documento de entrada para o Plano Técnico, a v1.0 apresenta dois riscos principais de escopo e definição**:

1. **Inconsistências internas de fronteira do MVP:** o documento descreve requisitos ricos em RF01–RF10 (6 tipos de simulado, favoritas e lista pessoal de revisão, 4 capacidades de IA, demonstração gratuita, avaliação de usuários e sinalização de questões), mas a lista de MVP na Seção 11 é resumida e omite o destino de vários desses itens — deixando ambíguo o tamanho real da primeira entrega.
2. **Lacunas de regras de negócio críticas para comercialização e arquitetura:** antes de desenhar o sistema ou lançar vendas, é indispensável fechar regras hoje ausentes na v1.0 — especialmente **validade do acesso e adiamento de prova (`LAC-01`)**, **política de reembolso/revogação (`LAC-03`)**, **recompra duplicada (`LAC-02`)**, **critério prático de direitos autorais (`LAC-04`)**, **formatos de questão/mídia (`LAC-06`)**, **separação entre treino avulso e simulado (`CONF-06`)** e **uso exato de IA na primeira entrega (`CONF-01`)**.

**Recomendação:** utilizar o relatório de revisão crítica (`P-02`) e as perguntas da Seção 19.5 como roteiro objetivo para o dono do produto decidir, ponto a ponto, o que permanece enxuto da v1.0 e o que será incorporado ou clarificado nesta nova versão do PRD antes de atualizar o Plano Técnico e os documentos subsequentes.
