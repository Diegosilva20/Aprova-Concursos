# Revisão Crítica do PRD — Aprova Concursos

## Cabeçalho da revisão

- **Produto:** Aprova Concursos
- **Versão do PRD revisada:** 2.0 (PRD canônico PDA — `docs/product/PRD.md`, data 2026-12-26, reemitido a partir da fonte `prd.md` v1.0)
- **Data da revisão:** 2026-12-26
- **Revisor:** Revisor crítico de produto (Contrato PDA P-02)
- **Fontes verificadas:**
  - `docs/product/PRD.md` — **verificada** (leitura integral; 421 linhas; versão 2.0).
  - `docs/inputs/prd.md` — **verificada** (leitura integral; versão 1.0; 785 linhas; 24.800 bytes; SHA-256 `dc16d41dd328e0815d36b329720cd91389f94ea72b9844d1c2ca3a37ddb27aae`).
  - `docs/inputs/ARCHITECTURE_STANDARDS.md` — **descartada por ser técnica ou não pertinente** (leitura integral confirmou tratar-se de template técnico inicial em branco com placeholders `a definir`/`TODO`, sem autoridade de produto).
- **Fontes não verificadas:**
  - Nenhuma fonte essencial declarada no PRD permaneceu ausente ou ilegível. *(Nota: a instrução verbal da sessão de 2026-12-26 referenciada apenas em `DEC-PROD-01` restringe-se à decisão de reemitir o PRD sobre a fonte v1.0 versionada no repositório, sem introduzir requisitos de negócio fora de `docs/inputs/prd.md`.)*
- **Conclusão:** `bloqueado`

---

## 1. Pontos fortes

- **Fidelidade rigorosa à fonte v1.0 sem contaminação de versões descartadas:** todas as regras de negócio (`RN01`–`RN12`), perfis, jornadas, riscos e decisões (`DEC-PROD-02`–`DEC-PROD-07`) em `docs/product/PRD.md` derivam diretamente de `docs/inputs/prd.md` (v1.0), sem importar silenciosamente regras das versões v2.0/v3.0 descartadas ou de sessões anteriores.
- **Segregação disciplinada entre produto e arquitetura:** o PRD isolou as sugestões de stack (Seção 8 da fonte), nomes físicos de tabelas (Seção 9 da fonte) e menções a protocolos/mecanismos técnicos (`webhook`, `hash`, consultas de banco) para deliberação exclusiva no Plano Técnico (`DEC-PROD-08`).
- **Transparência exemplar sobre inconsistências e lacunas da fonte:** em vez de mascarar problemas da v1.0, a Seção 19 catalogou explicitamente 6 conflitos internos (`CONF-01`–`CONF-06`), 7 ambiguidades (`AMB-01`–`AMB-07`) e 12 lacunas (`LAC-01`–`LAC-12`), diferenciando claramente visão completa (Seção 6), primeira entrega declarada (Seção 7) e fatiamento sugerido (Seção 17).
- **Rastreabilidade clara da reemissão:** o cabeçalho e a Seção 20 (`DEC-PROD-01`) registram de forma auditável o motivo pelo qual a versão canônica anterior (`v1.0`, derivada de `prd.md` v3.0) foi substituída.

---

## 2. Lacunas de negócio

### `PRD-RVW-001` — Regras comerciais e de ciclo de vida de acesso ausentes para a primeira entrega (`LAC-01`, `LAC-02`, `LAC-03`)
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seção 10 `RN05` e Seção 19.3 `LAC-01`, `LAC-02`, `LAC-03`) e `docs/inputs/prd.md` (Seção 4.3 linhas 161–163 e RF10 linha 450). A própria fonte declara que a validade do acesso *"deverá ser definida antes da comercialização"* sem definir a regra nem o tratamento em caso de adiamento de prova; igualmente inexistem regras para tentativa de recompra de cargo já ativo e para política de reembolso (CDC Art. 49) e revogação automática de acesso em estornos/chargebacks.
- **Impacto:** alto risco jurídico (Código de Defesa do Consumidor), cobrança duplicada e retrabalho estrutural na modelagem de direitos de acesso, estados de pedido/pagamento e rotinas de expiração/revogação.
- **Recomendação objetiva:** definir explicitamente no PRD: (a) fórmula de validade padrão do acesso e comportamento em caso de adiamento da prova; (b) bloqueio ou regra de extensão em tentativa de compra duplicada de cargo ativo; e (c) política de reembolso (7 dias / CDC) com revogação automática do acesso e preservação do histórico financeiro.
- **Bloqueia a próxima etapa:** `sim`
- **Justificativa da decisão de bloqueio:** o ciclo de vida de direitos de acesso, expiração e estorno molda diretamente os contratos de pagamento, estados de pedido e regras de autorização que o Plano Técnico precisa especificar sem suposições.

