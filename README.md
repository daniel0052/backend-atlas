# Backend Atlas

Roadmap de back-end do júnior ao sênior, guiado pelas vagas da região Sul do Brasil, com uma IA tutora que aponta a fonte oficial, mas não escreve o código.

![PHP](https://img.shields.io/badge/PHP-777BB4?logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-FF2D20?logo=laravel&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

## Sobre
**Problema:** estudar com IA sem saber se ela ensina certo, e perder meses em projetos grandes sem terminar.

**Objetivo:** avançar no roadmap sem calendário fixo, um tema por vez, com fontes oficiais conferidas e um projeto real publicado e funcionando ao fim de cada nível.

É um roadmap, não um curso: aqui ficam o caminho (o que estudar, em que ordem, em quais fontes), o progresso e as regras. Os labs ficam na minha máquina. Em cada nível, um projeto real nasce na primeira etapa e cresce a cada uma, em duas trilhas (primeiro PHP e Laravel, depois Node e Express), até ir para um repositório próprio. A prova de cada etapa é o incremento no projeto mais uma prova com a IA, que me faz perguntas. A primeira versão foca nas ferramentas que mais têm vaga na região. Um comando (`/tutor php`, `/tutor laravel`...) ativa a IA como tutora de cada ferramenta ou conteúdo, com a documentação oficial da versão em uso.

## Página principal
O mapa, a estrada (onde estou), o progresso, o caderno e a estante de livros ficam numa página local, em `app/`, que guarda tudo no navegador e exporta quando preciso.

- **Estrada:** o roadmap é uma linha em serpentina, com um ponto por etapa, a cor do nível e o marcador "você está aqui". Clicar num ponto abre a etapa num modal, que também passa para a etapa anterior ou a próxima.
- **Etapa:** abre num modal, com o que entra no projeto e a prova da etapa (incremento, prova com o tutor e vídeo opcional) em visual blueprint, o status (uma etapa por vez), a nota de uma linha, as referências, os livros e o caderno.
- **Projeto real:** o J1 tem uma planta, com o incremento de cada etapa nas duas trilhas.
- **Estante:** livros, com o status de leitura, e referências (documentação oficial e RFCs), separados.
- **Backup e export:** o progresso vai para `data/progress.json`, que é público e eu commito; o caderno vai para `labs/notebook.json`, que é privado e fica fora do git. A página avisa quando o último export passa de 7 dias.

> O júnior do `data/roadmap.json` está conferido nas duas trilhas, com cada fonte aberta e a ordem ajustada pela pesquisa de vagas (T-07 e T-08). O pleno e o sênior têm só etapas e fontes até cada nível começar (T-09).

## Progresso
> Em construção: resumo de `data/progress.json`, o último export da página (US-04, tarefa T-10).

## Regras
- **Tutoria:** a IA ensina, mas não escreve o meu código nem os meus testes. Quando travo, ela dá uma pista, depois a direção e, só se eu pedir de novo, um trecho mínimo fora do meu código. Para estudar um assunto, rodo `/tutor <assunto>` (ex.: `/tutor php`). O protocolo completo está no [`AGENTS.md`](AGENTS.md).
- **Fontes:** só documentação oficial (incluindo RFCs) e livros com título, autor e capítulo, conferidos antes de entrar no mapa. Vídeos, cursos e artigos ficam fora. Quando a IA diverge da fonte, vale a fonte, e a divergência vira a nota da etapa.
- **Duas trilhas, uma etapa por vez:** primeiro PHP (PHP puro, depois Laravel), depois Node (Node puro, depois Express). Em cada trilha, a linguagem vem antes do framework. Só uma etapa fica "estudando" por vez.
- **Projeto real que cresce:** o J1 nasce na primeira etapa e ganha um incremento a cada uma, nas duas trilhas.
- **Quando uma etapa está feita:** o incremento funciona no J1 com testes passando, passei na prova com o tutor (`/tutor <assunto> prova`: de 6 a 8 perguntas, 3 de cada 4 certas sem ajuda) e escrevi a nota. O vídeo explicando a etapa é opcional.
- **Limite:** de 1 a 3 semanas por etapa, sem calendário fixo. Estourou: paro, anoto o que faltou e sigo; a etapa volta para "a fazer" e precisa ficar feita antes de o J1 ficar pronto.
- **Custo zero:** só ferramentas e planos gratuitos; a hospedagem gratuita é conferida na hora do deploy.
- **Pastas de estudo:** `labs/php/` e `labs/node/`, cada uma com `exercises/`, `projects/` e `exams/`, fora do git.
- **Página e export:** a página roda com `npm run dev` em `app/` e guarda tudo no navegador. Exporto o progresso para `data/progress.json` (público, vai no commit) e o caderno para `labs/notebook.json` (privado). A página avisa quando o último export passa de 7 dias.

## Escopo
**Nesta versão:** pesquisa de mercado e relatório (US-01), conferência da stack (US-02), mapa e regras (US-03), progresso por tema e export (US-04), a página principal (US-08), regras de tutoria para agentes de IA (US-05), o projeto real do júnior, J1: estoque e pedidos de uma distribuidora (US-06), e o comando `/tutor`, com um tutor por ferramenta ou conteúdo (US-07).

**Fora:** labs no repositório, aulas e apostilas, vídeos, cursos e artigos como fonte, metas por data, NestJS, Angular e Next.js na primeira versão e, por enquanto, o mercado internacional.

## Stack e arquitetura
| Item | Escolha | Decisão |
|---|---|---|
| Back-end | PHP + Laravel; Node.js + Express (NestJS depois) | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Front-end | React + Vite, com TypeScript e Tailwind CSS | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Banco | MySQL nos labs de PHP; PostgreSQL nos de Node | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Nuvem | Custo zero: plano gratuito no J1, conferido na hora do deploy; AWS a partir do pleno, só no nível gratuito | [ADR-0001](docs/adr/0001-stack-selection.md) |
| Página principal | React + Vite + TypeScript + Tailwind, local; estado no localStorage; export em JSON | [ADR-0005](docs/adr/0005-main-page.md) |
| Visual | O roadmap como uma linha em serpentina, da esquerda para a direita e descendo, com um ponto por etapa e a cor do nível (júnior, pleno, sênior); animações discretas e modo claro e escuro ([tokens](design/tokens.json), [prévia](design/preview.html)) | [ADR-0005](docs/adr/0005-main-page.md) |
| Repositório | Mínimo: README, `app/`, `data/`, `research/`, `AGENTS.md` e `tutors/`; `labs/<ferramenta>/` fica fora do git | [ADR-0002](docs/adr/0002-repository-layout.md) |
| Arquitetura e padrões | Por tema nos labs; monólito em camadas proposto para o J1; Conventional Commits | [ADR-0003](docs/adr/0003-architecture-and-conventions.md) |
| Tutores | Comando `/tutor <assunto>`, com os arquivos em `tutors/` | [ADR-0004](docs/adr/0004-tool-tutors.md) |

## Como rodar e como testar
A página principal roda na minha máquina, com Node.js 20.19 ou mais novo, e abre em `http://localhost:5173`:

```bash
cd app
npm install
npm run dev
```

Os testes da página rodam com `npm test`, e `npm run build` confere os tipos e gera a versão final, tudo dentro de `app/`. Os labs rodam na minha máquina, com Docker, em `labs/<ferramenta>/`. Para estudar um assunto, abro o agente de IA no Atlas e rodo `/tutor <assunto>`; para a prova da etapa, `/tutor <assunto> prova` ([tutores](tutors/README.md)). Os testes de fumaça de cada história estão em [`docs/plan.md`](docs/plan.md).

## Status
Fase 0, estrutura mínima: a página principal (US-08), o protocolo de tutoria (US-05) e o comando `/tutor` com os tutores (US-07) estão prontos; a trilha PHP do mapa está conferida. A [pesquisa de vagas do Sul](research/2026-12-south-region.md) (T-04) confirmou a stack: no recorte júnior + pleno, PHP e Laravel lideram, seguidos de Node.js, com React, PostgreSQL e MySQL. O júnior do mapa está conferido nas duas trilhas, com o Git já na etapa 1 e o Docker na etapa de banco (T-08). Próximo passo: começar a etapa 1 (PHP), com o J1 (T-11) e o `/tutor php` (T-15). Tarefas em [`docs/tasks.md`](docs/tasks.md), especificação em [`docs/spec.md`](docs/spec.md) e resumo em [`docs/dashboard.md`](docs/dashboard.md).

Criado com a [Forja](https://github.com/daniel0052/forja).
