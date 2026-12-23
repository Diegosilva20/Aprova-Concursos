# Revisão Crítica do PRD — Aprova Concursos

## Cabeçalho da revisão

- **Produto:** Aprova Concursos
- **Versão do PRD revisada:** 1.0 (PRD canônico PDA — `docs/product/PRD.md`, data 2026-12-22)
- **Data da revisão:** 2026-12-22
- **Revisor:** Revisor crítico de produto (Contrato PDA P-02)
- **Fontes verificadas:**
  - `docs/product/PRD.md` — **verificada** (leitura integral; 420 linhas).
  - `docs/inputs/prd.md` — **verificada** (leitura integral; versão 3.0; 40.498 bytes; SHA-256 `cce221e559e7e94bea28ec392bf6d1e8c18b4e71e441c93278b7ec2f9d3ab592`).
  - `docs/inputs/ARCHITECTURE_STANDARDS.md` — **descartada por ser técnica ou não pertinente** (leitura integral confirmou tratar-se do template técnico inicial em branco com placeholders `a definir`/`TODO`, sem autoridade de produto).
- **Fontes não verificadas:**
  - `briefing fornecido na sessão` (citado no cabeçalho e nas Seções 2, 13, 14, 15, 19.1 e 20 do PRD) — **ausente em arquivo persistido / conflitante** com `docs/inputs/prd.md` (Seção 13, passo 1), sem artefato versionado em `docs/inputs/` que permita auditoria independente.
- **Conclusão:** `aprovado com ressalvas`

---

## 1. Pontos fortes

- **Separação rigorosa entre produto e arquitetura:** o PRD extraiu os requisitos de negócio e comportamento observável de `docs/inputs/prd.md` e segregou deliberadamente as definições de stack, banco físico, protocolos e infraestrutura (Seções 8, 9, 10 e 16 da fonte) para o Plano Técnico (`docs/product/PRD.md`, Cabeçalho, `DEC-PROD-07` e Seção 22).
- **Fidelidade e rastreabilidade às fontes:** as 13 regras de negócio (`RN01`–`RN13`), perfis, jornadas, indicadores de sucesso e decisões de produto (`DEC-PROD-01`–`DEC-PROD-06`) referenciam explicitamente as seções correspondentes de `docs/inputs/prd.md`.
- **Estrutura canônica íntegra e escopo bem delimitado:** apresenta todas as 22 seções obrigatórias na ordem correta, separa claramente visão completa (Seção 6), primeira entrega declarada (Seção 7), itens explicitamente fora de escopo (Seção 8) e fatiamento incremental sugerido (Seções 17 e 22).
- **Transparência sobre incertezas e riscos:** não oculta conflitos, ambiguidades nem lacunas; explicita `CONF-01`, `AMB-01`–`AMB-05`, `LAC-01`–`LAC-06` e `HIP-01`–`HIP-04` na Seção 19 e sinaliza criticamente a amplitude da primeira entrega na Seção 22.
- **Cobertura sólida de conformidade e proteção de domínio:** contempla regras claras de reembolso (CDC Art. 49), LGPD, compliance autoral com Notice & Takedown em 24h, sigilo de gabarito (`RN08`) e governança humana para conteúdo assistido por IA (`RN11`).

---

## 2. Lacunas de negócio

### `PRD-RVW-001` — Regras incompletas de ciclo de vida para acesso cortesia
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` (`RN02`, `RN06`, RF08 na Seção 7.6) e `docs/inputs/prd.md` (Seção 4.1 e RF08) preveem concessão administrativa de acesso cortesia e bloqueio de compra duplicada para usuários com acesso ativo, mas não definem: (a) qual é a validade padrão do acesso cortesia (vinculado à prova, prazo fixo manual ou indeterminado); (b) se o acesso cortesia entra na prorrogação em lote da `RN04`; e (c) se um usuário com acesso cortesia temporário pode adquirir o acesso pago.
- **Impacto:** pode gerar inconsistência operacional na liberação de testes iniciais e no comportamento do bloqueio de compra (`RN02`).
- **Recomendação objetiva:** definir explicitamente se o acesso cortesia possui validade configurável pelo administrador (opcionalmente sem vínculo automático com a prova) e esclarecer se bloqueia ou permite compra futura após expiração ou durante vigência.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** o Plano Técnico pode modelar validade configurável e origem do acesso (pago vs. cortesia) sem depender dessa parametrização fina, desde que ela seja fechada antes da especificação da feature de acessos.

### `PRD-RVW-002` — Ausência de regras para questões em branco e tentativas abandonadas no Modo Simulado
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` (Seção 7.5, Seção 9.3 e critério 18.6) e `docs/inputs/prd.md` (RF06) especificam cronômetro, retomada de tentativa e cálculo de pontuação simples e ponderada ao finalizar ou encerrar o tempo, mas não informam como questões deixadas sem resposta entram na nota, no painel de desempenho e no filtro *"somente que errei"*, nem após quanto tempo uma tentativa não finalizada passa a ser considerada abandonada.
- **Impacto:** risco de divergência entre expectativa do candidato e cálculo real de aproveitamento e revisão de erros.
- **Recomendação objetiva:** definir regra explícita para questões em branco (ex.: pontuação zero no simulado e se entram ou não em *"somente que errei"*) e critério de encerramento/abandono automático ao expirar o tempo do simulado.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** não impede a arquitetura geral do motor de simulados; é refinamento de regra funcional fechável antes da implementação do módulo de estudo.

