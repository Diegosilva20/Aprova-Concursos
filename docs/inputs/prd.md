# PRD — Aprova Concursos
## Plataforma inteligente de preparação para concursos públicos

**Versão:** 1.0  
**Status:** Documento inicial de requisitos  
**Produto:** Plataforma web responsiva (PWA)  
**Mercado inicial:** Concursos municipais de Goiás  
**Primeiro preparatório:** Concurso da Prefeitura de Itaberaí – GO  
**Modelo comercial:** Pagamento único por cargo, a partir de R$ 19,90.

---

# 1. Visão geral do produto

## 1.1. Descrição

O Aprova Concursos é uma plataforma digital de preparação para concursos públicos que oferece simulados, banco de questões, provas anteriores, acompanhamento de desempenho e recursos de inteligência artificial para auxiliar candidatos em sua preparação.

O produto será inicialmente direcionado ao concurso da Prefeitura de Itaberaí, em Goiás, com possibilidade de expansão para outros municípios, órgãos públicos e bancas organizadoras.

A plataforma permitirá que o candidato escolha um concurso, selecione o cargo desejado e adquira acesso ao respectivo preparatório.

Cada cargo terá conteúdos, disciplinas, questões e simulados específicos, respeitando as exigências do edital e o perfil da banca organizadora.

## 1.2. Problema que o produto resolve

Candidatos de concursos municipais frequentemente enfrentam dificuldades como:

- Falta de materiais de estudo direcionados ao cargo pretendido.
- Dificuldade para encontrar questões de provas anteriores.
- Necessidade de utilizar diversas plataformas para estudar.
- Falta de clareza sobre quais disciplinas precisam de mais atenção.
- Dificuldade em identificar os assuntos mais recorrentes nas provas.
- Alto custo de cursos preparatórios tradicionais.

O Aprova Concursos busca oferecer uma alternativa acessível, prática e direcionada.

## 1.3. Proposta de valor

**Preparação direcionada para o seu concurso, seu cargo e sua banca, por um preço acessível.**

O diferencial está na combinação de:

1. Conteúdo organizado por concurso e cargo.
2. Questões baseadas em provas anteriores.
3. Simulados personalizados.
4. Análise do desempenho individual.
5. Inteligência artificial aplicada à explicação e recomendação de estudos.

---

# 2. Objetivos do produto

## 2.1. Objetivos principais

- Criar uma plataforma comercializável de preparação para concursos.
- Validar o modelo de negócio utilizando o concurso de Itaberaí como primeiro produto.
- Permitir a comercialização independente de preparatórios por cargo.
- Construir uma estrutura tecnológica reutilizável para novos concursos.
- Oferecer uma experiência simples, especialmente para usuários que estudam pelo celular.
- Automatizar o máximo possível da administração dos conteúdos e questões.

## 2.2. Objetivos comerciais

- Comercializar preparatórios pelo preço inicial de R$ 19,90.
- Trabalhar com pagamento único, sem mensalidade obrigatória.
- Aumentar o número de compradores por meio de divulgação digital e regional.
- Expandir gradualmente para concursos de outros municípios.
- Possibilitar a venda de múltiplos preparatórios para o mesmo usuário.

## 2.3. Indicadores de sucesso

| Indicador | Objetivo inicial |
|---|---|
| Primeiras vendas | 50 acessos |
| Validação comercial | 100 compradores |
| Conversão | Medir visitantes que compram |
| Engajamento | Simulados iniciados por comprador |
| Retenção | Usuários que retornam para estudar |
| Satisfação | Avaliação dos candidatos |

As metas serão revisadas após o primeiro lançamento.

---

# 3. Público-alvo

## 3.1. Público principal

Pessoas que pretendem participar de concursos públicos municipais, especialmente candidatos que:

- Estão se preparando para concursos de prefeituras.
- Procuram materiais específicos para determinado cargo.
- Não desejam investir em cursos preparatórios caros.
- Preferem estudar pelo celular.
- Precisam praticar questões e realizar simulados.

## 3.2. Perfil de utilização

O sistema deverá ser acessível para usuários com diferentes níveis de familiaridade com tecnologia.