### `PRD-RVW-002` — Indefinição estrutural do acervo de questões, pesos do edital e impacto de correções sobre o histórico (`LAC-05`, `LAC-06`, `CONF-05`)
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seção 19.1 `CONF-05` e Seção 19.3 `LAC-05`, `LAC-06`) e `docs/inputs/prd.md` (RF03, RF05, RF06, RF10 linha 433, Seção 9 linha 570 e Seção 12 passo 5). A fonte não informa se as questões suportam imagens, textos-base compartilhados, formatação rica e quais tipos de alternativa existem (4/5 alternativas, Certo/Errado); exige levantar pesos do edital em Itaberaí (Seção 12) sem refletir pontuação ponderada em RF03/RF06; e permite corrigir gabaritos (RF10) exigindo ao mesmo tempo nunca sobrescrever resultados históricos (Seção 9), sem definir se notas passadas são recalculadas, preservadas ou sinalizadas.
- **Impacto:** afeta diretamente a modelagem do banco de questões, a necessidade de armazenamento de mídia, o motor de cálculo de pontuação e a estratégia de versionamento/integridade do histórico de tentativas.
- **Recomendação objetiva:** fechar no PRD: (a) formatos de questão e suportes de mídia obrigatórios no MVP (4/5 alternativas, Certo/Errado, imagens, textos-base compartilhados); (b) se o cálculo de simulado no MVP usa pontuação simples, ponderada por pesos do edital ou ambos; e (c) política de efeito sobre tentativas passadas quando um gabarito é corrigido ou uma questão é anulada.
- **Bloqueia a próxima etapa:** `sim`
- **Justificativa da decisão de bloqueio:** a ausência dessas regras impede desenhar responsavelmente o modelo lógico de domínio (acervo, mídia, tentativas e cálculo de nota) no Plano Técnico sem adivinhar requisitos centrais do produto.

### `PRD-RVW-003` — Ausência de critério operacional de direitos autorais para provas anteriores e obras de terceiros (`LAC-04`)
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seção 10 `RN08`, Seção 14 e Seção 19.3 `LAC-04`) e `docs/inputs/prd.md` (Seção 1.3 item 2, RF05 linha 304 e Seção 12 passos 6–7). A proposta de valor e o plano de lançamento apoiam-se fortemente em questões de provas anteriores da banca *"quando houver autorização de uso"*, mas não há diretriz sobre como obter/comprovar autorização, como tratar obras protegidas de terceiros em enunciados (tirinhas, charges, textos jornalísticos/literários) nem fluxo de contestação/retirada.
- **Impacto:** risco jurídico relevante e possibilidade real de travamento na montagem do banco inicial de Itaberaí – GO caso a banca não conceda autorização expressa.
- **Recomendação objetiva:** definir a estratégia editorial predominante (ex.: priorizar questões autorais/assistidas por IA sobre legislação pública e textos livres vs. provas públicas) e estabelecer uma regra objetiva de remoção rápida de conteúdo contestado.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** o desenho técnico consegue suportar campos de origem, referência e despublicação de questões independentemente da política editorial final; porém, essa definição é obrigatória antes da produção do acervo e da abertura comercial.

