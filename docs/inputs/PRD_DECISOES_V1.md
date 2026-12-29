# Adendo de Decisões de Produto — Aprova Concursos (v1.0)

- **Produto:** Aprova Concursos
- **Documento:** Adendo de decisões de negócio sobre `docs/inputs/prd.md` (v1.0)
- **Versão:** 1.0
- **Data:** 2026-12-29
- **Autoridade:** Dono do produto (decisões validadas diretamente em sessão estruturada de fechamento de lacunas sobre os achados `PRD-RVW-001` a `PRD-RVW-009` de `docs/product/PRD_REVIEW.md` e a Seção 19 de `docs/product/PRD.md` v2.0)
- **Relação com `docs/inputs/prd.md`:** Este adendo **complementa e desambigua** `docs/inputs/prd.md` (v1.0), preservando o documento original intacto para rastreabilidade histórica. Em caso de conflito interno na v1.0, prevalecem as definições explícitas registradas abaixo.

---

## 1. Fronteira oficial do MVP (Primeira entrega comercial)

- **DEC-01 — Modos de estudo (`CONF-06`):** O MVP inclui dois modos complementares para candidatos com acesso ativo:
  1. **Modo Estudo livre:** resolução de questões avulsas filtradas por disciplina e assunto, com correção e explicação exibidas imediatamente após cada resposta.
  2. **Modo Simulado cronometrado:** sessão cronometrada com sigilo de gabarito durante a execução e correção completa ao finalizar.
- **DEC-02 — Formatos de simulado (`AMB-02`):** O MVP inclui **Simulado Completo** (espelhando a estrutura de disciplinas, quantidades e pesos do edital) e **Simulado Personalizado** (com filtros de disciplina, assunto, quantidade de questões, dificuldade e inclusão ou exclusão de questões já respondidas), além da possibilidade de o administrador publicar cadernos pré-montados ou provas anteriores completas como simulados.
- **DEC-03 — Revisão de questões / RF08 (`CONF-02`):** O módulo de revisão entra **completo no MVP**: marcar/desmarcar questões favoritas, consultar e refazer questões respondidas incorretamente (Caderno de Erradas), consultar explicações e criar/gerenciar listas pessoais de revisão.
- **DEC-04 — Papel da IA e recomendações de revisão (`CONF-01`):**
  - Na primeira entrega, a **Inteligência Artificial opera exclusivamente nos bastidores (fluxo editorial)** para apoiar a elaboração e revisão de questões e explicações didáticas antes da publicação, sem chamadas ao vivo por aluno e sem custo variável por uso estudantil.
  - As **recomendações de revisão no MVP** são geradas por **regras objetivas de desempenho** (destacando disciplinas e assuntos com menor percentual de aproveitamento do candidato).
  - Recursos de IA interativos ou avançados voltados diretamente ao aluno (Professor com IA, recomendações personalizadas avançadas e análise avançada do perfil da banca) permanecem fora do MVP (Fase 2+).
- **DEC-05 — Qualidade e feedback do candidato (`CONF-04`):** O MVP inclui duas funcionalidades enxutas para alimentar os indicadores de qualidade do painel administrativo:
  1. **Reportar erro na questão:** ação disponível ao candidato com seleção de motivo e campo de observação curta.
  2. **Avaliação do preparatório:** nota simples de 1 a 5 estrelas com comentário opcional.

---

## 2. Acesso público, demonstração gratuita e experiência móvel

- **DEC-06 — Acesso público e demonstração gratuita (`AMB-01` e `CONF-03`):**
  - O catálogo de concursos, a listagem de cargos e a página de apresentação de cada preparatório são **públicos sem exigência de cadastro ou login**.
  - Cada cargo disponibiliza uma **demonstração gratuita de 5 questões sem exigir login**, permitindo responder e visualizar gabarito e explicação imediatamente (sem persistência de histórico); a criação de conta/autenticação é solicitada para concluir compra ou acessar o preparatório pago.
- **DEC-07 — Escopo de plataforma móvel / "PWA" (`AMB-06`):** No MVP, a referência a "PWA" significa **aplicação web responsiva focada em celular (mobile-first) com suporte básico à instalação na tela inicial**, exigindo conexão ativa à internet. **Modo offline real está explicitamente fora do MVP.**
- **DEC-08 — Descoberta orgânica e compartilhamento (`LAC-11`):** As páginas públicas de concursos e cargos devem nascer preparadas para descoberta em buscadores (endereços amigáveis, títulos e descrições claros por concurso e cargo) e prévia enriquecida de compartilhamento em mensageiros e redes sociais (como WhatsApp, Instagram e Facebook).

---

## 3. Modelo comercial, pagamentos e ciclo de vida do acesso

