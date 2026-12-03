---
status: draft
id: ADR-0002
title: Layout mínimo do repositório
decision: proposed
date: 2026-12-01
stories: [US-01, US-03, US-04, US-05, US-07]
---

# ADR-0002 · Layout mínimo do repositório

## Contexto
O repositório é mínimo: README com mapa, progresso e regras; relatório da pesquisa; regras de tutoria no `AGENTS.md`; nada além disso (BR-08). Os labs ficam em `labs/`, listada no `.gitignore`, para que o agente aberto ali leia o `AGENTS.md` da raiz (BR-05, Q-14). O status de cada tema precisa ficar num lugar só (NFR-05). A pesquisa será refeita ao chegar no pleno e no sênior (BR-23, BR-24).

## Decisão
```text
backend-atlas/
├─ README.md            mapa, progresso e regras (+ as seções que a Forja pede)
├─ AGENTS.md            regras do projeto e de tutoria, para qualquer agente
├─ CLAUDE.md GEMINI.md  uma linha: "Read and follow AGENTS.md."
├─ research/
│  └─ 2026-12-south-region.md   relatório da pesquisa (US-01), um arquivo por pesquisa
├─ tutors/              um arquivo por ferramenta ou conteúdo (ADR-0004)
├─ .mcp.json            canais MCP do projeto (ex.: MDN)
├─ labs/                só na máquina do estudante: listada no .gitignore
│  └─ <ferramenta>/     php, laravel, node, express, mysql, postgresql, react, docker...
│     ├─ exercises/     um exercício por pasta (NN-<slug>)
│     ├─ projects/      só projetos reais, cada um com o próprio repositório git
│     └─ exams/         provas
├─ docs/                documentos da Forja (spec, ADRs, plano, tarefas)
├─ project.md
└─ .forja/ e atalhos de cada agente (/forja e /tutor)
```

- **Um arquivo de regras para todos os agentes:** o `AGENTS.md` é a fonte única. `CLAUDE.md` e `GEMINI.md` só apontam para ele, o que evita cópias que saem de sincronia.
- **`labs/` dentro do Atlas e ignorada:** uma linha `labs/` no `.gitignore`. Dentro dela, uma pasta por ferramenta, com `exercises/`, `projects/` e `exams/` (BR-28, Q-16). Os nomes ficam em inglês (BR-17), e o código de cada exercício é do estudante. Um projeto real em `projects/` tem o próprio git e vai para um repositório próprio no GitHub, nunca para o Atlas.
- **Relatório datado em `research/`:** um arquivo por pesquisa (`AAAA-MM-<recorte>.md`), para que a pesquisa do pleno não apague a do júnior.
- **Tutores:** `tutors/<assunto>.md` na raiz, mais um atalho `/tutor` por agente ao lado dos atalhos do `/forja` e um `.mcp.json` com os canais MCP ([ADR-0004](0004-tool-tutors.md)). A BR-08 já inclui os tutores.
- **README com duas tabelas por nível:**
  - Mapa: `Tema | O que praticar | Stack | Fontes | Front-end`. "Stack" é Laravel, Express ou as duas (BR-30).
  - Progresso: `Tema | Status | Laravel | Express | Desde | Nota`. O status vive só aqui (NFR-05). As colunas Laravel e Express marcam qual exercício já passou: num tema comum, o status só vira "feito" com as duas marcadas (BR-30); num tema de uma ferramenta só, a outra coluna fica "—". "Desde" é a data em que o tema virou "estudando" ([S-15](../questions.md)).
  - Projetos reais: `Nível | Projeto | Repositório | Deploy | Status`.

## Alternativas consideradas
- **Labs fora do Atlas, com uma cópia das regras de tutoria.** Rejeitada pelo estudante na Q-14: a cópia sai de sincronia com o `AGENTS.md`.
- **Mapa e progresso numa tabela só por nível.** Rejeitada: com fontes e notas, a tabela fica larga demais para ler no GitHub, e o mapa (estável) se mistura com o progresso (que muda toda semana).
- **Progresso em GitHub Issues ou Projects.** Rejeitada: tira o progresso do README (BR-08) e depende de uma ferramenta fora do repositório.
- **Relatório em `docs/`.** Rejeitada: `docs/` guarda os documentos da Forja, que planejam o Atlas; o relatório é conteúdo de estudo.

## Consequências
- `git status` nunca mostra arquivos de lab (US-05.AC-13). Um `git add -f` em `labs/` ainda passaria: o `AGENTS.md` diz para nunca fazer isso.
- O README cresce com o mapa. Se passar de uma tela por nível, a saída é encurtar as frases, não abrir novos arquivos (BR-08).
- Não há CI no Atlas: os links do README são conferidos à mão (plano de testes em `docs/plan.md`).
