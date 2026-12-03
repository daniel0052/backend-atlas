---
status: draft
id: US-03
title: Mapa do roadmap e regras no README
implementer: IA (README, BR-09)
depends_on: [US-01]
blocked_by: []
covers: [FR-04, FR-05, FR-06, FR-07, FR-11, BR-02, BR-03, BR-08, BR-10, BR-11, BR-15, BR-16, BR-20, BR-21, BR-24, BR-30, NFR-08, NFR-SEC-11]
---

# US-03 · Mapa do roadmap e regras no README

**Como** estudante, **quero** no README o mapa dos níveis, com o que praticar em cada tema e as fontes que o validam, e as regras do roadmap, **para** saber o que estudar, em que ordem e onde conferir se a IA ensinou certo.

## Critérios de aceite
- **US-03.AC-1** Dado o README, quando aberto, então tem o mapa dos níveis júnior, pleno e sênior; cada tema do júnior tem o que praticar no lab (uma frase, ex.: "API de tarefas para aprender HTTP") e pelo menos uma fonte.
- **US-03.AC-2** Dada uma fonte do mapa, quando listada, então é documentação oficial (incluindo RFCs) ou livro com título, autor e capítulo, com link ou referência que a IA confirmou que existe (FR-06, BR-03).
- **US-03.AC-3** (negativo) Dado um vídeo, curso ou artigo, quando sugerido como fonte, então não entra no mapa (FR-06).
- **US-03.AC-4** Dado o nível júnior, quando montado, então começa por HTTP, SQL, testes e Docker e segue a ordem que a pesquisa indicar (BR-10, BR-11).
- **US-03.AC-5** Dado um tema em posição diferente da do roadmap.sh/backend, quando listado, então uma linha diz o motivo (BR-20).
- **US-03.AC-6** Dado um tema de consumir a API, login e sessão, upload, paginação ou tempo real, quando ele inclui front-end de apoio, então o mapa marca isso (FR-11).
- **US-03.AC-7** (negativo) Dado um tema só de visual, quando proposto, então não entra no mapa (BR-15).
- **US-03.AC-8** Dado o mapa, quando lido, então segurança aparece como tema, com o OWASP ASVS nível 1 entre as fontes (NFR-SEC-11).
- **US-03.AC-9** Dados os níveis pleno e sênior, quando listados, então têm temas e fontes; o que praticar em cada um é definido ao começar o nível (BR-24).
- **US-03.AC-10** Dado o README, quando aberto, então tem uma seção curta de regras: tutoria (com link para o `AGENTS.md`), fontes aceitas, limite de 1 a 3 semanas por lab, quando um tema está feito e um tema por vez (FR-07).
- **US-03.AC-11** (negativo) Dado o README, quando revisado, então não tem aulas nem explicações de conteúdo: só caminho, fontes, progresso e regras (BR-21).
- **US-03.AC-12** (negativo) Dado o repositório, quando revisado, então não tem labs, CI nem arquivos além dos previstos na BR-08 ([S-16](../questions.md)).
- **US-03.AC-13** Dado um tema do júnior, quando listado, então indica em qual stack o exercício é feito: nos temas comuns, as duas, primeiro Laravel e depois Express; nos temas de uma ferramenta só, a dela (BR-16, BR-30).