- **DEC-09 — Meios de pagamento iniciais (`AMB-04`):** **Pix e Cartão de crédito** são obrigatórios desde o lançamento do MVP, mantendo pagamento único sem mensalidade obrigatória e liberação exclusivamente após confirmação confiável do provedor de pagamento.
- **DEC-10 — Precificação por cargo (`AMB-03`):** O preço é **configurável por cargo** no painel administrativo, adotando o valor padrão inicial de **R$ 19,90** para os cargos do concurso da Prefeitura de Itaberaí – GO.
- **DEC-11 — Regra de validade do acesso e adiamento de prova (`LAC-01`):**
  - A validade padrão de cada preparatório adquirido é **até 30 dias após a data prevista da prova, com garantia mínima (piso) de 180 dias corridos a partir da data da compra**, permanecendo ajustável por cargo no painel administrativo.
  - Em caso de **adiamento ou suspensão da prova**, a data de expiração dos acessos ativos do concurso acompanha automaticamente a nova data oficial definida.
- **DEC-12 — Recompra duplicada e política de reembolso/estorno (`LAC-02` e `LAC-03`):**
  - **Bloqueio de recompra ativa:** um candidato que já possui acesso ativo a um cargo é impedido de iniciar nova compra para o mesmo cargo (sendo redirecionado ao preparatório); nova compra somente é permitida se o acesso estiver expirado ou revogado.
  - **Reembolso CDC (Art. 49 — 7 dias) e chargeback:** o candidato tem direito ao reembolso integral em até 7 dias corridos após a compra, solicitado por meio do canal de suporte/administração; sempre que o provedor de pagamento confirmar um **estorno ou chargeback**, o sistema **revoga automaticamente o acesso** correspondente, preservando integralmente os registros financeiros e de auditoria.
- **DEC-13 — Operação pré-edital e retificações:**
  - A plataforma pode disponibilizar e comercializar preparatórios em **modo Pré-Edital**, exibindo aviso explícito ao candidato de que o conteúdo toma por base o último edital ou referência anterior e garantindo **atualização gratuita** quando o edital oficial ou eventuais retificações forem publicados.
  - Caso um cargo vendido em pré-edital seja cancelado ou não contemplado no edital definitivo, o comprador tem direito à **troca gratuita para outro cargo do concurso ou reembolso integral**.
- **DEC-14 — Concessão manual de acesso para testadores/cortesia (ampliação de RF10):** O painel administrativo deve oferecer uma ação explícita para **conceder acesso manual (cortesia/teste)** a um usuário cadastrado para um cargo específico, exigindo motivo e prazo de validade, com registro obrigatório em auditoria e **separação nas métricas comerciais** (acessos de cortesia não entram em faturamento bruto, quantidade de vendas pagas ou ticket médio).

---

## 4. Estrutura do acervo, pontuação, simulados e direitos autorais

- **DEC-15 — Compartilhamento do banco de questões (`AMB-07`):** O banco de questões nasce **desacoplado e compartilhável** entre cargos e concursos (organizado por disciplina, assunto, banca e escolaridade), com vínculo opcional a concurso e/ou cargo específico para questões de conhecimentos locais ou estritamente específicos.
- **DEC-16 — Formatos de questão e mídia obrigatórios no MVP (`LAC-06`):** O MVP suporta **múltipla escolha com 4 ou 5 alternativas**, questões de **Certo/Errado**, **formatação de texto básica** (negrito, itálico, listas e tabelas simples), **imagem no enunciado** e **texto-base compartilhado** entre múltiplas questões. Imagens nas alternativas ficam fora do MVP.
- **DEC-17 — Pesos do edital e pontuação dos simulados (`CONF-05`):**
  - Cada disciplina vinculada a um cargo possui **peso configurável** (padrão = `1`), exibido ao candidato na página do cargo (RF03).
  - No **Simulado Completo** (espelho do edital), o resultado exibe **pontuação ponderada pelos pesos** além de acertos, erros e percentual de aproveitamento; nos **simulados personalizados**, exibe pontuação simples (acertos/erros) e percentual de aproveitamento.
- **DEC-18 — Sigilo do gabarito, expiração e interrupção de simulado (`AMB-05`):**
  - Durante a execução de qualquer simulado cronometrado, **gabarito e explicações permanecem 100% sigilosos** até a finalização.
  - Quando o cronômetro zera, o simulado é **finalizado automaticamente** computando todas as respostas salvas até o momento (questões não respondidas ficam em branco).
  - O **cronômetro é contínuo** (fiel à prova real): se o candidato fechar a tela ou sair e retornar dentro do prazo, retoma o simulado de onde parou com respostas preservadas; se o prazo tiver expirado enquanto ausente, o simulado é finalizado automaticamente.
  - O candidato pode manter **no máximo 1 simulado em andamento por cargo** (podendo finalizar ou descartar o atual antes de iniciar outro).
