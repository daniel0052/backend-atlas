---
status: draft
id: ADR-0002
title: Layout mínimo do repositório
decision: accepted
date: 2026-12-02
stories: [US-01, US-03, US-04, US-05, US-07, US-08]
---

# ADR-0002 · Layout mínimo do repositório

## Contexto
O repositório é mínimo (BR-08). Ele guarda:
- o README, com regras e resumo do progresso;
- a página principal e os dados dela;
- o relatório da pesquisa;
- as regras de tutoria no `AGENTS.md`;
- os tutores.

Os labs ficam em `labs/`, listada no `.gitignore`, para que o agente aberto ali leia o `AGENTS.md` da raiz (BR-05, BR-28). O estado do estudante vive no localStorage da página e só chega ao repositório pelo export (BR-32). A pesquisa será refeita ao chegar no pleno e no sênior (BR-23, BR-24).

## Decisão
```text
backend-atlas/
├─ README.md            regras, resumo do progresso e como abrir a página (+ as seções que a Forja pede)
├─ AGENTS.md            regras do projeto e de tutoria, para qualquer agente
├─ CLAUDE.md GEMINI.md  uma linha: "Read and follow AGENTS.md."
├─ app/                 página principal: React + Vite + TypeScript + Tailwind (ADR-0005)
├─ data/
│  ├─ roadmap.json      conteúdo-base: níveis, temas, fontes, estante, projetos reais (mantido pela IA)
│  └─ progress.json     progresso exportado pela página (commitado pelo estudante)
├─ research/
│  └─ 2026-12-south-region.md   relatório da pesquisa (US-01), um arquivo por pesquisa
├─ tutors/              um arquivo por ferramenta ou conteúdo (ADR-0004)
├─ .mcp.json            canais MCP do projeto (ex.: MDN)
├─ labs/                só na máquina do estudante: listada no .gitignore
│  ├─ notebook.json     caderno exportado pela página (privado)
│  └─ <ferramenta>/     php, laravel, node, express, mysql, postgresql, react, docker...
│     ├─ exercises/     um exercício por pasta (NN-<slug>)
│     ├─ projects/      só projetos reais, cada um com o próprio repositório git
│     └─ exams/         provas
├─ design/              tokens.json (claro e escuro) e preview.html da página (ADR-0005)
├─ docs/                documentos da Forja (spec, ADRs, plano, tarefas)
├─ project.md
└─ .forja/ e atalhos de cada agente (/forja e /tutor)
```

- **Um arquivo de regras para todos os agentes:** o `AGENTS.md` é a fonte única. `CLAUDE.md` e `GEMINI.md` só apontam para ele, o que evita cópias que saem de sincronia.
- **`labs/` dentro do Atlas e ignorada:** uma linha `labs/` no `.gitignore`. Dentro dela, uma pasta por ferramenta, com `exercises/`, `projects/` e `exams/` (BR-28, Q-16), e o `notebook.json` exportado. Os nomes ficam em inglês (BR-17), e o código de cada exercício é do estudante. Um projeto real em `projects/` tem o próprio git e vai para um repositório próprio no GitHub, nunca para o Atlas.
- **Dados da página em `data/`:** o `roadmap.json` é escrito pela IA; o `progress.json` só muda pelo export da página. O esquema dos dois está no [`data-model.md`](../data-model.md).
- **Relatório datado em `research/`:** um arquivo por pesquisa (`AAAA-MM-<recorte>.md`), para que a pesquisa do pleno não apague a do júnior.
- **Tutores:** `tutors/<assunto>.md` na raiz, mais um atalho `/tutor` por agente ao lado dos atalhos do `/forja` e um `.mcp.json` com os canais MCP ([ADR-0004](0004-tool-tutors.md)).
- **O que a página mostra** (antes previsto em tabelas do README):
  - o roadmap como linha em serpentina, com zonas de nível ([ADR-0005](0005-main-page.md));
  - mapa: tema, o que praticar, stack, fontes e front-end;
  - progresso: status, Laravel, Express, desde quando e nota;
  - caderno;
  - estante;
  - projetos reais.

  O README mostra só o resumo do `data/progress.json`: tema atual, temas feitos por nível e projetos reais.

## Alternativas consideradas
- **Labs fora do Atlas, com uma cópia das regras de tutoria.** Rejeitada pelo estudante na Q-14: a cópia sai de sincronia com o `AGENTS.md`.
- **Mapa e progresso em tabelas no README.** Substituída pela página principal (R-26, ADR-0005). O README continua com o resumo, para quem visita o GitHub.
- **Progresso em GitHub Issues ou Projects.** Rejeitada: depende de uma ferramenta fora do repositório e do navegador.
- **Relatório em `docs/`.** Rejeitada: `docs/` guarda os documentos da Forja, que planejam o Atlas; o relatório é conteúdo de estudo.

## Consequências
- `git status` nunca mostra arquivos de lab nem o caderno (US-05.AC-13). Um `git add -f` em `labs/` ainda passaria: o `AGENTS.md` diz para nunca fazer isso.
- O README fica curto, e a página carrega o detalhe.
- Não há CI no Atlas: os testes da página rodam na máquina (`npm test`), e os links do README e do `roadmap.json` são conferidos à mão (plano de testes em `docs/plan.md`).