### `PRD-RVW-003` — Lacunas operacionais e comerciais em aberto na Seção 19.3
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` Seção 19.3 registra corretamente como `Não informado nas fontes`: volume mínimo de questões por cargo (`LAC-01`), lista nominal de cargos prioritários de Itaberaí – GO (`LAC-02`), SLA de atendimento humano para reembolso/suporte (`LAC-03`), enquadramento fiscal/NFS-e (`LAC-04`), detalhes de retenção/anonimização LGPD (`LAC-05`) e critério objetivo de suspensão por abuso (`LAC-06`).
- **Impacto:** não inviabiliza o desenho arquitetural inicial, mas impede abertura comercial segura e dimensionamento editorial do primeiro lançamento.
- **Recomendação objetiva:** validar com o dono do produto ao menos `LAC-01` (carga mínima por cargo), `LAC-03` (canal e prazo de suporte/reembolso) e `LAC-05` (política de anonimização LGPD) antes da homologação comercial.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** são definições de operação comercial, editorial e jurídica que não bloqueiam o desenho técnico do sistema.

---

## 3. Ambiguidades

### `PRD-RVW-004` — Conflito aberto entre lançamento pós-edital oficial e início em modo pré-edital (`CONF-01`)
- **Severidade:** `alta`
- **Evidência:** `docs/inputs/prd.md` (Seção 13, passo 1) estabelece obter o edital oficial e confirmar banca, cargos, disciplinas, quantidades e pesos antes do lançamento; em contraste, `docs/product/PRD.md` (Seções 2, 13 `P06`, 14, 15 `D01`, 19.1 `CONF-01` e 20 `DEC-PROD-08`) introduz o início em **pré-edital** com banca provável com base em `briefing fornecido na sessão`.
- **Impacto:** altera a comunicação da vitrine pública (aviso de pré-edital), a obrigatoriedade de campos de edital/data da prova no cadastro de concurso e o critério de prontidão para lançamento.
- **Recomendação objetiva:** confirmar formalmente com o dono do produto se o concurso poderá ser publicado em estado `pré-edital` (com data de prova opcional e aviso explícito na vitrine) e registrar a decisão na fonte de negócio.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** não impede elaborar o Plano Técnico, pois `RN04` já prevê validade mínima de 180 dias (cobrindo ausência de data de prova) e o cadastro de concurso já suporta múltiplos estados e banca editável; entretanto, deve constar como condição explícita de alinhamento antes do Roadmap e da implementação da vitrine.

### `PRD-RVW-005` — Ambiguidades funcionais de regras de domínio (`AMB-01` a `AMB-05`)
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` (Seção 19.2) documenta 5 ambiguidades oriundas de `docs/inputs/prd.md`: cálculo de pontuação de questão anulada em tentativas passadas (`AMB-01`), fronteira de permissões entre `reviewer` e `admin` (`AMB-02`), regra de saída de questões do filtro *"somente que errei"* após acerto posterior (`AMB-03`), descarte ou migração das 5 questões da degustação após cadastro (`AMB-04`) e regra exata vs. hierárquica de compatibilidade de escolaridade (`AMB-05`).
- **Impacto:** decisões diferentes alteram consultas, regras de autorização e lógica de cálculo de notas/estatísticas, podendo gerar retrabalho se definidas tarde demais.
- **Recomendação objetiva:** fechar respostas objetivas para `AMB-01`, `AMB-02`, `AMB-03`, `AMB-04` e `AMB-05` antes da decomposição de features (`P-12`), adotando defaults simples caso não haja exigência específica.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** o Plano Técnico consegue prever pontos de extensão e contratos limpos para essas regras sem bloqueio arquitetural, desde que fiquem sinalizadas como pendências de domínio.