A interface deverá priorizar:
- Navegação intuitiva.
- Linguagem simples.
- Botões e textos de fácil compreensão.
- Boa experiência em smartphones.
- Carregamento rápido.
- Poucas etapas entre entrar na plataforma e começar a estudar.

---

# 4. Modelo de negócio

## 4.1. Modelo comercial

O modelo será baseado na venda de acessos individuais aos preparatórios de cada cargo.

**Preço inicial: R$ 19,90 por cargo.**

Exemplo:

| Produto | Preço |
|---|---:|
| Itaberaí — Assistente Administrativo | R$ 19,90 |
| Itaberaí — Professor | R$ 19,90 |
| Itaberaí — Agente de Saúde | R$ 19,90 |
| Outro concurso — Cargo específico | R$ 19,90 |

Os cargos apresentados são exemplos ilustrativos. Os cargos reais deverão ser cadastrados conforme o edital.

## 4.2. Regras comerciais

- O usuário poderá criar uma conta gratuitamente.
- Poderá visualizar os concursos disponíveis.
- Poderá consultar os cargos e as informações gerais dos preparatórios.
- A compra será realizada individualmente por cargo.
- Cada compra liberará somente o preparatório correspondente.
- O usuário poderá adquirir outros preparatórios utilizando a mesma conta.
- As compras deverão ficar registradas no histórico do usuário.

## 4.3. Acesso gratuito e acesso pago

A proposta inicial é utilizar um modelo freemium.

**Acesso gratuito:**
- Cadastro e autenticação.
- Visualização dos concursos.
- Visualização dos cargos.
- Informações gerais sobre cada preparatório.
- Visualização de uma demonstração de questões.

**Acesso pago:**
- Banco completo de questões do preparatório.
- Simulados completos.
- Correção automática.
- Explicações das questões.
- Histórico de desempenho.
- Estatísticas individuais.
- Recomendações de revisão.

O acesso deverá ter uma validade configurável por preparatório, preferencialmente vinculada ao calendário do concurso.

Essa validade deverá ser definida antes da comercialização.

---

# 5. Estrutura funcional da plataforma

A plataforma será organizada em três níveis:

**Nível 1 — Concursos**

Representa cada processo seletivo ou concurso público cadastrado.

Exemplo:
- Prefeitura de Itaberaí – GO.
- Prefeitura de Goiânia – GO.
- Prefeitura de Anápolis – GO.

**Nível 2 — Cargos**

Cada concurso poderá possuir diversos cargos.

Exemplo:
- Assistente Administrativo.
- Professor.
- Técnico em Enfermagem.
- Agente Administrativo.

**Nível 3 — Preparatórios**

Cada cargo possuirá seu próprio ambiente de estudos, contendo:

- Disciplinas.
- Assuntos.
- Questões.
- Simulados.
- Provas anteriores.
- Estatísticas.
- Recomendações de estudo.

Essa estrutura deverá permitir a inclusão de novos concursos sem alterações significativas na arquitetura principal do sistema.

---

# 6. Requisitos funcionais

## RF01 — Cadastro de usuários

O sistema deverá permitir que candidatos criem suas contas.

Informações:
- Nome.
- E-mail.
- Senha.

Funcionalidades:
- Cadastro.
- Login.
- Logout.
- Recuperação de senha.
- Edição de dados básicos.
- Consulta ao histórico de compras.

## RF02 — Catálogo de concursos

O sistema deverá apresentar os concursos cadastrados.

Cada concurso deverá possuir:
- Nome do órgão.
- Município.
- Estado.
- Situação do concurso.
- Banca organizadora.
- Data de publicação do edital, quando disponível.
- Data prevista da prova, quando disponível.
- Descrição.
- Imagem ou identidade visual.

Situações possíveis:
- Em preparação.
- Inscrições abertas.
- Inscrições encerradas.
- Prova realizada.
- Resultado publicado.

## RF03 — Seleção de cargos

O candidato deverá conseguir visualizar os cargos disponíveis em determinado concurso.

Cada cargo deverá apresentar:
- Nome.
- Escolaridade exigida.
- Remuneração, quando disponível.
- Carga horária, quando disponível.
- Disciplinas exigidas.
- Quantidade de questões prevista.
- Informações sobre o preparatório.
- Preço de acesso.

