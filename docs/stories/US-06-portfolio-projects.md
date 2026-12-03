---
status: draft
id: US-06
title: Projeto real por nível
implementer: estudante escreve código, testes e contrato OpenAPI; IA escreve os documentos da Forja, README, CI e deploy no repositório do projeto, e o link no Atlas (BR-22)
depends_on: [US-04]
blocked_by: []
covers: [FR-10, BR-01, BR-07, BR-12, BR-13, BR-17, BR-22, BR-23, BR-28, BR-30, NFR-01, NFR-03, NFR-04, NFR-06, NFR-SEC-08, NFR-SEC-09, NFR-SEC-10]
---

# US-06 · Projeto real por nível

**Como** estudante, **quero**, ao fim de cada nível, um projeto real em repositório próprio que junte os temas do nível, publicado com deploy, README com demo, documentação da API e testes no CI, **para** provar ao mercado que sei entregar um sistema inteiro.

## Critérios de aceite
- **US-06.AC-1** (negativo) Dado um nível com algum tema que não está feito (inclusive os que voltaram para "a fazer" por estourar o limite), quando se tenta iniciar o projeto real desse nível, então a página principal mostra o bloqueio e o projeto não começa (BR-07, BR-12).
- **US-06.AC-2** Dado o projeto real iniciado, quando criado, então é um repositório próprio criado pelo modelo da Forja, que fica na máquina em `labs/<ferramenta>/projects/<projeto>/` com o próprio git (BR-28). O `data/roadmap.json` registra o link e os temas que ele reúne; o status vem do progresso exportado e aparece na página e no README.
- **US-06.AC-3** Dado o `project.md` do projeto real, quando escrito, então traz a regra de tutoria (BR-01), a divisão de autoria da BR-22 e o escopo de MVP (BR-12) ([S-07](../questions.md)).
- **US-06.AC-4** Dado o projeto real, quando concluído, então tem deploy acessível por HTTPS (no júnior, em nuvem com plano gratuito), README com demo, documentação da API e testes unitários e de integração com banco real passando no CI (NFR-01, NFR-03, NFR-SEC-09).
- **US-06.AC-5** (negativo) Dados os dados de exemplo, nomes e logotipos do projeto, quando revisados, então não há dado pessoal real nem marca de empresa real (BR-13, NFR-SEC-10).
- **US-06.AC-6** Dado o nível júnior, quando o projeto real começa, então é o J1, estoque e pedidos de uma distribuidora; no pleno e no sênior, o projeto é escolhido ao chegar no nível, com a pesquisa atualizada, entre problemas plausíveis de setores fortes no Sul (BR-23). O J1 fica numa stack só, Laravel ou Express, escolhida pelo estudante ao fim do júnior (BR-30).
- **US-06.AC-7** Dado um projeto real do pleno ou do sênior, quando publicado, então README e commits estão em inglês; nomes e código estão em inglês em todos os níveis (BR-17).
- **US-06.AC-8** (negativo) Dado o contrato OpenAPI do projeto, quando escrito, então é do estudante; a IA só revisa (BR-22).
