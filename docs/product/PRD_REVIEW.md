# Revisão Crítica do PRD — Aprova Concursos

## Cabeçalho da revisão

- **Produto:** Aprova Concursos
- **Versão do PRD revisada:** 3.0 (PRD canônico PDA — `docs/product/PRD.md`, data 2026-12-29, consolidado sobre `docs/inputs/prd.md` v1.0 e `docs/inputs/PRD_DECISOES_V1.md` v1.0)
- **Data da revisão:** 2026-12-29
- **Revisor:** Revisor crítico de produto (Contrato PDA P-02)
- **Fontes verificadas:**
  - `docs/product/PRD.md` — **verificada** (leitura integral; 411 linhas; versão 3.0).
  - `docs/inputs/prd.md` — **verificada** (leitura integral; versão 1.0; 785 linhas; 24.800 bytes; SHA-256 `dc16d41dd328e0815d36b329720cd91389f94ea72b9844d1c2ca3a37ddb27aae`).
  - `docs/inputs/PRD_DECISOES_V1.md` — **verificada** (leitura integral; versão 1.0; 96 linhas; 14.895 bytes; SHA-256 `ee76b29c4e32b0dedad48c0fe78d451cb9058ed1ad1ca5ef4ab6bc46990f23f9`).
  - `docs/inputs/ARCHITECTURE_STANDARDS.md` — **descartada por ser técnica ou não pertinente** (leitura integral confirmou tratar-se de template técnico inicial com placeholders `a definir`/`TODO`, sem autoridade de produto).
- **Fontes não verificadas:**
  - Nenhuma fonte essencial declarada no PRD permaneceu ausente ou ilegível.
- **Conclusão:** `aprovado com ressalvas`

---

## 1. Pontos fortes

- **Superação integral dos 4 achados bloqueantes da revisão anterior (`PRD-RVW-001` a `PRD-RVW-009`, de 2026-12-26):** todos os bloqueios anteriores foram resolvidos com evidência explícita em `docs/inputs/PRD_DECISOES_V1.md` (`DEC-01` a `DEC-26`) e refletidos de forma consistente em `docs/product/PRD.md` v3.0:
  - `PRD-RVW-001` (ciclo de vida comercial): validade `30 dias após a prova` com piso de `180 dias` e prorrogação em adiamento (`RN05`), bloqueio de recompra ativa (`RN02`) e reembolso CDC 7 dias com revogação automática em estorno/chargeback (`RN04`).
  - `PRD-RVW-002` (acervo, pesos e histórico): formatos/mídia obrigatórios fechados (`DEC-16`), pesos por disciplina no Simulado Completo (`RN09`) e histórico congelado com selo de aviso em correções/anulações (`RN09`).
  - `PRD-RVW-005` (ambiguidades estruturais): catálogo e 5 questões de demonstração públicos sem login (`RN03`), Pix + Cartão obrigatórios (`RN01`), gabarito sigiloso + cronômetro contínuo + auto-finalização + limite de 1 simulado ativo por cargo (`RN09`), web responsivo mobile-first instalável sem modo offline (`RNF01`) e banco de questões desacoplado/compartilhável (`RN07`).
  - `PRD-RVW-008` (fronteira do MVP): matriz inequívoca entre MVP (Modo Estudo, Simulado Completo/Personalizado, RF08 completo, IA nos bastidores, recomendações por regras, reporte de erro e avaliação) e itens adiados para Fases 2/3 (Seções 7 e 8).
  - `PRD-RVW-003`, `PRD-RVW-004`, `PRD-RVW-006`, `PRD-RVW-007` e `PRD-RVW-009`: resolvidos respectivamente por estratégia editorial/direitos autorais com remoção rápida 24h–48h (`RN08`), sessão única/verificação de e-mail/perfis/importação JSON-CSV com ciclo editorial/operação enxuta (`RN11`, `RN12`, `DEC-22`–`DEC-24`), precificação configurável com padrão R$ 19,90 (`RN01`), remoção de siglas técnicas indevidas (`RNF05` e `DEC-08`) e reescrita verificável da Seção 18.
