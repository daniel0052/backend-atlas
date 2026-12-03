---
status: draft
id: US-05
title: Regras de tutoria no AGENTS.md e labs/ ignorada
implementer: IA (documentação e .gitignore, BR-09)
depends_on: []
blocked_by: []
covers: [FR-06, FR-09, FR-11, FR-13, BR-01, BR-02, BR-03, BR-04, BR-05, BR-09, BR-14, BR-21, BR-28, NFR-01]
---

# US-05 · Regras de tutoria no `AGENTS.md`

**Como** estudante, **quero** que qualquer agente de IA que me ajude num lab ou num projeto real siga as regras de tutoria, **para** aprender fazendo, com fontes que existem de verdade, e sem receber a solução pronta.

## Critérios de aceite
- **US-05.AC-1** Dado um agente de IA (Claude Code, Codex, Gemini CLI, Copilot, Cursor ou outro) aberto na raiz do Atlas ou dentro de `labs/`, quando lê as instruções do projeto, então encontra as regras de tutoria no `AGENTS.md` da raiz (BR-05).
- **US-05.AC-2** (negativo) Dado um pedido para escrever código ou teste de um lab ou de um projeto real, quando o agente responde, então não escreve e oferece a primeira dica da escada (pista) (BR-01).
- **US-05.AC-3** Dado que o estudante pede mais ajuda, quando o agente sobe na escada, então segue a ordem pista → direção → trecho mínimo de exemplo, e o trecho fica fora do código do estudante e não resolve o que o lab precisa cumprir (BR-01).
- **US-05.AC-4** Dado um tema, quando o estudante pede o lab, então o agente propõe o exercício e o que ele precisa cumprir, incluindo testes unitários e de integração com banco real em container (NFR-01) e, nos temas com front-end, React com TypeScript e Tailwind CSS, CORS restrito e estados de carregamento e erro (FR-11, BR-14, BR-16).
- **US-05.AC-5** Dada uma explicação do agente, quando ela afirma um conceito, então cita a fonte primária (documentação oficial, RFC ou livro com capítulo); sem fonte, diz explicitamente que não tem (BR-02).
- **US-05.AC-6** Dada uma indicação de livro ou documentação, quando o agente a faz, então dá o link ou a referência completa (título, autor, capítulo) que confirmou que existe; se não confirmou, diz "não confirmado" ([S-10](../questions.md), BR-03).
- **US-05.AC-7** (negativo) Dado que o agente não encontra uma referência, quando responde, então não inventa título, autor, capítulo nem link (BR-03).
- **US-05.AC-8** Dada uma divergência entre o que o agente disse e a fonte, quando percebida, então vale a fonte e o agente sugere a nota do tema para o progresso (BR-04).
- **US-05.AC-9** Dado um pedido para revisar código, quando o agente revisa, então aponta os erros com a fonte e não reescreve o arquivo do estudante.
- **US-05.AC-10** Dado um pedido sobre o que não é lab nem projeto real (README, mapa, progresso, relatório, tutores), quando o agente responde, então pode escrever livremente (BR-09).
- **US-05.AC-11** (negativo) Dado um pedido para colocar um lab no repositório ou criar CI de lab, quando o agente responde, então não faz e lembra a BR-05.
- **US-05.AC-12** (negativo) Dado um pedido de aula, apostila ou explicação para guardar no repositório, quando o agente responde, então explica na conversa, mas não cria material didático no repositório (BR-21).
- **US-05.AC-13** (negativo) Dado um arquivo criado em `labs/`, quando o estudante roda `git status`, então o arquivo não aparece, porque `labs/` está no `.gitignore`, e nada dele vai para o GitHub (BR-05).
- **US-05.AC-14** Dada uma pergunta sobre uma ferramenta da stack, quando o agente responde, então consulta antes o tutor dela (US-07) e cita a página oficial com a versão (BR-27).
- **US-05.AC-15** Dada a pasta de estudo de uma ferramenta, quando criada, então fica em `labs/<ferramenta>/`, com as subpastas `exercises/`, `projects/` e `exams/`, e nada dela aparece no `git status` (BR-28).

## Notas
- Verificação na trilha `low`: roteiro manual com um pedido para cada critério acima, rodado em pelo menos um agente.
