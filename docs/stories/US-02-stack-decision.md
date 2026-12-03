---
status: draft
id: US-02
title: Confirmar a stack com a pesquisa
implementer: IA compara o relatório com o ADR-0001 e o atualiza; o estudante decide se algo muda
depends_on: [US-01]
blocked_by: []
covers: [FR-03, BR-11, BR-16, BR-25]
---

# US-02 · Confirmar a stack com a pesquisa

**Como** estudante, **quero** comparar a stack da primeira versão, escolhida pela prévia de vagas, com a pesquisa formal da US-01, **para** confirmar que estou estudando o que mais tem vaga na região, ou corrigir a tempo.

## Critérios de aceite
- **US-02.AC-1** Dado o relatório da US-01, quando comparado com o [ADR-0001](../adr/0001-stack-selection.md), então o ADR ganha uma tabela com os números da pesquisa formal ao lado dos da prévia, para cada item: framework PHP, framework Node, front-end, banco e nuvem.
- **US-02.AC-2** Dado um item em que a ferramenta escolhida continua com mais vagas, quando comparado, então fica como está, e o ADR registra a confirmação.
- **US-02.AC-3** (negativo) Dado um item em que outra ferramenta passou a ter mais vagas, quando comparado, então a IA não troca sozinha: mostra os números e o estudante decide (BR-11, BR-25).
- **US-02.AC-4** Dada uma troca aprovada pelo estudante, quando registrada, então a tabela Técnico do `project.md`, o `AGENTS.md`, o README e o tutor da ferramenta (US-07) são atualizados.
- **US-02.AC-5** Dado o ADR-0001 conferido, quando a comparação termina, então o campo `checked` passa a ter a data da pesquisa formal.

## Notas
- A stack da primeira versão (BR-16) já foi escolhida pela regra "o que mais tem vaga" (R-17), com base na prévia de 2026-12-02. Esta história só confere.
