---
status: draft
id: ADR-0001
title: Stack da primeira versão pelo que mais tem vaga
decision: accepted
date: 2026-12-02
checked: pendente (US-02, depois da pesquisa formal)
stories: [US-01, US-02]
---

# ADR-0001 · Stack da primeira versão pelo que mais tem vaga

## Contexto
O `project.md` deixava a stack para a pesquisa de mercado. Em 2026-12-02 o estudante decidiu no chat estudar PHP **e** Node, e que a primeira versão foca nas ferramentas que mais têm vaga na região (R-17, BR-25). A escolha abaixo usa uma prévia de vagas do LinkedIn de SC, PR e RS, feita pelo buscador, sem abrir nem raspar o site (BR-10). Os números são indícios: vêm de páginas capturadas em datas diferentes, e muitos anúncios são antigos. A pesquisa formal (US-01) confirma ou corrige (US-02).

## Decisão
| Item | Escolha | Sinal na prévia | Alternativa e sinal |
|---|---|---|---|
| Linguagens | PHP e Node.js | Decisão do estudante; ambas fortes (cerca de 144 vagas de PHP em Porto Alegre e região; de 78 a 246 de Node por região) | Java, Python e .NET também aparecem fortes em SC, mas ficaram fora da escolha |
| Framework PHP | **Laravel** | Cerca de 31 vagas em Curitiba e região e 14 em Florianópolis; aparece em quase todo anúncio de PHP | CodeIgniter: raro |
| Framework Node | **Express** | Cerca de 123 vagas no Brasil citam Express.js; os anúncios regionais pedem "Node" sem nomear framework | NestJS: poucas vagas, quase todas remotas ou fora da região. Fica para depois |
| Front-end | **React + Vite**, com TypeScript e Tailwind CSS | Cerca de 89 vagas em Curitiba e região e 634 em Porto Alegre e região | Angular: 14 em Curitiba (tem tutor oficial). Next.js: nenhuma vaga na região |
| Banco | **MySQL** nos labs de PHP; **PostgreSQL** nos de Node | MySQL: cerca de 12 mil vagas no Brasil, e anda junto do PHP nos anúncios. PostgreSQL: cerca de 3 mil no Brasil e 120 em Curitiba | Só PostgreSQL, que era a escolha original do `project.md` |
| Nuvem (a partir do pleno) | **AWS** | Cerca de 186 vagas em Curitiba | Azure: cerca de 112 em Curitiba, mais junto de .NET |

## Alternativas consideradas
- **Manter o NestJS**, que o estudante já usa. Rejeitada para a primeira versão: tem menos vagas que o Express na região (BR-25). Volta depois, e roda sobre o Express.
- **Angular**, que tem tutor oficial (o `ai_tutor` do MCP do Angular CLI). Rejeitada: bem menos vagas que o React.
- **Só PostgreSQL.** Rejeitada: o MySQL domina os anúncios de PHP.
- **Esperar a pesquisa formal para escolher.** Rejeitada pelo estudante: a prévia basta para começar, e a US-02 confere depois.

## Consequências
- Dois bancos: o SQL é quase todo portável, e as diferenças entre MySQL e PostgreSQL viram um tema curto no mapa.
- Canais oficiais disponíveis: Laravel Boost, `nodejs.org/llms.txt`, `expressjs.com/llms.txt`, `react.dev/llms.txt`, `docs.docker.com/llms.txt` e o MCP oficial de documentação da AWS ([ADR-0004](0004-tool-tutors.md)). Perdemos o tutor oficial do Angular.
- Quando a US-02 rodar, esta tabela ganha os números da pesquisa formal, e o campo `checked` ganha a data. Uma troca só acontece se o estudante decidir.
