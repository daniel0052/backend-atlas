---
status: draft
updated: 2026-12-02
---

# Tarefas

Cada tarefa cabe num PR pequeno. Nas tarefas do Atlas, quem implementa é a IA (BR-09). Estudar os temas e fazer os exercícios é trabalho do estudante e não vira tarefa daqui: o progresso fica na US-04. Fases e critérios de pronto estão em [`plan.md`](plan.md).

## Fase 0 · Estrutura mínima
- [ ] T-01 (US-05) Escrever o protocolo de tutoria no `AGENTS.md`, acima da seção `## Forja`: escada de dicas, fontes primárias, referências confirmadas, divergências viram nota, revisão sem reescrever, o que a IA pode escrever no Atlas e nos projetos reais, proibição de `git add -f` em `labs/` e de material didático · depends on: —
- [x] T-02 (US-05) Listar `labs/` no `.gitignore` e conferir com `git check-ignore -v labs/php/exercises/probe.txt` · depends on: — · feita em 2026-12-02
- [ ] T-03 (US-05) Rodar o roteiro manual de tutoria em pelo menos um agente, com um pedido para cada critério (US-05.AC-1 a AC-15), e ajustar o `AGENTS.md` onde algum falhar · depends on: T-01, T-02, T-15
- [ ] T-06 (US-03) Escrever a seção de regras do README: tutoria e comando `/tutor` (link para o `AGENTS.md`), fontes aceitas, limite de 1 a 3 semanas, quando um tema está feito, um tema por vez, pastas de estudo · depends on: T-01
- [ ] T-12 (US-07) Conferir de novo o canal de cada assunto da tabela do ADR-0004 e fechar as lacunas (Tailwind CSS, Git e GitHub) · depends on: —
- [ ] T-13 (US-07) Escrever os tutores em `tutors/<assunto>.md`: php, laravel, node, express, sql, mysql, postgresql, react, typescript, tailwind, docker, git e http, cada um com temas, dependências, fontes, canal, leitura da versão e pasta de estudo · depends on: T-01, T-12
- [ ] T-14 (US-07) Criar o comando `/tutor <assunto>` com um atalho por agente que tenha comando de projeto (Claude Code, Gemini CLI, Copilot, Cursor, Antigravity), como os do `/forja`, e uma seção "Tutor" no `AGENTS.md` para os demais (como o Codex); configurar os canais MCP (MDN no `.mcp.json`; Laravel Boost com a guideline de tutoria em cada app Laravel) · depends on: T-13
- [ ] T-15 (US-07) Testar `/tutor php` e `/tutor laravel` em pelo menos um agente: carrega o tutor, lê a versão, cita a URL oficial, cria um exercício em `exercises/` e uma prova em `exams/`; ajustar o que falhar · depends on: T-02, T-14

## Fase 1 · Pesquisa
- [ ] T-04 (US-01) Pesquisar vagas de back-end e full stack da região Sul em fontes públicas e publicar o relatório em `research/2026-12-south-region.md`, em até 1 semana · depends on: —
- [ ] T-05 (US-02) Comparar o relatório com a stack da primeira versão (ADR-0001), registrar os números lado a lado e levar ao estudante qualquer item que tenha mudado de lugar · depends on: T-04

## Fase 2 · Mapa
- [ ] T-07 (US-03) Montar o mapa do júnior, parte 1: HTTP, SQL, testes e Docker, com o que praticar, a coluna Stack (Laravel, Express ou as duas, BR-30) e fontes confirmadas · depends on: T-06
- [ ] T-08 (US-03) Montar o mapa do júnior, parte 2: demais temas na ordem da pesquisa, com fontes; marcar os temas com front-end; segurança com o OWASP ASVS nível 1; um tema curto de diferenças entre MySQL e PostgreSQL; motivo de cada divergência do roadmap.sh · depends on: T-05, T-07
- [ ] T-09 (US-03) Montar o mapa do pleno e do sênior, só com temas e fontes (BR-24): padrões de projeto, Clean Architecture, mensageria, CI/CD, AWS, system design, DDD, Kubernetes e o que mais a pesquisa mostrar · depends on: T-08

## Fase 3 · Estudo
- [ ] T-10 (US-04) Montar a tabela de progresso (tema, status, Laravel, Express, desde, nota) e a tabela de projetos reais com a linha do J1 · depends on: T-07

## Fase 4 · Projeto real J1
- [ ] T-11 (US-06) Com todos os temas do júnior "feito": criar o repositório do J1 pelo modelo da Forja, na stack escolhida pelo estudante ao fim do júnior (BR-30), em `labs/<ferramenta>/projects/`, com um `project.md` que traga a BR-01, a BR-22 e o escopo de MVP, e registrar o link no README do Atlas · depends on: T-08, T-10 e todos os temas do júnior feitos

## Ordem sugerida
T-01 e T-02 → T-12 → T-13 → T-14 → T-15 → T-03 → T-06 → T-07, com T-04 correndo junto (é a semana da pesquisa) → T-05 → T-08 → T-10 → T-09. Depois começa o estudo.