### `PRD-RVW-004` — Lacunas operacionais, de governança de contas e de mensuração (`LAC-07` a `LAC-12`)
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` (Seções 5.2, 11, 12.1 e 19.3 `LAC-07`–`LAC-12`) e `docs/inputs/prd.md` (Seção 2.3, RF10, RNF03, RNF06). Faltam definições sobre controle contra compartilhamento de contas e critérios objetivos para suspensão (`LAC-07`), eventual perfil administrativo intermediário (`LAC-08`), prazos e metas numéricas de conversão/engajamento/retenção/satisfação além de volume mínimo de questões por cargo (`LAC-09`), suporte/enquadramento fiscal/detalhe de exclusão LGPD (`LAC-10`), requisitos de descoberta orgânica/compartilhamento (`LAC-11`) e fluxo esperado para importação em lote de questões (`LAC-12`).
- **Impacto:** aumenta incerteza operacional, dificulta priorização de recursos administrativos e enfraquece a capacidade de medir se a validação em Itaberaí foi bem-sucedida.
- **Recomendação objetiva:** fechar ao menos `LAC-07` (limite de sessões/compartilhamento), `LAC-08` (perfis) e `LAC-12` (importação/revisão editorial) antes ou durante o Plano Técnico, e definir `LAC-09`/`LAC-10`/`LAC-11` antes da homologação comercial.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** são lacunas relevantes de operação e métricas, mas que não invalidam o núcleo funcional do produto nem impedem iniciar a arquitetura após o desbloqueio dos achados bloqueantes.

---

## 3. Ambiguidades

### `PRD-RVW-005` — Ambiguidades estruturais de produto com impacto direto na arquitetura (`AMB-01`, `AMB-04`, `AMB-05`, `AMB-06`, `AMB-07`)
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seção 19.2 `AMB-01`, `AMB-04`, `AMB-05`, `AMB-06`, `AMB-07`) e `docs/inputs/prd.md` (Cabeçalho linha 6, Seção 4.3, RF04, RF05, RF06, RNF01, Seção 9 linha 568 e Seção 10). Cinco decisões estruturais estão ambíguas na fonte:
  1. **Acesso público vs. autenticado (`AMB-01`):** Seção 4.3 mistura cadastro e visualização do catálogo no acesso gratuito, enquanto a Seção 10 exige conta apenas antes do pagamento (passo 7).
  2. **Meios de pagamento iniciais (`AMB-04`):** RF04 cita cartão apenas como *"se disponibilizado pelo provedor"*, deixando em aberto se o lançamento começa apenas com Pix ou Pix + cartão.
  3. **Sigilo de gabarito e fim do tempo (`AMB-05`):** RF06 manda exibir gabarito ao finalizar, mas não define sigilo estrito durante a prova nem o que ocorre quando o cronômetro zera.
  4. **Significado de "PWA" (`AMB-06`):** o cabeçalho classifica o produto como PWA, mas RNF01 descreve apenas responsividade — sem esclarecer se exige instalabilidade e/ou **funcionamento offline**.
  5. **Reutilização do banco entre cargos/concursos (`AMB-07`):** RF05 organiza questões por concurso e cargo, enquanto a Seção 9 pede reutilização entre simulados compatíveis, sem definir se o acervo é acoplado por cargo ou compartilhado entre cargos/municípios.
- **Impacto:** escolhas opostas (especialmente modo offline em `AMB-06` e acervo compartilhado vs. acoplado em `AMB-07`) alteram drasticamente a arquitetura de aplicação, sincronização cliente-servidor, segurança de gabarito e modelagem de dados.
- **Recomendação objetiva:** responder objetivamente às cinco ambiguidades em uma revisão do PRD antes do Plano Técnico (ex.: confirmar catálogo público sem login, definir Pix apenas vs. Pix + cartão, explicitar sigilo de gabarito e encerramento automático ao expirar o tempo, descartar ou confirmar modo offline e definir modelo de compartilhamento de questões).
- **Bloqueia a próxima etapa:** `sim`
- **Justificativa da decisão de bloqueio:** modo offline (`AMB-06`), arquitetura de compartilhamento do banco de questões (`AMB-07`) e fronteira entre áreas públicas e autenticadas (`AMB-01`) são decisões arquiteturais fundacionais que não podem ser inferidas pela equipe técnica.

### `PRD-RVW-006` — Ambiguidade de precificação fixa vs. variável por cargo (`AMB-03`)
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` (Seção 19.2 `AMB-03`) e `docs/inputs/prd.md` (Cabeçalho *"a partir de R$ 19,90"*, Seção 4.1 *"Preço inicial: R$ 19,90"*, RF10 *"Definir preço"* vs. Seções 10 e 18 indicando *"R$ 19,90"*).
- **Impacto:** baixo impacto arquitetural se o preço for configurável por cargo, mas gera risco de inconsistência na comunicação comercial e nas regras de exibição da vitrine.
- **Recomendação objetiva:** confirmar que o preço é configurável por cargo no painel administrativo e definir se no lançamento de Itaberaí todos os cargos usarão o valor padrão de R$ 19,90.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** suportar preço configurável por cargo atende ambos os cenários sem custo arquitetural relevante.

