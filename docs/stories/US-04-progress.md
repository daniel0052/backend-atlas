---
status: draft
id: US-04
title: Progresso por tema no README
implementer: IA monta o checklist (BR-09); o estudante marca o status e escreve as notas (BR-06)
depends_on: [US-03]
blocked_by: []
covers: [FR-08, FR-10, BR-04, BR-06, BR-07, BR-18, BR-19, BR-30, NFR-05]
---

# US-04 · Progresso por tema no README

**Como** estudante, **quero** um checklist no README com o status de cada tema e uma linha de nota, **para** ver onde estou e registrar o que aprendi e onde a IA divergiu da fonte.

## Critérios de aceite
- **US-04.AC-1** Dado o checklist, quando aberto, então cada tema do mapa tem um status (a fazer, estudando ou feito) e uma linha de nota.
- **US-04.AC-2** (negativo) Dado o checklist, quando revisado, então no máximo um tema está "estudando" (BR-19).
- **US-04.AC-3** Dado um tema, quando o estudante o marca como feito, então ele conferiu que o lab funciona com testes passando na máquina dele e que a nota está escrita. Não há checagem automática (BR-06). Num tema comum, o tema só fica feito quando os exercícios passam nas duas stacks (BR-30).
- **US-04.AC-4** Dada uma divergência entre a IA e a fonte, quando registrada, então vira a nota do tema: o que a IA disse, o que a fonte diz e o link (BR-04).
- **US-04.AC-5** Dado um tema "estudando", quando aparece no checklist, então mostra a data em que começou, só para saber quando chega o limite de 1 a 3 semanas; não há meta de data ([S-15](../questions.md), BR-07, BR-18).
- **US-04.AC-6** Dado um lab que estoura o limite, quando o estudante para, então a nota registra o que faltou, o tema volta para "a fazer" e precisa virar "feito" antes do projeto real do nível (BR-07).
- **US-04.AC-7** Dado um projeto real, quando aparece no checklist, então tem o link do repositório, o link do deploy (quando houver) e o status (FR-10).
- **US-04.AC-8** Dado o status de um tema, quando consultado, então existe só no checklist do README (NFR-05).
- **US-04.AC-9** Dado um tema comum, quando um dos exercícios passa, então o checklist marca a coluna da stack (Laravel ou Express) e o tema continua "estudando" até as duas estarem marcadas (BR-30, [ADR-0002](../adr/0002-repository-layout.md)).
