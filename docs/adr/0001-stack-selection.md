---
status: draft
id: ADR-0001
title: Stack da primeira versão pelo que mais tem vaga
decision: accepted
date: 2026-12-02
checked: 2026-12-03 (US-02, com a pesquisa formal; Express mantido pelo estudante, R-51)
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

## Conferência com a pesquisa formal (2026-12-03)
A [pesquisa de vagas](../../research/2026-12-south-region.md) (US-01, T-04) contou 97 vagas de back-end e full stack no Sul, 32 delas júnior ou pleno, na Sólides, na Gupy e no GitHub `backend-br/vagas`. Os números da prévia vêm do LinkedIn, por busca, e não se comparam um a um com estes: o que se compara é a posição de cada escolha.

| Item | Escolha | Sinal na prévia | Pesquisa formal: Sul, júnior + pleno (todos os níveis) | Resultado |
|---|---|---|---|---|
| Linguagens | PHP e Node.js | PHP forte em Porto Alegre; Node de 78 a 246 por região | PHP 31% (19%), a mais pedida no júnior + pleno; JavaScript 28% (25%) e TypeScript 16% (18%). Python 28% (37%) e Java 13% (28%) | Confirmada |
| Framework PHP | Laravel | Cerca de 31 vagas em Curitiba e 14 em Florianópolis | Laravel 25% (12%), o framework de back-end mais citado no júnior + pleno; Symfony e CodeIgniter raros | Confirmada |
| Framework Node | Express | Cerca de 123 vagas no Brasil; na região, "Node" sem framework | Node.js 22% (25%), quase sempre sem framework. Pelo nome: Express 1 (2), NestJS 2 (4); no Brasil, Express 2% e NestJS 6% | **Mantida pelo estudante (R-51):** o NestJS aparece mais que o Express pelo nome, com números pequenos; o Express fica, e o NestJS vem depois |
| Front-end | React | Cerca de 89 vagas em Curitiba | React 28% (26%); Angular 13% (16%); Vue 9% (10%) | Confirmada |
| Banco | MySQL no PHP; PostgreSQL no Node | MySQL junto do PHP; PostgreSQL forte em Curitiba | PostgreSQL 47% (28%); MySQL 28% (14%); SQL Server 19% (14%) | Confirmada: os dois seguem; o PostgreSQL lidera |
| Nuvem (pleno) | AWS | Cerca de 186 vagas em Curitiba | AWS 31% (30%); Azure 13% (11%) | Confirmada |

Para observar, sem mudar a primeira versão: Python é a linguagem mais citada no Sul somando todos os níveis (37%), e Java e .NET aparecem fortes no sênior. Entram na nova pesquisa, ao chegar no pleno.

## Alternativas consideradas
- **Manter o NestJS**, que o estudante já usa. Rejeitada para a primeira versão: tem menos vagas que o Express na região (BR-25). Volta depois, e roda sobre o Express.
- **Angular**, que tem tutor oficial (o `ai_tutor` do MCP do Angular CLI). Rejeitada: bem menos vagas que o React.
- **Só PostgreSQL.** Rejeitada: o MySQL domina os anúncios de PHP.
- **Esperar a pesquisa formal para escolher.** Rejeitada pelo estudante: a prévia basta para começar, e a US-02 confere depois.

## Consequências
- Dois bancos: o SQL é quase todo portável, e as diferenças entre MySQL e PostgreSQL viram um tema curto no mapa.
- Canais oficiais disponíveis: Laravel Boost, `nodejs.org/llms.txt`, `expressjs.com/llms.txt`, `react.dev/llms.txt`, `docs.docker.com/llms.txt` e o MCP oficial de documentação da AWS ([ADR-0004](0004-tool-tutors.md)). Perdemos o tutor oficial do Angular.
- A US-02 rodou em 2026-12-03: a tabela "Conferência com a pesquisa formal" traz os números, e o campo `checked` tem a data. Uma troca só acontece se o estudante decidir (Q-34).
