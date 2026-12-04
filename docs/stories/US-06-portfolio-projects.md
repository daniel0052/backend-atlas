---
status: draft
id: US-06
title: Projeto real por nível
implementer: estudante escreve código, testes e contrato OpenAPI; IA escreve os documentos da Forja, README, CI e deploy no repositório do projeto, e o link no Atlas (BR-22)
depends_on: [US-04]
blocked_by: []
covers: [FR-10, BR-01, BR-07, BR-12, BR-13, BR-17, BR-22, BR-23, BR-28, BR-30, BR-35, NFR-01, NFR-03, NFR-04, NFR-06, NFR-SEC-08, NFR-SEC-09, NFR-SEC-10]
---

# US-06 · Projeto real por nível

**Como** estudante, **quero**, em cada nível, um projeto real em repositório próprio que nasça na primeira etapa e cresça a cada uma até juntar os temas do nível, publicado com deploy, README com demo, documentação da API e testes no CI, **para** provar ao mercado, com algo que impressione quem recruta, que sei entregar um sistema inteiro.

## Critérios de aceite
- **US-06.AC-1** (negativo) Dado um nível com alguma etapa que não está feita (inclusive as que voltaram para "a fazer" por estourar o limite), quando a página mostra o projeto real, então ele aparece em construção, com as etapas que faltam, e não como pronto (BR-07, BR-12).
- **US-06.AC-2** Dada a primeira etapa de uma trilha, quando começa, então o projeto real é criado: um repositório próprio pelo modelo da Forja, na máquina em `labs/<ferramenta>/projects/<projeto>/`, com o próprio git (BR-28). Cada etapa seguinte entrega um incremento nele. O `data/roadmap.json` registra os links, e o status vem das etapas no progresso exportado, na página e no README.
- **US-06.AC-3** Dado o `project.md` do projeto real, quando escrito, então traz a regra de tutoria (BR-01), a divisão de autoria da BR-22 e o escopo de MVP (BR-12) ([S-07](../questions.md)).
- **US-06.AC-4** Dado o projeto real, quando concluído, então tem deploy acessível por HTTPS (custo zero: plano gratuito conferido na hora do deploy, BR-35), README com demo, documentação da API e testes unitários e de integração com banco real passando no CI (NFR-01, NFR-03, NFR-SEC-09).
- **US-06.AC-5** (negativo) Dados os dados de exemplo, nomes e logotipos do projeto, quando revisados, então não há dado pessoal real nem marca de empresa real (BR-13, NFR-SEC-10).
- **US-06.AC-6** Dado o nível júnior, quando o projeto real começa, então é o J1, estoque e pedidos de uma distribuidora; no pleno e no sênior, o projeto é escolhido ao chegar no nível, com a pesquisa atualizada, entre problemas plausíveis de setores fortes no Sul (BR-23). O J1 é feito nas duas trilhas, primeiro em PHP e Laravel, depois em Node e Express, e fica publicado nas duas (BR-30).
- **US-06.AC-7** Dado um projeto real do pleno ou do sênior, quando publicado, então README e commits estão em inglês; nomes e código estão em inglês em todos os níveis (BR-17).
- **US-06.AC-8** (negativo) Dado o contrato OpenAPI do projeto, quando escrito, então é do estudante; a IA só revisa (BR-22).
- **US-06.AC-9** Dado o projeto real, quando planejado, então a spec dele diz o que o faz impressionar quem recruta (um diferencial que aparece na demo), dentro do escopo de MVP (BR-12, BR-23).
