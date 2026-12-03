# Backend Atlas

Roadmap de back-end do júnior ao sênior, guiado pelas vagas da região Sul do Brasil, com uma IA tutora que aponta a fonte oficial, mas não escreve o código.

![PHP](https://img.shields.io/badge/PHP-777BB4?logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-FF2D20?logo=laravel&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

## Sobre
**Problema:** estudar com IA sem saber se ela ensina certo, e perder meses em projetos grandes sem terminar.

**Objetivo:** avançar no roadmap sem calendário fixo, um tema por vez, com fontes oficiais conferidas e um projeto real publicado e funcionando ao fim de cada nível.

É um roadmap, não um curso: aqui ficam o caminho (o que estudar, em que ordem, em quais fontes), o progresso e as regras. Os labs, exercícios pequenos de cada tema, ficam na minha máquina. Ao fim de cada nível, um projeto real vai para um repositório próprio. A primeira versão foca nas ferramentas que mais têm vaga na região. Um comando (`/tutor php`, `/tutor laravel`...) ativa a IA como tutora de cada ferramenta ou conteúdo, com a documentação oficial da versão em uso.

## Mapa
> Em construção: US-03 (tarefas T-07 a T-09). O júnior começa por HTTP, SQL, testes e Docker; a ordem do resto sai da pesquisa de mercado.

## Progresso
> Em construção: US-04 (tarefa T-10).

## Regras
> Em construção: US-03 (tarefa T-06). Até lá, as regras valem pelo [`AGENTS.md`](AGENTS.md).

## Escopo
**Nesta versão:** pesquisa de mercado e relatório (US-01), conferência da stack (US-02), mapa e regras (US-03), progresso por tema (US-04), regras de tutoria para agentes de IA (US-05), o projeto real do júnior, J1: estoque e pedidos de uma distribuidora (US-06), e o comando `/tutor`, com um tutor por ferramenta ou conteúdo (US-07).

**Fora:** labs no repositório, CI no Atlas, aulas e apostilas, vídeos, cursos e artigos como fonte, metas por data, NestJS, Angular e Next.js na primeira versão e, por enquanto, o mercado internacional.

## Stack e arquitetura
| Item | Escolha | Decisão |
|---|---|---|
| Back-end | PHP + Laravel; Node.js + Express (NestJS depois) | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Front-end | React + Vite, com TypeScript e Tailwind CSS | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Banco | MySQL nos labs de PHP; PostgreSQL nos de Node | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Nuvem | Plano gratuito no projeto real júnior; AWS a partir do pleno | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Repositório | Mínimo: README, `research/`, `AGENTS.md` e `tutors/`; `labs/<ferramenta>/` fica fora do git | [ADR-0002](docs/adr/0002-repository-layout.md) |
| Arquitetura e padrões | Por tema nos labs; monólito em camadas proposto para o J1; Conventional Commits | [ADR-0003](docs/adr/0003-architecture-and-conventions.md) |
| Tutores | Comando `/tutor <assunto>`, com os arquivos em `tutors/` | [ADR-0004](docs/adr/0004-tool-tutors.md) |

## Como rodar e como testar
O Atlas não tem código: é para ler aqui no GitHub. Os labs rodam na minha máquina, com Docker, em `labs/<ferramenta>/`. Para estudar um assunto, abro o agente de IA no Atlas e rodo `/tutor <assunto>` (a criar, US-07). Os testes de fumaça do Atlas são manuais e estão em [`docs/plan.md`](docs/plan.md).

## Status
Fase 0, estrutura mínima. Próxima história: US-05 (regras de tutoria). Tarefas em [`docs/tasks.md`](docs/tasks.md), especificação em [`docs/spec.md`](docs/spec.md) e resumo em [`docs/dashboard.md`](docs/dashboard.md).

Criado com a [Forja](https://github.com/daniel0052/forja).
