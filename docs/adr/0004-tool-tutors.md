---
status: draft
id: ADR-0004
title: Tutor por ferramenta ou conteúdo, ativado por comando
decision: accepted
date: 2026-12-02
stories: [US-05, US-07]
---

# ADR-0004 · Tutor por ferramenta ou conteúdo, ativado por comando

## Contexto
O problema do projeto é estudar com IA sem saber se ela ensina certo. O modelo responde de memória, e a memória fica velha: as APIs mudam a cada versão. O estudante quer usar a LLM como tutora, ativada por um comando por ferramenta ou conteúdo, por exemplo o tutor de PHP com Laravel ou só de PHP (Q-18). Se a ferramenta tem tutor próprio, ele é usado; se não, criamos um para a LLM ser precisa e ensinar o conteúdo corretamente (Q-19, BR-26). O canal só busca o texto, e a citação é sempre a página oficial com a versão (BR-27).

## Decisão
1. **Um comando com argumento:** `/tutor <assunto> [assunto...] [prova]`; com `prova` no fim, a IA aplica a prova da etapa (BR-29, R-49). O assunto pode ser uma ferramenta (`php`, `laravel`, `express`, `react`, `mysql`) ou um conteúdo (`http`, `sql`, `git`; `system-design` a partir do pleno). Exemplos: `/tutor php`, `/tutor laravel`, `/tutor http`.
2. **Um arquivo neutro por assunto:** `tutors/<assunto>.md`, que funciona em qualquer agente. Ele traz:
   - os temas do mapa que cobre;
   - as dependências (ex.: `laravel` carrega `php`);
   - as fontes oficiais e o canal de documentação, com o dono do canal (oficial ou terceiro);
   - como ler a versão em uso na pasta de estudo;
   - a pasta de estudo da ferramenta (`labs/<ferramenta>/`).
   O protocolo de tutoria (escada de dicas, fontes, divergências) fica no `AGENTS.md`, num lugar só, e os tutores apontam para ele.
3. **Um atalho por agente**, como os do `/forja`: um arquivo pequeno em cada pasta de agente (`.claude/`, `.gemini/`, `.github/`, `.cursor/`, `.agents/`) que só manda ler o `AGENTS.md` e os arquivos `tutors/` pedidos no argumento. Agentes sem comando de projeto (como o Codex, que também chama a Forja por texto: "rode a Forja") usam uma seção "Tutor" no `AGENTS.md`: o pedido "ative o tutor de php" faz o mesmo que `/tutor php`.
4. **O que o tutor faz ao ser ativado:**
   1. lê a versão da ferramenta na pasta em que o estudante está;
   2. confere o canal da documentação;
   3. mostra os temas (de `data/roadmap.json`) e o progresso (de `data/progress.json`, o último export) daquele assunto;
   4. oferece explicar um tema, propor o incremento da etapa no projeto real ou um exercício (em `exercises/`), aplicar a prova (registrada em `exams/`) ou revisar código.
   Em `projects/` fica só o projeto real do nível, que nasce na primeira etapa e cresce a cada uma (BR-12, R-45). O passo a passo, inclusive o da prova, está no `AGENTS.md`.
5. **Ordem de preferência do canal:**
   1. tutor ou MCP oficial da ferramenta;
   2. `llms.txt` oficial;
   3. a página oficial da documentação, acessada direto;
   4. canal de terceiro com conteúdo oficial (Context7, pg-aiguide), só para buscar o texto.
6. **A tutoria manda:** a regra de tutoria (BR-01) vale por cima de qualquer guideline de ferramenta. No Laravel Boost, ela entra em `.ai/guidelines` de cada app Laravel.
7. **Tutor próprio da ferramenta:** quando existir, o `/tutor` daquele assunto o chama por baixo das regras de tutoria. Hoje nenhuma ferramenta da stack tem um: o Angular tinha (`ai_tutor`), mas saiu da stack.
8. **Ferramentas que executam código ficam desligadas:** no Laravel Boost, a Tinker (que executa PHP qualquer dentro do app) não é ativada; ficam a busca na documentação e as ferramentas de leitura. Quem roda o código do exercício é o estudante (BR-01), e nada executa sem ele ver. O `.mcp.json` só tem canais públicos, sem segredo, porque vai para o GitHub ([`security.md`](../security.md)).