- **DEC-19 — Correção de gabarito ou anulação de questão já respondida (`LAC-05`):** Quando uma questão já respondida tem o gabarito corrigido ou é anulada pela administração, as **tentativas históricas permanecem congeladas** (sem sobrescrever pontuações passadas), mas exibem um **aviso/selo visual claro** ("gabarito atualizado" ou "questão anulada") na consulta da tentativa antiga; novas tentativas e simulados já utilizam o gabarito corrigido e não sorteiam questões anuladas.
- **DEC-20 — Direitos autorais e estratégia editorial (`LAC-04`):**
  - O acervo combina **maioria de questões de provas anteriores divulgadas publicamente pela banca organizadora** — sempre com crédito explícito de banca, órgão, cargo e ano e com **explicações 100% próprias/originais** (nunca copiadas de terceiros) — complementado por **questões autorais e assistidas por IA revisadas**, especialmente para preencher lacunas e oferecer **destaque editorial em Legislação Municipal e Conhecimentos Locais**.
  - Obras protegidas de terceiros embutidas em provas (como charges, tirinhas e textos literários ou jornalísticos pagos sem autorização) devem ser evitadas/filtradas na curadoria.
  - A plataforma exibe **aviso legal claro** de independência em relação às bancas organizadoras e mantém canal de contestação com compromisso operacional de **remoção rápida em até 24h a 48h** de qualquer conteúdo questionado.

---

## 5. Segurança de contas, gestão editorial, operação, métricas e execução

- **DEC-21 — Proteção contra compartilhamento de conta e verificação de e-mail (`LAC-07` e RF01):**
  - Limite de **1 sessão ativa simultânea por conta**: um novo login desconecta automaticamente a sessão anterior.
  - A suspensão administrativa justificada de conta/acesso aplica-se a casos objetivos de abuso recorrente, fraude de pagamento ou violação dos Termos de Uso, sempre registrada em auditoria.
  - A **verificação de e-mail é obrigatória no cadastro** (via link ou código enviado ao e-mail informado) antes de acessar a conta autenticada ou concluir compras, garantindo recuperação de senha e envio confiável de comprovantes.
- **DEC-22 — Perfis de usuário no MVP (`LAC-08`):** Apenas dois perfis existem na primeira entrega: **`Candidato`** (gratuito ou comprador) e **`Administrador`**. Perfis intermediários (como Editor/Revisor ou Suporte) ficam para a Fase 2.
- **DEC-23 — Importação em lote e ciclo editorial (`LAC-12`):**
  - O painel administrativo oferece **importação em lote via arquivo estruturado (JSON ou CSV)** com validação prévia de campos obrigatórios (extração a partir de PDFs de provas e gabaritos é realizada fora do painel no MVP; upload direto de PDF no painel fica para a Fase 2).
  - Toda questão segue um **ciclo editorial explícito** com estados: **`Em revisão`** (padrão para questões importadas ou geradas, invisível ao candidato) → **`Publicada`** (aprovada individualmente ou em lote pelo administrador), **`Rejeitada`** ou **`Anulada`**.
- **DEC-24 — Operação enxuta: suporte, comprovantes/fiscal e exclusão LGPD (`LAC-10`):**
  - **Suporte pós-venda:** canais diretos de **WhatsApp e e-mail** visíveis no rodapé e na área "Minhas Compras" (sem sistema interno de tickets no MVP).
  - **Comprovante e enquadramento fiscal:** recibo/histórico de compra disponível na conta do candidato e por e-mail; **sem integração de emissão automática de NFS-e no código do MVP** (o enquadramento contábil/fiscal e eventual emissão de nota fiscal ocorrem externamente antes da abertura comercial aberta).
  - **Exclusão de conta LGPD:** botão acessível nas configurações da conta com confirmação explícita e **anonimização automática** dos dados pessoais (removendo acesso, credenciais e dados identificáveis) preservando de forma anonimizada os registros financeiros obrigatórios por lei.
- **DEC-25 — Prontidão de lançamento, metas e critérios objetivos (`LAC-09` e `PRD-RVW-009`):**
  - **Prontidão por cargo:** volume mínimo configurável de questões publicadas para habilitar a comercialização de um cargo, com referência inicial de **100 questões válidas cobrindo todas as disciplinas exigidas pelo cargo**.
  - **Estratégia de validação e metas:** a fase **pré-edital** tem foco principal em validação prática de experiência e qualidade com testadores reais (ex.: candidatas ao cargo de Professor usando acesso cortesia ou antecipado); as metas comerciais iniciais da v1.0 (**50 acessos iniciais** e **100 compradores**) passam a ser avaliadas **após a publicação do edital oficial** de Itaberaí – GO.
  - **Parâmetros mínimos verificáveis de qualidade:** interface responsiva funcional em smartphones a partir de **360px de largura** sem quebra de layout ou rolagem horizontal indevida; carregamento principal rápido em conexão móvel 4G (com paginação no acervo); e **cópia de segurança (backup) automática diária** dos dados com monitoramento de falhas.
- **DEC-26 — Estratégia de entrega e referência tecnológica (Seções 8 e 17):**
  - O MVP será construído em **entrega única completa** (núcleo de estudo, pagamentos, painel administrativo e operação) antes da liberação aos primeiros testadores.
  - As tecnologias sugeridas na Seção 8 de `docs/inputs/prd.md` (v1.0) permanecem exclusivamente como **referência revisável na etapa de Plano Técnico (`pda:architecture`)**, não constituindo restrição fechada de produto.
