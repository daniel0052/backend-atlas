---
status: draft
updated: 2026-12-03
---

# Tarefas

Cada tarefa cabe num PR pequeno. Nas tarefas do Atlas, incluindo a página principal, quem implementa é a IA (BR-09, BR-31). Estudar os temas e fazer os exercícios é trabalho do estudante e não vira tarefa daqui. Fases e critérios de pronto estão em [`plan.md`](plan.md).

## Fase 0 · Estrutura mínima
- [ ] T-01 (US-05) Escrever o protocolo de tutoria no `AGENTS.md`, acima da seção `## Forja`: escada de dicas, fontes primárias, referências confirmadas, divergências viram nota, revisão sem reescrever, o que a IA pode escrever no Atlas e nos projetos reais, proibição de `git add -f` em `labs/` e de material didático · depends on: —
- [x] T-02 (US-05) Listar `labs/` no `.gitignore` e conferir com `git check-ignore -v labs/php/exercises/probe.txt` · depends on: — · feita em 2026-12-02
- [ ] T-03 (US-05) Rodar o roteiro manual de tutoria em pelo menos um agente, com um pedido para cada critério (US-05.AC-1 a AC-15), e ajustar o `AGENTS.md` onde algum falhar · depends on: T-01, T-02, T-15
- [ ] T-06 (US-03) Escrever a seção de regras do README: tutoria e comando `/tutor` (link para o `AGENTS.md`), fontes aceitas, limite de 1 a 3 semanas, quando um tema está feito, um tema por vez, pastas de estudo, como abrir a página e exportar · depends on: T-01
- [ ] T-12 (US-07) Conferir de novo o canal de cada assunto da tabela do ADR-0004 e fechar as lacunas (Tailwind CSS, Git e GitHub) · depends on: —
- [ ] T-13 (US-07) Escrever os tutores em `tutors/<assunto>.md`: php, laravel, node, express, sql, mysql, postgresql, react, typescript, tailwind, docker, git e http, cada um com temas, dependências, fontes, canal, leitura da versão e pasta de estudo · depends on: T-01, T-12
- [ ] T-14 (US-07) Criar o comando `/tutor <assunto>`, com o modo prova (`/tutor <assunto> prova`: a IA faz perguntas, como numa entrevista técnica, e registra o resultado em `exams/`), e um atalho por agente que tenha comando de projeto (Claude Code, Gemini CLI, Copilot, Cursor, Antigravity), como os do `/forja`, e uma seção "Tutor" no `AGENTS.md` para os demais (como o Codex); configurar os canais MCP (MDN no `.mcp.json`; Laravel Boost com a guideline de tutoria em cada app Laravel) · depends on: T-13
- [ ] T-15 (US-07) Testar `/tutor php` e `/tutor laravel` em pelo menos um agente: carrega o tutor, lê a versão e o `data/progress.json`, cita a URL oficial, cria um exercício em `exercises/` e uma prova em `exams/`; ajustar o que falhar · depends on: T-02, T-14

## Fase 1 · Pesquisa
- [ ] T-04 (US-01) Pesquisar vagas de back-end e full stack da região Sul em fontes públicas e publicar o relatório em `research/2026-12-south-region.md`, em até 1 semana · depends on: —
- [ ] T-05 (US-02) Comparar o relatório com a stack da primeira versão (ADR-0001), registrar os números lado a lado e levar ao estudante qualquer item que tenha mudado de lugar · depends on: T-04