---

## 4. Regras aparentemente inferidas sem evidência

### `PRD-RVW-006` — Dependência de `briefing fornecido na sessão` não persistido em `docs/inputs/`
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Cabeçalho, Seção 2, Seção 13 `P06`, Seção 14, Seção 15 `D01`, Seção 17 `Marco 1A/1B`, Seção 19.1 `CONF-01` e Seção 20 `DEC-PROD-08`) incorpora o contexto de pré-edital, testes iniciais com acesso cortesia e a sugestão de fatiamento em Marco 1A/1B atribuídos a `briefing fornecido na sessão`, sem que exista documento correspondente em `docs/inputs/`.
- **Impacto:** embora o PRD seja honesto ao marcar esses pontos como *"sujeito a validação"* ou *"não aprovado ainda"*, a ausência de arquivo versionado impede que revisores futuros verifiquem independentemente a origem dessas afirmações contra as fontes do repositório.
- **Recomendação objetiva:** registrar em `docs/inputs/` um breve adendo de negócio versionado (ex.: notas de decisões do dono do produto sobre pré-edital, cortesia inicial e fatiamento) ou consolidar a decisão validada em uma revisão futura do PRD.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** todos os requisitos centrais do produto estão integralmente sustentados por `docs/inputs/prd.md` (verificada), e os itens vindos da sessão estão devidamente isolados como pendentes de validação sem contaminar decisões aprovadas.

---

## 5. Decisões técnicas indevidas

### `PRD-RVW-007` — Resíduos pontuais de terminologia técnica herdada da fonte
- **Severidade:** `baixa`
- **Evidência:** `docs/product/PRD.md` manteve termos técnicos literais oriundos de `docs/inputs/prd.md`: métricas técnicas de renderização web na Seção 11 (`LCP inferior a 2,5 segundos`, `resposta de interação inferior a 200 ms`), nomes literais de query parameters na Seção 7.3 (`utm_source`, `utm_medium`, `utm_campaign`) e identificadores literais em inglês no corpo de negócio (`student`, `reviewer`, `admin`, `draft`, `published`, `ia_revisada` nas Seções 5.2, 9.4 e 10).
- **Impacto:** baixo; não impõe stack, framework, banco ou protocolo de integração, apenas mistura levemente convenção técnica com linguagem de negócio.
- **Recomendação objetiva:** manter como está nesta iteração (baixo retorno para retrabalho imediato) ou normalizar para termos puramente de negócio caso o PRD passe por nova edição após validação da Seção 19.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** não restringe nem distorce nenhuma escolha do Plano Técnico.

---

## 6. Riscos de escopo

### `PRD-RVW-008` — Primeira entrega extensa para validação inicial de produto
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seção 7 e Seção 22) mostra que a primeira entrega declarada em `docs/inputs/prd.md` acumula simultaneamente: vitrine pública SEO, degustação sem login, fluxo completo de Pix com dupla verificação/reconciliação/revogação automática, limite de sessões simultâneas, vínculo de questões em duas camadas com exceções manuais, **versionamento em 3 níveis com recálculo retroativo de notas**, 2 formatos de simulado retomáveis, reporte de erros e backoffice completo com importação em lote e fila editorial de 6 critérios.
- **Impacto:** risco elevado de atraso na entrega útil, sobre-engenharia prematura (especialmente no recálculo retroativo de tentativas e na automação completa de cobrança) e demora para obter feedback de usuários reais antes da prova de Itaberaí – GO.
- **Recomendação objetiva:** validar explicitamente o fatiamento incremental proposto na Seção 17 (`Marco 1A` focado em estudo + acesso cortesia para testes reais; `Marco 1B` adicionando degustação pública + cobrança Pix + controles avançados) e reavaliar se o recálculo retroativo automático do Nível 2 de versionamento e o perfil separado `reviewer` são indispensáveis no primeiro marco.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** o Plano Técnico deve cobrir a arquitetura coerente para a primeira entrega completa e pode projetar fronteiras modulares que suportem o fatiamento em Marcos 1A e 1B no `DEVELOPMENT_PLAN.md`, desde que a priorização seja validada antes da decomposição de tarefas.

---

## 7. Critérios de aceite frágeis ou ausentes