---

## 4. Regras aparentemente inferidas sem evidência

`Nenhum achado com as fontes verificadas.`

*Alcance da verificação:* auditoria integral das 22 seções de `docs/product/PRD.md` (421 linhas) em confronto direto com `docs/inputs/prd.md` v1.0 (785 linhas). Todas as regras `RN01`–`RN12` e requisitos de escopo possuem referência explícita na fonte; o fatiamento da Seção 17 está claramente rotulado como recomendação pendente de validação, e a decisão `DEC-PROD-01` documenta explicitamente a instrução de reemissão do dono do produto sem introduzir regras de negócio não sustentadas.

---

## 5. Decisões técnicas indevidas

### `PRD-RVW-007` — Resíduos pontuais de vocabulário técnico/operacional no texto de produto
- **Severidade:** `baixa`
- **Evidência:** `docs/product/PRD.md` Seção 11 (RNF05, linha 208: menção a *"Metas de SLA/RPO/RTO"*) e Seção 19.3 (`LAC-11`, linha 358: menção a *"SEO / Open Graph"*).
- **Impacto:** baixo; não impõe linguagem, framework, banco, protocolo ou hospedagem, apenas utiliza siglas técnicas/operacionais em trechos de produto.
- **Recomendação objetiva:** ao atualizar o PRD após a resolução dos bloqueios, substituir por linguagem puramente observável de negócio (ex.: *"metas de disponibilidade e recuperação de dados"* e *"descoberta em buscadores e prévia de compartilhamento em redes sociais"*).
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** não restringe nem distorce qualquer decisão do Plano Técnico.

---

## 6. Riscos de escopo

### `PRD-RVW-008` — Fronteira do MVP indefinida e internamente contraditória na fonte v1.0 (`CONF-01` a `CONF-06` e `AMB-02`)
- **Severidade:** `alta`
- **Evidência:** `docs/product/PRD.md` (Seções 7, 19.1 `CONF-01`–`CONF-06`, 19.2 `AMB-02` e 22) e `docs/inputs/prd.md` (Seções 1.3, 2.3, 4.3, 6 RF05–RF09, 10, 11, 14 e 16). Seis conflitos diretos deixam indefinido o que entra ou fica de fora da primeira entrega:
  1. **IA na primeira entrega (`CONF-01`):** RF09 e Seção 10 colocam explicações/recomendações/geração com IA no fluxo principal, mas a Seção 11 adia *"Professor com IA"*, *"Recomendações personalizadas"* e *"Análise avançada do perfil da banca"* sem esclarecer se há IA em tempo real ou apenas interna/editorial no MVP.
  2. **Revisão de questões (`CONF-02`):** RF08 (favoritas, erradas, refazer questões e lista pessoal) não aparece nem nos itens obrigatórios nem nos posteriores da Seção 11.
  3. **Demonstração gratuita (`CONF-03`):** prometida no acesso gratuito (Seção 4.3), mas ausente de RF02/RF03, Fluxo (Seção 10), MVP (Seção 11) e Critérios de aceite (Seção 16).
  4. **Sinalização de questões e avaliações (`CONF-04`):** exigidas como indicadores no painel administrativo (Seções 2.3 e 14), porém sem nenhum requisito funcional que permita ao candidato reportar erros ou avaliar o preparatório.
  5. **Treino avulso vs. simulados (`CONF-06`):** Seção 10 e Critério 7 mencionam responder questões separadamente de simulados, mas não existe RF descrevendo um modo de estudo livre com retorno imediato.
  6. **Formatos de simulado (`AMB-02`):** RF06 lista 6 formatos e 5 filtros, enquanto a Seção 11 resume o MVP em *"Simulados cronometrados"*.