### Canais por ferramenta (levantamento de 2026-12-02, conferido de novo em 2026-12-03)
| Ferramenta | Canal | De quem | Tutor |
|---|---|---|---|
| PHP | `php.net/manual` direto; Context7 de reserva | Oficial (sem `llms.txt` nem MCP) | Nosso |
| Laravel | Laravel Boost: MCP com Search Docs pela versão instalada e guidelines, instalado em cada app Laravel | Oficial | Nosso, usando o Boost, com a guideline de tutoria |
| Node.js | `nodejs.org/llms.txt`, também por versão | Oficial | Nosso, com o `llms.txt` |
| Express | `expressjs.com/llms.txt` (v4 e v5) | Oficial | Nosso, com o `llms.txt` |
| MySQL | `dev.mysql.com/doc` direto; nada oficial para IA | Oficial (só a página) | Nosso |
| PostgreSQL | `postgresql.org/docs`; pg-aiguide (MCP de busca no manual) | Página oficial; MCP de terceiro | Nosso |
| React | `react.dev/llms.txt` | Oficial | Nosso, com o `llms.txt` |
| TypeScript | Handbook em `typescriptlang.org`; nenhum `llms.txt` oficial encontrado | Oficial (só a página) | Nosso |
| Tailwind CSS | `tailwindcss.com/docs`; sem `llms.txt` (conferido em 2026-12-03) | Oficial (só a página) | Nosso |
| Docker | `docs.docker.com/llms.txt` e páginas em `.md` | Oficial | Nosso, com o `llms.txt` |
| HTTP, HTML, CSS, JS | MCP remoto do MDN (`mcp.mdn.mozilla.net`, experimental: guarda as consultas e aceita um cabeçalho que desliga a análise de uso); RFCs no `rfc-editor.org` | Oficial | Nosso, com o MCP do MDN (no `.mcp.json`) e as RFCs |
| Git e GitHub | `git-scm.com/docs` (sem `llms.txt`) e `docs.github.com/llms.txt` | Oficial | Nosso, com o `llms.txt` do GitHub |
| AWS (pleno) | AWS Documentation MCP Server (awslabs) ou AWS Knowledge MCP (remoto) | Oficial | Nosso, com o MCP da AWS |

## Alternativas consideradas
- **Um comando por ferramenta** (`/tutor-php`, `/tutor-laravel`). Rejeitada: multiplica os atalhos por 6 agentes e não combina assuntos. Um comando com argumento faz as duas coisas.
- **Uma skill do Claude Code por ferramenta.** Rejeitada como base: só o Claude Code leria. O arquivo neutro com atalhos finos segue o modelo do `/forja`.
- **Confiar na memória do modelo.** Rejeitada: é exatamente o problema que o projeto quer resolver.
- **Context7 para tudo.** Rejeitada como canal principal: é de terceiro, depende de um serviço só e não vale como citação. Fica de reserva.
- **Um MCP próprio que busca nas documentações oficiais.** Adiada: seria o mais preciso, mas é um projeto de código, e pela BR-01 quem escreve é o estudante. Pode virar um projeto depois.

## Consequências
- Cada agente tem o próprio formato de comando e de configuração de MCP (o Claude Code lê `.mcp.json` na raiz; o Cursor, `.cursor/mcp.json`). A US-07 confere o formato de cada um ao criar os atalhos.
- O Laravel Boost é dependência de desenvolvimento de cada app Laravel: fica dentro do app, em `labs/php/projects/j1/`, não no Atlas. A guideline de tutoria a copiar para `.ai/guidelines/` está em `tutors/laravel-boost-guideline.md`.
- O MCP do MDN é experimental e pode sair do ar, e os canais mudam rápido. Cada tutor ganha uma pergunta de teste (US-07.AC-13), repetida ao trocar de versão.
- Exercícios e provas criados pelo tutor ficam em `labs/`, fora do git: o histórico do estudo fica só na máquina, e o progresso público fica no README.
