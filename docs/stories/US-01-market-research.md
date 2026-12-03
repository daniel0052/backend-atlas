---
status: draft
id: US-01
title: Pesquisa de mercado e relatório
implementer: IA (BR-09, BR-10)
depends_on: []
blocked_by: []
covers: [FR-01, FR-02, BR-03, BR-10, BR-11, BR-25, NFR-SEC-10]
---

# US-01 · Pesquisa de mercado e relatório

**Como** estudante, **quero** que a IA levante as vagas de back-end e full stack da região Sul em fontes públicas e resuma o resultado num relatório curto, **para** confirmar a stack da primeira versão e ordenar os temas com dados do mercado, e não pelo gosto da IA.

## Critérios de aceite
- **US-01.AC-1** Dada a pesquisa, quando feita, então usa só fontes públicas que permitem consulta: sites de vagas, relatórios e pesquisas salariais publicadas (BR-10).
- **US-01.AC-2** (negativo) Dado um site que proíbe coleta automatizada, como o LinkedIn, quando a pesquisa é feita, então ele não é raspado (BR-10).
- **US-01.AC-3** Dada uma vaga, quando entra na contagem, então é de back-end ou full stack, de empresa da região Sul (SC, PR ou RS), presencial, híbrida ou remota (R-07).
- **US-01.AC-4** Dadas as vagas, quando contadas, então o relatório mostra os totais por linguagem, framework de back-end, framework de front-end, banco, nuvem e nível, e separa o recorte júnior + pleno, usado para confirmar a stack da primeira versão (BR-25).
- **US-01.AC-5** Dada uma vaga com várias tecnologias, quando contada, então cada tecnologia soma 1 naquela vaga; a mesma vaga em mais de um site entra uma vez só ([S-05](../questions.md)).
- **US-01.AC-6** Dado o relatório, quando publicado, então é curto e traz a data, as fontes com link, o tamanho da amostra, o período, os termos de busca e os limites da pesquisa ([S-13](../questions.md)).
- **US-01.AC-7** Dado um relatório ou pesquisa salarial usado como fonte, quando citado, então tem link, autor ou editor e data, e a IA confirmou que ele existe (BR-03).
- **US-01.AC-8** (negativo) Dada uma vaga com nome, e-mail ou telefone de recrutador, quando analisada, então esses dados não entram no relatório (NFR-SEC-10).
- **US-01.AC-9** Dado o início da pesquisa, quando completa 1 semana, então o relatório sai com o que deu para levantar, com os limites registrados (BR-10).

## Notas
- O relatório é o único arquivo da pesquisa no repositório (BR-08): sem planilha bruta.