- **Impacto:** risco elevado de construir funcionalidades erradas, subestimar ou superestimar o MVP (especialmente quanto a custos/arquitetura de IA e modos de prática) e desperdiçar esforço no Plano Técnico e no Roadmap.
- **Recomendação objetiva:** fechar uma matriz explícita **"Entra no MVP vs. Fica para Fase 2"** para os 6 pontos acima (`CONF-01`–`CONF-04`, `CONF-06` e `AMB-02`) e decidir se o MVP será entregue de uma vez ou fatiado conforme a Seção 17.
- **Bloqueia a próxima etapa:** `sim`
- **Justificativa da decisão de bloqueio:** o contrato PDA P-02 determina conclusão `bloqueado` quando o **escopo central está indefinido**; hoje não é possível definir no Plano Técnico se a primeira entrega inclui IA em runtime, modo de estudo livre, revisão/favoritas, demonstração pública, reporte de erro ou quais formatos de simulado.

---

## 7. Critérios de aceite frágeis ou ausentes

### `PRD-RVW-009` — Critérios de aceite incompletos e com termos qualitativos pendentes na Seção 18
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` Seção 18 (itens 1 a 9) e `docs/inputs/prd.md` Seção 16 (itens 1 a 15). Embora o PRD canônico tenha tornado os critérios da fonte mais verificáveis (incluindo confirmação confiável de pagamento, validade e LGPD), persistem: (a) parâmetros qualitativos sem limite objetivo no item 8 (*"sem quebra de layout"* sem largura mínima de tela e *"mensagens claras"*); (b) ausência de critérios verificáveis para desempenho (RNF02) e recuperação de dados/backups (RNF05); e (c) ausência de critérios para comportamentos críticos ainda não fechados na fonte (sigilo do gabarito durante o simulado, encerramento por tempo expirado, demonstração gratuita, reembolso/revogação e correção de gabarito).
- **Impacto:** dificulta homologação objetiva do MVP e cria risco de divergência entre expectativa do dono do produto e entrega validada.
- **Recomendação objetiva:** ao atualizar o PRD com as decisões da Seção 19, incluir critérios objetivos cobrindo viewport mínimo mobile, sigilo do gabarito, expiração do cronômetro, reembolso/revogação, demonstração (se incluída), correção de gabarito e parâmetros mínimos de desempenho/backup.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** os critérios serão naturalmente fechados junto com a atualização do PRD que resolver os 4 achados bloqueantes (`PRD-RVW-001`, `PRD-RVW-002`, `PRD-RVW-005` e `PRD-RVW-008`).

---

## 8. Recomendações objetivas

1. **Resolver os 4 achados bloqueantes em uma única rodada de decisões do dono do produto** (usando o Bloco A da Seção 9 abaixo):
   - fechar a matriz real do MVP (`PRD-RVW-008`: IA, modo estudo avulso, formatos de simulado, RF08 revisão/favoritas, demonstração gratuita, reporte de erro e avaliações);
   - definir ciclo de vida comercial (`PRD-RVW-001`: validade do acesso/adiamento, recompra duplicada e reembolso/revogação CDC);
   - definir estrutura do acervo e notas (`PRD-RVW-002`: formatos/mídia das questões, pesos do edital e efeito de correção/anulação de gabarito);
   - resolver as 5 ambiguidades arquiteturais (`PRD-RVW-005`: catálogo público sem login, Pix vs. Pix + cartão, sigilo/expiração do simulado, PWA com ou sem modo offline e banco compartilhado vs. acoplado por cargo).
2. **Decidir, na mesma rodada, os pontos de alto impacto comercial não bloqueantes:** estratégia prática de direitos autorais de provas anteriores e eventual diferencial em legislação municipal (`PRD-RVW-003`), além de controle de compartilhamento de conta e precificação (`PRD-RVW-004` e `PRD-RVW-006`).
3. **Atualizar a fonte de negócio (`docs/inputs/prd.md` ou adendo versionado em `docs/inputs/`) e reexecutar `$pda-prd`** incorporando apenas as decisões explicitamente aprovadas por você, corrigindo também os critérios de aceite (`PRD-RVW-009`) e os resíduos terminológicos (`PRD-RVW-007`).
4. **Reexecutar `$pda-prd-review` (P-02)** até obter conclusão `aprovado` ou `aprovado com ressalvas` (zero bloqueios).
5. **Somente após o desbloqueio do PRD**, revisar ou regerar o `TECHNICAL_PLAN.md` (`$pda-architecture`) e os documentos subsequentes (`DEVELOPMENT_PLAN.md`, `QUALITY_PLAN.md`, `TASK_BREAKDOWN.md`), que atualmente ainda refletem o PRD anterior baseado na v3.0.

---

## 9. Perguntas para validação humana

### Bloco A — Decisões bloqueantes (indispensáveis antes do Plano Técnico)

1. **Matriz real do MVP (`PRD-RVW-008`):** para a primeira entrega, confirme **SIM (entra no MVP)** ou **NÃO (fica para depois)** para cada item abaixo:
   - (a) **Modo Estudo livre** (responder questões avulsas com feedback imediato) além do Modo Simulado?
   - (b) Quais dos **6 formatos de simulado** (completo, disciplina, assunto, personalizado, aleatório, provas anteriores) entram no MVP?
   - (c) **Revisão de questões (RF08):** favoritas, erradas e lista pessoal entram no MVP?
   - (d) **Demonstração gratuita de questões:** entra no MVP? Se sim, quantas questões e sem exigir login?
   - (e) **Botão de sinalizar/reportar erro** em questão e **avaliação do preparatório** entram no MVP?
   - (f) **IA no MVP:** fica apenas nos bastidores (produção/explicação revisada antes de publicar, sem custo por aluno) ou haverá recurso de IA em tempo real para o aluno?
2. **Regras comerciais e acesso (`PRD-RVW-001` e `PRD-RVW-005`):**
   - Qual a regra de **validade do acesso** (ex.: dias após a prova, mínimo de dias corridos, ou prazo fixo) e o que ocorre se a prova for adiada?
   - O sistema deve **bloquear recompra duplicada** de cargo ativo?
   - Deve adotar **reembolso CDC (7 dias)** com **revogação automática de acesso** em estorno/chargeback?
   - O lançamento começa **apenas com Pix** ou **Pix + cartão de crédito**?
   - O catálogo de concursos/cargos é **público sem login** (pedindo conta apenas para comprar/estudar)?
3. **Acervo, pontuação e histórico (`PRD-RVW-002` e `PRD-RVW-005`):**
   - Quais formatos de questão entram no MVP (múltipla escolha 4/5 alternativas, Certo/Errado, imagens no enunciado/alternativas, textos-base compartilhados)?
   - O banco de questões será **compartilhado/reutilizável** entre cargos e futuros concursos ou exclusivo por concurso/cargo?
   - Os simulados do MVP precisam calcular **nota ponderada pelos pesos do edital** ou apenas pontuação simples inicialmente?
   - Ao corrigir gabarito ou anular uma questão já respondida, o que ocorre com as notas anteriores (mantém histórico congelado com aviso, ou recalcula notas)?
   - Durante o simulado o gabarito permanece **100% sigiloso** até finalizar, e ao zerar o cronômetro o simulado é **finalizado automaticamente** com as respostas salvas?
4. **Escopo de "PWA" (`PRD-RVW-005`):** o produto no MVP precisa apenas ser **web responsivo (eventualmente instalável na tela inicial)** ou exige **funcionamento offline real**?

### Bloco B — Decisões importantes (não bloqueiam a arquitetura inicial, mas orientam produto e lançamento)

5. **Direitos autorais e diferencial de conteúdo (`PRD-RVW-003`):** como deseja lidar com provas anteriores (priorizar questões autorais/revisadas + legislação pública e evitar obras protegidas de terceiros; ter regra de remoção rápida)? Deseja incluir foco explícito em **Legislação Municipal e Conhecimentos Locais**?
6. **Segurança comercial e gestão (`PRD-RVW-004` e `PRD-RVW-006`):** deseja limite de sessões simultâneas contra compartilhamento de conta? O preço será único de R$ 19,90 em Itaberaí (mantendo campo configurável por cargo)? Basta apenas o perfil `Administrador` além de `Candidato` no início?
7. **Fatiamento e stack de referência (`PRD.md` Seção 17 e Seção 19.5):** deseja fatiar a execução (ex.: núcleo de estudo primeiro e cobrança depois) ou manter entrega única? Confirma que as tecnologias sugeridas na Seção 8 da v1.0 são apenas referência revisável no `pda:architecture`?

---

## Conclusão obrigatória

`bloqueado`
