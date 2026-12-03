---
status: draft
id: US-04
title: "Progresso: regras de status, export público e resumo no README"
implementer: IA escreve as regras na página e o resumo do README (BR-09, BR-31); o estudante marca o status, escreve as notas e exporta (BR-06)
depends_on: [US-03, US-08]
blocked_by: []
covers: [FR-08, FR-10, FR-17, BR-04, BR-06, BR-07, BR-18, BR-19, BR-30, BR-32, NFR-05, NFR-10, NFR-SEC-12]
---

# US-04 · Progresso: regras de status, export público e resumo no README

**Como** estudante, **quero** marcar na página o status de cada tema, com uma linha de nota, e publicar esse progresso no repositório, **para** ver onde estou, registrar o que aprendi e onde a IA divergiu da fonte, e deixar o tutor e quem visita o GitHub enxergarem isso.

## Critérios de aceite
- **US-04.AC-1** Dado o progresso na página, quando aberto, então cada tema do mapa tem um status (a fazer, estudando ou feito) e uma linha de nota.
- **US-04.AC-2** (negativo) Dado um tema "estudando", quando o estudante tenta marcar outro como "estudando", então a página não deixa e diz qual tema está aberto (BR-19).
- **US-04.AC-3** Dado um tema, quando o estudante o marca como feito, então ele conferiu que o lab funciona com testes passando na máquina dele e que a nota está escrita; não há checagem automática do lab (BR-06). Num tema comum, a página só deixa marcar "feito" com as colunas Laravel e Express marcadas (BR-30).
- **US-04.AC-4** Dada uma divergência entre a IA e a fonte, quando registrada, então vira a nota do tema: o que a IA disse, o que a fonte diz e o link (BR-04).
- **US-04.AC-5** Dado um tema "estudando", quando aparece no progresso, então mostra a data em que começou, só para saber quando chega o limite de 1 a 3 semanas; não há meta de data ([S-15](../questions.md), BR-07, BR-18).
- **US-04.AC-6** Dado um lab que estoura o limite, quando o estudante para, então a nota registra o que faltou, o tema volta para "a fazer" e precisa virar "feito" antes do projeto real do nível (BR-07).
- **US-04.AC-7** Dado um projeto real, quando aparece no progresso, então tem o link do repositório, o link do deploy (quando houver) e o status (FR-10).
- **US-04.AC-8** Dado o status de um tema, quando consultado, então vive no localStorage da página; o repositório só recebe o que o export publica em `data/progress.json` (NFR-05).
- **US-04.AC-9** Dado um tema comum, quando um dos exercícios passa, então o estudante marca a coluna da stack (Laravel ou Express) e o tema continua "estudando" até as duas estarem marcadas (BR-30).
- **US-04.AC-10** Dado o botão "Exportar progresso", quando usado, então gera `progress.json` com a versão do formato, o status, as colunas Laravel e Express, as datas, as notas de uma linha, o status de leitura da estante e o status dos projetos reais, e sem o caderno (BR-32, NFR-SEC-12).
- **US-04.AC-11** Dado o `data/progress.json` commitado, quando a IA atualiza o README, então o README mostra um resumo: o tema atual, quantos temas estão feitos por nível e os projetos reais (NFR-06).
- **US-04.AC-12** Dado o `progress.json` exportado, quando importado na página, então o estado volta igual ao que foi exportado (NFR-10).