Os dados deverão ser provenientes do edital ou de fontes oficiais verificadas.

## RF04 — Pagamento e controle de acesso

O sistema deverá integrar um provedor de pagamento.

Funcionalidades:
- Compra de preparatório.
- Pagamento por Pix.
- Pagamento por cartão, se disponibilizado pelo provedor.
- Confirmação automática de pagamento.
- Liberação automática do conteúdo.
- Registro da transação.
- Consulta às compras realizadas.
- Controle de validade do acesso.

O sistema não deverá liberar o conteúdo apenas porque o usuário retornou à página de pagamento. A confirmação deverá ocorrer por meio de comunicação confiável do provedor, como webhook validado.

## RF05 — Banco de questões

O sistema deverá disponibilizar questões organizadas por:

- Concurso.
- Cargo.
- Banca.
- Disciplina.
- Assunto.
- Nível de dificuldade.
- Ano da prova.
- Origem da questão.

Cada questão deverá conter:
- Enunciado.
- Alternativas.
- Resposta correta.
- Explicação.
- Disciplina.
- Assunto.
- Dificuldade.
- Origem.
- Referência à prova, quando aplicável.

Tipos de questões:
- Questões oficiais de provas anteriores, quando houver autorização de uso.
- Questões autorais elaboradas para o preparatório.
- Questões geradas ou adaptadas com auxílio de IA, após revisão e validação.

O sistema deverá identificar claramente a origem de cada questão, sem apresentar questões autorais como se fossem oficiais.

## RF06 — Simulados

O candidato deverá conseguir realizar simulados de diferentes formatos.

Possibilidades:
- Simulado completo.
- Simulado por disciplina.
- Simulado por assunto.
- Simulado personalizado.
- Simulado com questões aleatórias.
- Simulado com questões de provas anteriores.

Configurações:
- Quantidade de questões.
- Disciplinas.
- Tempo disponível.
- Nível de dificuldade.
- Possibilidade de incluir questões já respondidas.

Durante o simulado:
- Exibir uma questão por vez.
- Permitir selecionar uma alternativa.
- Permitir avançar e retornar.
- Permitir marcar questões para revisão.
- Exibir o progresso.
- Exibir o tempo restante.
- Salvar as respostas durante a execução.

Ao finalizar:
- Calcular a pontuação.
- Exibir acertos e erros.
- Apresentar o gabarito.
- Mostrar explicações.
- Registrar o resultado no histórico.

## RF07 — Desempenho individual

O sistema deverá apresentar um painel de desempenho para cada candidato.

Indicadores:
- Quantidade de questões respondidas.
- Total de acertos.
- Total de erros.
- Percentual de aproveitamento.
- Desempenho por disciplina.
- Desempenho por assunto.
- Evolução ao longo do tempo.
- Histórico de simulados.

O candidato deverá conseguir identificar suas maiores dificuldades.

## RF08 — Revisão de questões

O candidato poderá:
- Salvar questões favoritas.
- Consultar questões respondidas incorretamente.
- Refazer questões.
- Consultar explicações.
- Criar uma lista pessoal de revisão.

## RF09 — Inteligência artificial

A plataforma deverá utilizar inteligência artificial como recurso complementar de aprendizagem.

Funcionalidades planejadas:

**Explicação de questões**
- Explicar por que uma alternativa está correta.
- Explicar por que as demais alternativas estão incorretas.
- Utilizar linguagem didática.

**Análise de desempenho**
- Identificar disciplinas com baixo aproveitamento.
- Identificar assuntos com maior incidência de erros.
- Recomendar conteúdos para revisão.

**Análise do perfil da banca**
- Identificar assuntos recorrentes em provas anteriores.
- Analisar características dos enunciados.
- Identificar padrões de cobrança.
- Auxiliar na classificação das questões.

**Geração de questões**
- Criar questões autorais com base no conteúdo programático.
- Ajustar dificuldade.
- Criar alternativas plausíveis.
- Produzir gabarito comentado.