## Fase 2 · Página e mapa
- [x] T-16 (US-08) Criar o app em `app/` (React + Vite + TypeScript + Tailwind + Vitest): esquemas e tipos de `roadmap.json`, `progress.json` e `notebook.json` (zod), camada de armazenamento no localStorage (`atlas:v1:*`), leitura de `../data/roadmap.json` e um `data/roadmap.json` de exemplo mínimo; testes do esquema primeiro · depends on: — · feita em 2026-12-03 (dependências com versão fixada; o servidor de desenvolvimento só libera `app/` e `data/`; o `data/roadmap.json` de exemplo traz o júnior da prévia e os temas do pleno e do sênior sem "o que praticar", e as tarefas T-07 a T-09 o substituem)
- [x] T-20 (US-08) Gerar `design/tokens.json` (claro e escuro, contraste conferido pela WCAG AA) e `design/preview.html` com a linha em serpentina (esboço de 2026-12-03, aprovado na R-41), sem desenho de estrada · depends on: — · feita em 2026-12-03 (48 pares de contraste conferidos, nenhum ajuste; prévia conferida no navegador nos dois modos). Blueprint, estradas ilustradas e interfaces de rodovia foram descartadas (R-37 a R-39)
- [x] T-17 (US-08, US-04) Regras do progresso em funções puras, com testes primeiro (um tema estudando por vez; "feito" num tema comum só com Laravel e Express; tema que estoura volta para "a fazer"); tokens de `design/tokens.json` no Tailwind como variáveis CSS, com troca de tema salva (`atlas:v1:theme`); tela da linha em serpentina com zonas de nível e *stepper*, como em `design/preview.html`, animada e com movimento reduzido respeitado, e do tema (o que praticar, stack, fontes, status, colunas, desde, nota) · depends on: T-16, T-20 · feita em 2026-12-03 ("feito" também pede a nota escrita, pela BR-06; o tema que passa de 3 semanas mostra o aviso e o botão "Parar o tema", que pede a nota com o que faltou; o projeto real só sai de "a fazer" com o nível feito, pela BR-12; a paleta padrão do Tailwind fica desligada, e um teste confere os tokens e o contraste no CSS)
- [x] T-18 (US-08) Caderno por tema (salvo na hora, com data) e estante com status de leitura · depends on: T-16, T-20 · feita em 2026-12-03
- [x] T-19 (US-08, US-04) Exportar e importar progresso e caderno, com validação e testes do ciclo exportar → importar; aviso de export depois de 7 dias; conferir que nenhuma requisição de rede é feita para dados · depends on: T-17, T-18 · feita em 2026-12-03 (o aviso também aparece quando nunca houve export e já há progresso; importar o caderno pede confirmação antes de trocar as anotações; no navegador, todas as requisições foram para `localhost`)
- [x] T-21 (US-08, US-04) Refazer a página para as trilhas e a prova (R-42 a R-48): etapas por trilha, com o rótulo da trilha na linha; a prova da etapa (incremento no projeto, prova com o tutor e vídeo opcional) no lugar das colunas Laravel e Express; o projeto real com o status vindo das etapas e uma planta em blueprint; o incremento e a prova em blueprint, com tokens novos e contraste conferido; estante com livros e referências separados; etapa em modal · depends on: T-17, T-18, T-19 · feita em 2026-12-03
- [ ] T-07 (US-03) Preencher o `data/roadmap.json` do júnior, trilha PHP (PHP, HTTP, banco de dados, Laravel, testes, autenticação, front-end, Docker, segurança e deploy), com o incremento do J1 em cada etapa, o assunto do tutor da prova e fontes confirmadas, separadas em livros e referências · depends on: T-06, T-16
- [ ] T-08 (US-03) Preencher a trilha Node do júnior (Node, HTTP, banco de dados, Express e as etapas seguintes, refazendo o J1) e ajustar a prioridade dos temas com a pesquisa, com fontes; marcar as etapas com front-end; segurança com o OWASP ASVS nível 1; um tema curto de diferenças entre MySQL e PostgreSQL; motivo de cada divergência do roadmap.sh · depends on: T-05, T-07
- [ ] T-09 (US-03) Preencher o pleno e o sênior, só com temas e fontes (BR-24): padrões de projeto, Clean Architecture, mensageria, CI/CD, AWS, system design, DDD, Kubernetes e o que mais a pesquisa mostrar · depends on: T-08
- [ ] T-10 (US-04) Primeiro export do progresso para `data/progress.json` e resumo do progresso no README (tema atual, temas feitos por nível, projetos reais), incluindo a linha do J1 · depends on: T-07, T-19

## Fase 3 · Estudo e J1
- [ ] T-11 (US-06) Na primeira etapa da trilha PHP: criar o repositório do J1 pelo modelo da Forja, em `labs/php/projects/j1/`, com um `project.md` que traga a BR-01, a BR-22, o escopo de MVP e o diferencial que impressiona quem recruta (US-06.AC-9), e registrar o link no `data/roadmap.json`; repetir em `labs/node/projects/j1/` na primeira etapa da trilha Node · depends on: T-07

## Ordem sugerida
T-01 → T-12 → T-13 → T-14 → T-15 → T-03 → T-06. Em paralelo: T-04 (a semana da pesquisa) e T-16 → T-17 → T-18 → T-19 (a página; o visual já está em `design/`, e a T-17 reaproveita a geometria da serpentina da prévia). Depois: T-07 → T-05 → T-08 → T-10 → T-09. A fase 3 (estudo) é uso da página, sem tarefa.
