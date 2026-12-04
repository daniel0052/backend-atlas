# Tutor: React

Ativado por `/tutor react`; a prova, por `/tutor react prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `react` |
| Carrega junto | [`typescript`](typescript.md), [`tailwind`](tailwind.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | `react` no `package.json` da tela. |

## Etapas do mapa
- 7. Front-end (Júnior, trilha PHP)
- 17. Front-end (Júnior, trilha Node)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | `llms.txt` do React: <https://react.dev/llms.txt> | Oficial |
| 2 | Documentação: <https://react.dev/learn> | Oficial |

O front-end só entra quando ensina algo de back-end (BR-15): consumir a API, login, estados de carregamento e erro.

## Fontes da estante
- React: documentação (Meta): <https://react.dev/learn>
- TypeScript Handbook (Microsoft): <https://www.typescriptlang.org/docs/handbook/intro.html>
- Tailwind CSS: documentação (Tailwind Labs): <https://tailwindcss.com/docs>

## O que a prova cobre
- Estado e efeitos ao buscar dados da API
- Estados de carregamento e erro
- Login no navegador e onde guardar o token
- CORS: o que a API do J1 libera e por quê

## Pergunta de teste (US-07.AC-13)
Quando usar `useEffect` para buscar dados, e como evitar a corrida entre respostas? A resposta cita react.dev.