- **Rastreabilidade exemplar entre fontes de negócio e regras do PRD:** as 12 regras de negócio (`RN01`–`RN12`), as 13 decisões consolidadas (`DEC-PROD-01`–`DEC-PROD-13`) e o cabeçalho com fingerprints SHA-256 permitem auditar exatamente o que veio de `prd.md` v1.0 e o que foi desambiguado por `PRD_DECISOES_V1.md`.
- **Segregação rigorosa entre produto e arquitetura:** o PRD manteve fora do contrato de produto toda prescrição de linguagem, framework, banco físico, protocolo ou hospedagem (`DEC-PROD-13`), inclusive removendo os resíduos terminológicos apontados em `PRD-RVW-007`.
- **Cobertura realista do ciclo pré-edital e testes com usuárias reais:** a inclusão de operação em modo Pré-Edital (`RN06`) e concessão manual de acesso cortesia auditada e isolada das métricas financeiras (`RN03`, `RN11` e Seção 12.2) alinha o produto diretamente à estratégia real de validação em Itaberaí – GO.

---

## 2. Lacunas de negócio

### `PRD-RVW-011` — Lacunas operacionais externas e metas quantitativas pós-edital ainda pendentes (`LAC-OP-01` a `LAC-OP-04`)
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` Seção 11 (RNF02 e RNF05, linhas 215 e 218), Seção 12.1 (linhas 227–235), Seção 15 (`D01`, `D04`, `D06`) e Seção 19.2 (`LAC-OP-01` a `LAC-OP-04`, linhas 348–351), coerentes com `docs/inputs/prd.md` (Seção 2.3 e RNF02/RNF05) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-24` e `DEC-25`). Continuam sem definição numérica/operacional: (a) janelas de prazo pós-edital e metas quantitativas de conversão, engajamento, retenção e satisfação; (b) orçamentos numéricos de desempenho em 4G e disponibilidade/tempo de restauração; (c) enquadramento contábil/fiscal externo; e (d) dados oficiais finais de Itaberaí – GO e canais definitivos de WhatsApp/e-mail.
- **Impacto:** não compromete a modelagem nem a arquitetura da aplicação, mas exige disciplina para não lançar vendas comerciais abertas antes do fechamento contábil/fiscal, dos documentos legais e dos canais de suporte, além de exigir metas técnicas mensuráveis antes da homologação.
- **Recomendação objetiva:** (a) estabelecer orçamentos objetivos de desempenho 4G e recuperação de backup no `TECHNICAL_PLAN.md` (`P-03`) e no `QUALITY_PLAN.md` (`P-05`); e (b) manter `D01`, `D04`, `D05` e `D06` como pré-requisitos obrigatórios no checklist de entrada em produção comercial.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** todas são dependências externas de operação/lançamento ou calibrações quantitativas de metas/orçamentos técnicos que não impedem o desenho arquitetural responsável.

---

## 3. Ambiguidades

