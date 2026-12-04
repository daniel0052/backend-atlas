---
status: draft
id: US-07
title: Tutor por ferramenta ou conteúdo
implementer: IA (arquivos de tutor, comando e configuração de canais, BR-09); nada de código de lab
depends_on: [US-05]
blocked_by: []
covers: [FR-12, FR-13, FR-14, BR-01, BR-02, BR-03, BR-08, BR-12, BR-26, BR-27, BR-28, BR-29, BR-32, NFR-08]
---

# US-07 · Tutor por ferramenta ou conteúdo

**Como** estudante, **quero** ativar com um comando a LLM como tutora de uma ferramenta ou conteúdo (ex.: `/tutor php`, `/tutor laravel`), **para** estudar com a documentação oficial da versão que estou usando, e não com a memória desatualizada do modelo.

## Critérios de aceite
- **US-07.AC-1** Dado o comando `/tutor <assunto>` (ex.: `php`, `laravel`, `http`, `sql`), quando o estudante o roda num agente suportado, então o agente carrega as regras de tutoria do `AGENTS.md` e o arquivo `tutors/<assunto>.md`.
- **US-07.AC-2** Dado um assunto que depende de outro (ex.: `laravel` depende de `php`), quando ativado, então o tutor carrega os dois; `/tutor php` carrega só PHP.
- **US-07.AC-3** Dado um arquivo de tutor, quando aberto, então tem: os temas do mapa que ele cobre, as fontes oficiais, o canal de documentação (MCP, llms.txt ou página) e se o canal é oficial ou de terceiro, como ler a versão em uso e a pasta de estudo da ferramenta ([ADR-0004](../adr/0004-tool-tutors.md)).
- **US-07.AC-4** Dada uma ferramenta com tutor próprio, quando ativada, então o comando usa esse tutor, por baixo das regras de tutoria; sem tutor próprio, usa o nosso (BR-26).
- **US-07.AC-5** Dada uma pergunta, quando o tutor responde, então antes lê a versão em uso na pasta de estudo (`composer.json`, `package.json` ou `docker compose`), consulta o canal dessa versão e cita a página oficial com a versão (BR-27).
- **US-07.AC-6** (negativo) Dado um canal de terceiro (Context7, pg-aiguide), quando usado, então a citação nunca aponta para ele: aponta para a página oficial (BR-27).
- **US-07.AC-7** (negativo) Dado um canal fora do ar ou sem resultado, quando o tutor responde, então diz que não conseguiu consultar e marca a resposta como "não confirmada" (BR-03).
- **US-07.AC-8** Dado o pedido de um exercício, quando o tutor o propõe, então cria o enunciado e o que ele precisa cumprir em `labs/<ferramenta>/exercises/NN-<slug>/`, sem código de solução nem testes (BR-01, BR-28).
- **US-07.AC-9** Dado o comando `/tutor <assunto> prova`, quando o estudante o roda, então a IA começa a fazer perguntas sobre a etapa atual e o código do projeto, uma por vez, como numa entrevista técnica; o estudante responde, a IA corrige citando a fonte de cada correção e registra o resultado em `labs/<ferramenta>/exams/` (BR-29).
- **US-07.AC-10** (negativo) Dado o pedido de um projeto que não é real (problema plausível e publicável, com dados fictícios), quando avaliado, então o tutor não cria nada em `projects/`: lá só fica o projeto real do nível, que cresce a cada etapa (BR-12, BR-13, BR-28).
- **US-07.AC-11** (negativo) Dado um app Laravel com o Boost instalado, quando o Boost gera as guidelines do agente, então a regra de tutoria (BR-01) também está em `.ai/guidelines` e prevalece: o agente não escreve o código do estudante.
- **US-07.AC-12** Dado um agente com comando de projeto (Claude Code, Gemini CLI, Copilot, Cursor, Antigravity), quando o estudante procura o comando, então há um atalho `/tutor` que aponta para os mesmos arquivos em `tutors/`, como os atalhos do `/forja`.
- **US-07.AC-13** Dada uma pergunta de teste por assunto, quando feita depois de ativar o tutor, então a resposta cita a URL oficial e a versão; se não citar, o tutor é ajustado.
- **US-07.AC-14** Dado um agente sem comando de projeto (como o Codex), quando o estudante pede "ative o tutor de php", então o agente faz o mesmo que `/tutor php`, seguindo a seção "Tutor" do `AGENTS.md`.
- **US-07.AC-15** (negativo) Dado um app Laravel com o Boost, quando os canais são configurados, então a Tinker fica desligada, e o agente não executa código no app do estudante; o `.mcp.json` não tem segredo ([ADR-0004](../adr/0004-tool-tutors.md)).
- **US-07.AC-16** Dado o tutor ativado, quando ele mostra os temas e o progresso do assunto, então lê os temas de `data/roadmap.json` e o progresso de `data/progress.json` (o último export); se o export estiver velho, avisa (BR-32).

## Notas
- Na stack atual, nenhuma ferramenta tem tutor próprio. O Angular tinha (`ai_tutor`), mas saiu da stack. O que existe são canais oficiais de documentação (Laravel Boost, llms.txt do Node, do Express, do React e do Docker, MCP do MDN e da AWS), e os nossos tutores usam esses canais.
- O levantamento dos canais está no ADR-0004. Conferir de novo na hora de configurar, porque esses canais mudam rápido.