Regras:
- A IA não deverá inventar informações sobre provas oficiais.
- Questões geradas deverão passar por validação antes de integrar o banco principal.
- As explicações deverão ser fundamentadas no conteúdo da disciplina.
- A IA deverá informar quando não houver segurança suficiente para responder.

## RF10 — Painel administrativo

O sistema deverá possuir uma área administrativa protegida.

O administrador poderá:

**Gerenciar concursos**
- Cadastrar.
- Editar.
- Ativar.
- Desativar.
- Atualizar informações.

**Gerenciar cargos**
- Criar cargos.
- Editar requisitos.
- Vincular cargos a concursos.
- Definir preço.
- Definir validade do acesso.

**Gerenciar disciplinas**
- Cadastrar disciplinas.
- Organizar assuntos.
- Vincular disciplinas a cargos.

**Gerenciar questões**
- Cadastrar manualmente.
- Importar questões.
- Editar enunciados.
- Corrigir gabaritos.
- Revisar explicações.
- Aprovar ou rejeitar questões.
- Identificar origem e direitos de utilização.

**Gerenciar simulados**
- Criar simulados.
- Configurar quantidade de questões.
- Definir disciplinas.
- Definir dificuldade.
- Publicar e desativar simulados.

**Gerenciar vendas**
- Consultar pagamentos.
- Consultar compradores.
- Verificar transações.
- Consultar acessos liberados.
- Consultar pedidos pendentes e reembolsos.

**Gerenciar usuários**
- Consultar contas.
- Consultar compras.
- Suspender acessos em situações justificadas.
- Consultar histórico de utilização.

---

# 7. Requisitos não funcionais

## RNF01 — Responsividade

A plataforma deverá funcionar adequadamente em:
- Smartphones Android.
- iPhones.
- Tablets.
- Computadores e notebooks.

## RNF02 — Desempenho

- Carregamento rápido das páginas.
- Paginação no banco de questões.
- Consultas otimizadas.
- Carregamento progressivo de conteúdos.
- Evitar consultas desnecessárias ao banco de dados.

## RNF03 — Segurança

- Senhas armazenadas com mecanismos seguros de hash.
- Controle de acesso por perfil.
- Proteção das rotas administrativas.
- Validação de pagamentos.
- Proteção contra acesso indevido aos preparatórios.
- Políticas de segurança no banco de dados.
- Registro de operações administrativas importantes.

## RNF04 — Escalabilidade

A arquitetura deverá permitir:
- Adicionar novos concursos.
- Adicionar novos cargos.
- Aumentar a quantidade de questões.
- Aumentar o número de usuários.
- Integrar novos provedores de pagamento.
- Integrar novos modelos de IA.

## RNF05 — Disponibilidade e confiabilidade

- Tratamento de erros.
- Registro de logs.
- Backup do banco de dados.
- Monitoramento de falhas.
- Recuperação de operações interrompidas.

## RNF06 — LGPD

A plataforma deverá observar a Lei Geral de Proteção de Dados.

Deverá disponibilizar:
- Política de privacidade.
- Termos de uso.
- Informações sobre tratamento de dados.
- Mecanismos para solicitação de exclusão de conta.
- Coleta apenas dos dados necessários.

---

# 8. Arquitetura tecnológica sugerida

A arquitetura deverá privilegiar simplicidade, baixo custo inicial e facilidade de manutenção.

| Camada | Tecnologia sugerida |
|---|---|
| Frontend | Next.js + TypeScript |
| Interface | Tailwind CSS + componentes acessíveis |
| Backend | Next.js inicialmente ou Python/FastAPI |
| Banco de dados | PostgreSQL |
| Autenticação | Supabase Auth |
| Armazenamento | Supabase Storage |
| Hospedagem | Vercel |
| IA | API de modelos de linguagem |
| Pagamentos | Mercado Pago ou Asaas |
| Versionamento | Git + GitHub |

**Observação arquitetural:** recomenda-se começar com uma aplicação modular, evitando microsserviços prematuros. A separação entre módulos deverá existir no código e no banco de dados, sem exigir infraestrutura complexa.

A escolha definitiva das tecnologias deverá ocorrer durante o planejamento técnico.

---

# 9. Modelo de dados inicial

Principais entidades:

| Entidade | Responsabilidade |
|---|---|
| users | Dados dos usuários |
| contests | Concursos cadastrados |
| positions | Cargos de cada concurso |
| subjects | Disciplinas |
| topics | Assuntos das disciplinas |
| position_subjects | Disciplinas exigidas por cargo |
| questions | Banco de questões |
| alternatives | Alternativas das questões |
| question_sources | Origem e referência das questões |
| mock_exams | Simulados |
| mock_exam_questions | Questões vinculadas aos simulados |
| attempts | Tentativas dos candidatos |
| user_answers | Respostas individuais |
| purchases | Compras realizadas |
| payments | Transações financeiras |
| access_grants | Acessos liberados |
| favorites | Questões favoritas |
| ai_explanations | Explicações geradas por IA |
| audit_logs | Registro de operações administrativas |

O modelo deverá permitir que uma mesma questão seja reutilizada em diferentes simulados, desde que seja compatível com os respectivos conteúdos.

Também deverá manter o histórico das tentativas, sem sobrescrever resultados anteriores.

---

# 10. Fluxo principal do usuário

1. Candidato acessa a plataforma.
2. Visualiza os concursos disponíveis.
3. Seleciona o concurso de interesse.
4. Visualiza os cargos disponíveis.
5. Seleciona o cargo.
6. Consulta as informações do preparatório.
7. Cria uma conta ou entra na conta existente.
8. Realiza o pagamento de R$ 19,90.
9. O pagamento é confirmado.
10. O sistema libera o acesso ao preparatório.
11. O candidato acessa as disciplinas.
12. Realiza questões e simulados.
13. Consulta o resultado.
14. Acompanha sua evolução.
15. Recebe recomendações de revisão.

---

# 11. MVP — Primeira versão comercial

O MVP deverá ser suficientemente completo para vender o primeiro preparatório, mas sem implementar todas as funcionalidades previstas para o produto final.

## Funcionalidades obrigatórias

- [ ] Página inicial da plataforma.
- [ ] Cadastro e login.
- [ ] Catálogo de concursos.
- [ ] Seleção de cargos.
- [ ] Página de apresentação do preparatório.
- [ ] Integração com pagamento.
- [ ] Liberação automática de acesso.
- [ ] Banco de questões.
- [ ] Organização por disciplina e assunto.
- [ ] Simulados cronometrados.
- [ ] Correção automática.
- [ ] Gabarito comentado.
- [ ] Histórico de simulados.
- [ ] Painel básico de desempenho.
- [ ] Painel administrativo.
- [ ] Controle de acesso por cargo.

## Funcionalidades posteriores

- [ ] Professor com IA.
- [ ] Recomendações personalizadas.
- [ ] Análise avançada do perfil da banca.
- [ ] Ranking de candidatos.
- [ ] Gamificação.
- [ ] Plano de estudos automático.
- [ ] Notificações.
- [ ] Aplicativo nativo, caso a demanda justifique.
- [ ] Expansão para outros municípios.

---

# 12. Primeiro lançamento: Itaberaí – GO

O concurso de Itaberaí será utilizado para validar o produto.

Antes de publicar o preparatório, será necessário:

1. Confirmar a banca organizadora definitiva.
2. Obter o edital oficial.
3. Identificar todos os cargos.
4. Mapear as disciplinas de cada cargo.
5. Identificar a quantidade de questões e os pesos.
6. Pesquisar provas anteriores da banca.
7. Organizar questões oficiais com uso autorizado.
8. Produzir questões autorais complementares.
9. Revisar os gabaritos e explicações.
10. Configurar os preparatórios.
11. Testar o fluxo de compra.
12. Publicar o produto.

A plataforma não deverá depender de uma banca específica. A banca será um atributo de cada concurso, permitindo trabalhar com diferentes organizadoras.

---

# 13. Estratégia de expansão

Após a validação do primeiro concurso, a expansão deverá ocorrer por meio da inclusão de novos preparatórios.

Exemplo:

**Fase 1 — Validação**
- Concurso de Itaberaí.
- Diferentes cargos.
- Primeiras vendas.
- Avaliação da experiência dos candidatos.

