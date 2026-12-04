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
- **US-04.AC-1** Dado o progresso na página, quando aberto, então cada etapa do mapa tem um status (a fazer, estudando ou feito), a prova da etapa (incremento no projeto, prova com o tutor e vídeo opcional) e uma linha de nota.
- **US-04.AC-2** (negativo) Dado um tema "estudando", quando o estudante tenta marcar outro como "estudando", então a página não deixa e diz qual tema está aberto (BR-19).
- **US-04.AC-3** Dada uma etapa, quando o estudante a marca como feita, então a página só deixa com o incremento no projeto marcado (funcionando, com testes passando na máquina dele), a prova com o tutor marcada e a nota escrita; não há checagem automática (BR-06). O vídeo é opcional.
- **US-04.AC-4** Dada uma divergência entre a IA e a fonte, quando registrada, então vira a nota do tema: o que a IA disse, o que a fonte diz e o link (BR-04).
- **US-04.AC-5** Dado um tema "estudando", quando aparece no progresso, então mostra a data em que começou, só para saber quando chega o limite de 1 a 3 semanas; não há meta de data ([S-15](../questions.md), BR-07, BR-18).
- **US-04.AC-6** Dada uma etapa que estoura o limite, quando o estudante para, então a nota registra o que faltou, a etapa volta para "a fazer" e precisa virar "feita" antes de o projeto real do nível ser publicado como pronto (BR-07).
- **US-04.AC-7** Dado um projeto real, quando aberto na página, então mostra a planta: o incremento de cada etapa, por trilha, com o status de cada um, os links do repositório e do deploy de cada trilha (quando houver) e quantas etapas do nível estão feitas; o status do projeto vem das etapas (FR-10, BR-12).
- **US-04.AC-8** Dado o status de um tema, quando consultado, então vive no localStorage da página; o repositório só recebe o que o export publica em `data/progress.json` (NFR-05).
- **US-04.AC-9** Dada uma etapa estudando, quando o incremento funciona ou a prova é feita, então o estudante marca o item, e a etapa continua "estudando" até os dois estarem marcados e a nota escrita (BR-06).
- **US-04.AC-10** Dado o botão "Exportar progresso", quando usado, então gera `progress.json` com a versão do formato, o status de cada etapa, a prova da etapa (incremento, prova com o tutor e vídeo), as datas, as notas de uma linha e o status de leitura dos livros, e sem o caderno (BR-32, NFR-SEC-12).
- **US-04.AC-11** Dado o `data/progress.json` commitado, quando a IA atualiza o README, então o README mostra um resumo: o tema atual, quantos temas estão feitos por nível e os projetos reais (NFR-06).
- **US-04.AC-12** Dado o `progress.json` exportado, quando importado na página, então o estado volta igual ao que foi exportado (NFR-10).