### `PRD-RVW-009` — Cobertura incompleta e formulações subjetivas na Seção 18
- **Severidade:** `média`
- **Evidência:** em `docs/product/PRD.md` (Seção 18): (a) não há critérios de aceite verificáveis cobrindo os RNFs de desempenho em 4G e continuidade/recuperação de dados da Seção 11; (b) não há critério cobrindo a regra de **validade mínima de 180 dias** quando o concurso não possui data de prova definida (`RN04`); (c) não há critério verificando o fluxo de despublicação rápida **Notice & Takedown em até 24h** (`RN12`); e (d) os itens 18.1 (*"prévia adequada"*), 18.2 (*"aviso claro"*) e 18.7 (*"legível e utilizável"*) usam adjetivos qualitativos sem parâmetro objetivo de verificação.
- **Impacto:** dificulta homologação objetiva de desempenho, conformidade autoral e comportamento de validade em cenário sem data de prova.
- **Recomendação objetiva:** complementar os critérios de aceite na próxima atualização do PRD (ou na especificação de features e `QUALITY_PLAN.md`) com verificações objetivas para: (1) validade mínima de 180 dias sem `exam_date`; (2) despublicação de questão contestada via painel administrativo; (3) metas mensuráveis de carregamento em 4G e restauração de dados; e (4) parâmetros objetivos de layout mobile (sem rolagem horizontal em 360px, imagem e texto-base visíveis, Open Graph renderizando título/descrição/imagem).
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** os 10 critérios atuais já cobrem de forma verificável todo o núcleo funcional, comercial e de segurança necessário para orientar o Plano Técnico; as complementações podem ser incorporadas sem refazer a arquitetura.

---

## 8. Recomendações objetivas

1. **Formalizar as decisões de negócio da Seção 19 em um adendo curto (ou atualização do PRD):** fechar principalmente `CONF-01` (lançamento em pré-edital vs. pós-edital oficial), o fatiamento **Marco 1A / Marco 1B** (`PRD-RVW-008`) e se as preferências técnicas de `docs/inputs/prd.md` (Seções 8–10) são restrições obrigatórias ou sugestões revisáveis no Plano Técnico (Pergunta 7 da Seção 19.5).
2. **Persistir decisões verbais em `docs/inputs/`:** evitar dependência de `briefing fornecido na sessão` não versionado (`PRD-RVW-006`).
3. **Simplificar deliberadamente o primeiro marco se o objetivo imediato for teste prático rápido:** avaliar adiar recálculo retroativo automático de notas (Nível 2 de versionamento) e perfil dedicado `reviewer` para depois da validação inicial (`PRD-RVW-008`).
4. **Fechar regras pontuais de domínio antes de `pda:prepare`:** definir `AMB-01` (questão anulada), `AMB-03` (filtro de erros), `AMB-05` (escolaridade), `PRD-RVW-001` (validade do acesso cortesia) e `PRD-RVW-002` (questões em branco e abandono de simulado).
5. **Reforçar critérios de homologação no `QUALITY_PLAN.md` e nas Feature Specs:** cobrir validade mínima de 180 dias sem data de prova, fluxo de Notice & Takedown, metas de 4G/360px e recuperação de backup (`PRD-RVW-009`).

---

## 9. Perguntas para validação humana

1. **Enquadramento de lançamento (`CONF-01` / `PRD-RVW-004`):** confirma que a plataforma suportará publicação em modo **pré-edital** (com banca provável, data de prova opcional e aviso na vitrine) antes do edital oficial de Itaberaí – GO?
2. **Fatiamento do escopo (`PRD-RVW-008`):** confirma dividir a execução em **Marco 1A (Estudo + Acesso Cortesia para validação prática)** seguido do **Marco 1B (Degustação + Pix R$ 19,90 + controles avançados)**, e deseja manter ou simplificar o recálculo retroativo de notas e o perfil separado `reviewer` no início?
3. **Regras de domínio em aberto (`PRD-RVW-001`, `PRD-RVW-002`, `PRD-RVW-005`):**
   - Qual a regra para **questão anulada** em simulados antigos (conta ponto para todos ou exclui do cálculo)?
   - No filtro **"somente que errei"**, a questão sai da lista ao ser acertada depois? Questões deixadas em branco no simulado contam como erro?
   - A compatibilidade de **escolaridade** no vínculo automático é exata ou cumulativa?
   - O **acesso cortesia** tem prazo manual configurável e bloqueia ou permite compra posterior?
4. **Preferências técnicas da fonte (`PRD.md` Seção 19.5, Pergunta 7):** para a entrada no `pda:architecture`, as escolhas técnicas contidas em `docs/inputs/prd.md` (Seções 8–10) devem ser tratadas como **restrições obrigatórias** ou como **referência revisável** buscando máxima simplicidade operacional?

---

## Conclusão obrigatória

`aprovado com ressalvas`