### `PRD-RVW-012` — Casos de borda na interseção entre Modo Pré-Edital, validade do acesso e trava mínima de questões
- **Severidade:** `baixa`
- **Evidência:** `docs/product/PRD.md` Seção 10 (`RN05`, linha 198; `RN06`, linha 199), Seção 18 (Critérios 4 e 5, linhas 327–328) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-11`, `DEC-13`, `DEC-14` e `DEC-25`). Dois casos de borda ficam implícitos e merecem explicitação na etapa seguinte:
  1. **Validade em compras de Pré-Edital sem data oficial de prova:** `RN05` fixa validade em *"30 dias após a data prevista da prova, com piso mínimo de 180 dias a partir da compra"*, mas em modo Pré-Edital (`RN06`) a data prevista da prova pode ainda estar indefinida (`nula`).
  2. **Acesso de cortesia vs. trava de volume mínimo de questões:** o Critério 5 impede liberar um cargo **para venda** abaixo do volume mínimo configurável (ref. 100 questões), mas não explicita se o administrador pode conceder **acesso de cortesia/teste (`DEC-14`)** para um cargo em preparação abaixo desse piso durante testes internos.
- **Impacto:** baixo; se não forem formalizados na modelagem de domínio (`P-03`) e nas especificações de feature (`P-12`), podem gerar interpretações divergentes ao implementar o cálculo de expiração e a regra de publicação/cortesia.
- **Recomendação objetiva:** explicitar no Plano Técnico (`P-03`) e nas Feature Specs (`P-12`) que: (a) quando `data_prova` estiver indefinida no Pré-Edital, o acesso nasce com o piso mínimo de 180 dias e recalcula automaticamente para `maior_entre(compra + 180 dias, data_prova + 30 dias)` assim que a data oficial for cadastrada; e (b) a trava mínima de questões bloqueia exclusivamente a ativação da **venda pública**, permitindo acesso manual de cortesia para validação interna pelo administrador.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** ambos os comportamentos decorrem diretamente do espírito explícito de `DEC-11`, `DEC-13`, `DEC-14` e `DEC-25` e podem ser formalizados sem risco no Plano Técnico e validados na revisão arquitetural.

---

## 4. Regras aparentemente inferidas sem evidência

### `PRD-RVW-013` — Exemplo ilustrativo de enquadramento fiscal sem base textual literal nas fontes
- **Severidade:** `baixa`
- **Evidência:** `docs/product/PRD.md` Seção 15 (`D04`, linha 284) menciona *"enquadramento fiscal (ME/Simples ou equivalente)"*, enquanto `docs/inputs/PRD_DECISOES_V1.md` (`DEC-24`, linha 88) registra apenas *"o enquadramento contábil/fiscal e eventual emissão de nota fiscal ocorrem externamente antes da abertura comercial aberta"*.
- **Impacto:** mínimo; trata-se apenas de exemplo ilustrativo em uma dependência externa fora do escopo do software, sem criar requisito funcional ou arquitetural.
- **Recomendação objetiva:** em uma eventual edição futura do PRD, remover o parêntese ilustrativo `(ME/Simples ou equivalente)` mantendo apenas *"enquadramento contábil/fiscal"*.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** não altera nenhum requisito do produto nem influencia qualquer decisão do Plano Técnico.

---

## 5. Decisões técnicas indevidas

`Nenhum achado com as fontes verificadas.`

*Alcance da verificação:* leitura integral das 22 seções de `docs/product/PRD.md` v3.0 (411 linhas) confrontadas com `docs/inputs/prd.md` v1.0 e `docs/inputs/PRD_DECISOES_V1.md` v1.0. As sugestões de stack, entidades físicas de banco e mecanismos de implementação da fonte v1.0 foram devidamente segregadas (`DEC-PROD-13`); os termos técnicos pontuais apontados anteriormente (`SLA/RPO/RTO` e `SEO / Open Graph` em `PRD-RVW-007`) foram substituídos por linguagem observável de produto. A menção a `JSON/CSV` na Seção 7/18/20 reflete formato explícito de entrada operacional aprovado pelo dono do produto (`DEC-23`), não imposição arquitetural interna.

---

## 6. Riscos de escopo

### `PRD-RVW-010` — Alta densidade funcional do MVP sob estratégia de entrega única externa (`DEC-26`)
- **Severidade:** `média`
- **Evidência:** `docs/product/PRD.md` Seções 7 (itens 1–8), 16, 17, 19.1 e 22 (linhas 410–411) e `docs/inputs/PRD_DECISOES_V1.md` (`DEC-01` a `DEC-26`, em especial `DEC-26`). O MVP aprovado concentra em uma única liberação externa: vitrine pública otimizada + 5 questões de demonstração sem login; conta com verificação de e-mail, sessão única e anonimização LGPD; checkout **Pix + Cartão** com confirmação confiável, validade dinâmica/adiamento, bloqueio de recompra e revogação automática em estorno/chargeback; banco compartilhado com 4/5 alternativas, Certo/Errado, formatação, imagem no enunciado e texto-base compartilhado; Modo Estudo livre + Simulado Completo ponderado + Simulado Personalizado + cadernos publicados com cronômetro contínuo e histórico congelado com avisos; Revisão completa (RF08 com listas pessoais); desempenho com recomendações por regras + reporte de erro + avaliação; e painel admin completo com importação JSON/CSV, ciclo editorial, cortesia auditada e indicadores.
- **Impacto:** risco concreto de prazo e complexidade de integração caso o desenvolvimento tente construir todas as frentes em paralelo sem sequenciamento rigoroso — especialmente considerando a janela de oportunidade do concurso da Prefeitura de Itaberaí – GO.
- **Recomendação objetiva:** respeitar a decisão do dono do produto de lançamento externo único (`DEC-26`), mas estruturar no `DEVELOPMENT_PLAN.md` (`P-04`) incrementos internos curtos, testáveis e ordenados por risco (conforme sugerido na Seção 17 do PRD), mantendo visibilidade clara do esforço de cada módulo para permitir reavaliar a ordem caso o edital oficial seja publicado antes do término.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** o escopo está completamente definido e sem ambiguidade, permitindo desenhar a arquitetura responsavelmente; o risco é de cronograma/execução e deve ser gerenciado no Roadmap (`P-04`).

---

## 7. Critérios de aceite frágeis ou ausentes

### `PRD-RVW-014` — Refinamentos pontuais de verificabilidade para desempenho 4G e cancelamento de cargo em Pré-Edital
- **Severidade:** `baixa`
- **Evidência:** `docs/product/PRD.md` Seção 18 (Critérios 1 a 10, linhas 324–333) em confronto com Seção 10 (`RN06`) e Seção 11 (`RNF02`). Os 10 critérios de aceite são substancialmente verificáveis e cobrem quase todos os comportamentos críticos (incluindo largura mínima de 360 pixels, sigilo de gabarito, cronômetro contínuo, estorno/chargeback, cortesia auditada e anonimização LGPD). Permanecem apenas dois pontos a detalhar na etapa de qualidade: (a) "carregamento principal rápido em conexão móvel 4G" (`RNF02`) ainda carece de métrica numérica objetiva (conforme `LAC-OP-02`); e (b) o procedimento operacional/administrativo para troca de cargo ou reembolso integral quando um cargo em Pré-Edital for cancelado (`RN06`) não está explicitado em critério dedicado.
- **Impacto:** baixo; não gera ambiguidade arquitetural, apenas requer detalhamento de cenários de teste na etapa de `QUALITY_PLAN.md` (`P-05`) e nas especificações de feature.
- **Recomendação objetiva:** definir orçamentos numéricos mensuráveis de carregamento móvel em 4G no `QUALITY_PLAN.md` e incluir caso de teste de homologação cobrindo a rotina administrativa de troca de cargo (via cortesia/ajuste + revogação) ou reembolso em cancelamento de cargo pré-edital.
- **Bloqueia a próxima etapa:** `não`
- **Justificativa da decisão de bloqueio:** os critérios centrais de homologação do MVP estão presentes e testáveis; os dois refinamentos pertencem naturalmente ao `TECHNICAL_PLAN.md` e ao `QUALITY_PLAN.md`.

---

## 8. Recomendações objetivas

1. **Avançar para a etapa de Arquitetura (`$pda-architecture` / Contrato P-03):** o PRD v3.0 está desbloqueado para orientar responsavelmente o novo `docs/architecture/TECHNICAL_PLAN.md`.
2. **Reemitir integralmente os artefatos técnicos a jusante desatualizados:** os documentos atualmente presentes no repositório (`docs/architecture/TECHNICAL_PLAN.md`, `docs/architecture/TECHNICAL_PLAN_REVIEW.md`, `docs/planning/DEVELOPMENT_PLAN.md`, `docs/testing/QUALITY_PLAN.md` e `docs/planning/TASK_BREAKDOWN.md`) foram produzidos sobre uma versão descartada do PRD (antiga v3.0) e **não refletem o PRD canônico v3.0 atual** (por exemplo: Pix + Cartão obrigatórios, RF08 completo com listas pessoais, entrega única externa, cortesia auditada, verificação de e-mail obrigatória, 1 sessão ativa simultânea e anonimização automática LGPD). Eles devem ser atualizados na sequência PDA (`$pda-architecture` → `$pda-architecture-review` → `$pda-roadmap` → `$pda-quality` → `$pda-increment-zero`).
3. **Tratar as 4 ressalvas não bloqueantes nas etapas correspondentes:**
   - no `TECHNICAL_PLAN.md` (`P-03`): formalizar o cálculo de validade com `data_prova` nula em Pré-Edital e a independência entre trava de venda pública e cortesia manual (`PRD-RVW-012`), além de pactuar orçamentos objetivos de desempenho 4G e recuperação de backups (`PRD-RVW-011` e `PRD-RVW-014`);
   - no `DEVELOPMENT_PLAN.md` (`P-04`): mitigar a densidade da entrega única (`PRD-RVW-010`) por meio de incrementos internos bem sequenciados;
   - antes da abertura comercial aberta: fechar enquadramento contábil/fiscal externo, provedor de pagamento, textos legais e canais oficiais de WhatsApp/e-mail (`PRD-RVW-011`).

---

## 9. Perguntas para validação humana

Nenhuma pergunta bloqueante impede o início do Plano Técnico (`P-03`). Como confirmação opcional rápida durante a etapa de arquitetura e planejamento:

1. **Confirmação de borda (`PRD-RVW-012`):** confirma que, em compras no modo Pré-Edital sem data oficial da prova cadastrada, o acesso inicia com o piso mínimo de 180 dias e se ajusta automaticamente para `30 dias após a prova` (mantendo o piso de 180 dias) assim que a data oficial for informada, e que acessos manuais de cortesia podem ser concedidos mesmo antes de o cargo atingir o mínimo de questões para venda pública?
2. **Revisão dos documentos técnicos antigos:** confirma prosseguir agora para atualizar o `TECHNICAL_PLAN.md` (`$pda-architecture`) e demais artefatos subsequentes sobre este PRD v3.0 aprovado com ressalvas?

---

## Conclusão obrigatória

`aprovado com ressalvas`