**Fase 2 — Expansão regional**
- Concursos de outros municípios de Goiás.
- Ampliação do banco de questões.
- Inclusão de novas bancas.
- Melhorias no sistema de desempenho.

**Fase 3 — Plataforma consolidada**
- Concursos estaduais.
- Concursos federais.
- Novos recursos de IA.
- Recomendações avançadas.
- Estratégias de aquisição e retenção de usuários.

---

# 14. Indicadores e métricas do produto

O painel administrativo deverá permitir acompanhar:

**Indicadores comerciais**
- Total de usuários cadastrados.
- Total de compradores.
- Quantidade de vendas.
- Faturamento bruto.
- Ticket médio.
- Conversão de visitantes em compradores.
- Vendas por concurso.
- Vendas por cargo.

**Indicadores de utilização**
- Simulados iniciados.
- Simulados finalizados.
- Questões respondidas.
- Média de acertos.
- Usuários ativos.
- Frequência de utilização.

**Indicadores de qualidade**
- Questões sinalizadas.
- Questões com gabarito corrigido.
- Avaliações dos usuários.
- Problemas de pagamento.
- Erros identificados na plataforma.

---

# 15. Riscos e cuidados

| Risco | Mitigação |
|---|---|
| Mudança na banca | Arquitetura independente da banca |
| Atraso no edital | Preparar infraestrutura antes da publicação |
| Poucas questões disponíveis | Produzir questões autorais revisadas |
| Gabaritos incorretos | Revisão e validação |
| Custo elevado de IA | Limitar chamadas e utilizar cache |
| Baixa conversão | Testar preço, divulgação e experiência |
| Cópia de conteúdo protegido | Verificar direitos de utilização |
| Fraudes em pagamentos | Webhooks e validação de transações |
| Baixa adesão | Validar demanda antes de investir em expansão |

---

# 16. Critérios de aceite do MVP

O MVP será considerado pronto para lançamento quando:

1. Um usuário conseguir criar uma conta.
2. Conseguir visualizar concursos e cargos.
3. Conseguir selecionar um preparatório.
4. Conseguir realizar uma compra.
5. O pagamento confirmado liberar automaticamente o acesso correto.
6. Um usuário sem compra não conseguir acessar o conteúdo protegido.
7. O candidato conseguir responder questões.
8. O candidato conseguir finalizar um simulado.
9. O sistema calcular corretamente os resultados.
10. O histórico permanecer disponível após sair da conta.
11. O painel de desempenho apresentar dados consistentes.
12. O administrador conseguir cadastrar e editar concursos, cargos e questões.
13. A plataforma funcionar adequadamente em dispositivos móveis.
14. As operações principais possuírem tratamento de erros.
15. As questões publicadas possuírem origem identificada e gabarito validado.

---

# 17. Diretrizes de desenvolvimento assistido por IA

O desenvolvimento deverá ser realizado em etapas, utilizando ferramentas de programação assistida por IA.

Diretrizes:

- Trabalhar com tarefas pequenas e verificáveis.
- Manter o código organizado por módulos.
- Criar documentação técnica.
- Utilizar Git para versionamento.
- Não implementar funcionalidades sem requisitos definidos.
- Criar testes para operações críticas.
- Não colocar credenciais ou chaves de API no frontend.
- Validar regras de negócio no backend.
- Testar permissões e controle de acesso.
- Revisar todo código gerado por IA antes de disponibilizar em produção.

A IA deverá atuar como assistente de desenvolvimento, não como substituta da validação técnica.

---

# 18. Definição final do produto

O Aprova Concursos será uma plataforma de preparação para concursos públicos com comercialização individual de preparatórios por cargo.

O candidato poderá escolher o concurso, selecionar o cargo pretendido e adquirir seu acesso por R$ 19,90.

O primeiro lançamento será direcionado ao concurso da Prefeitura de Itaberaí – GO.

A plataforma deverá nascer com arquitetura preparada para expansão, permitindo cadastrar novos concursos, cargos e bancas sem precisar desenvolver um novo sistema para cada oportunidade.

**Princípio central do produto:**

Construir uma plataforma escalável, mas começar com um problema específico, um público definido e um produto simples que possa ser efetivamente vendido.

**Fim do PRD — Versão 1.0**