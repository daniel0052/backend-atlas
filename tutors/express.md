# Tutor: Express

Ativado por `/tutor express`; a prova, por `/tutor express prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `express` |
| Carrega junto | [`node`](node.md) |
| Pasta de estudo | `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | `express` no `package.json` (a v4 e a v5 mudam o tratamento de erros assíncronos). |

## Etapas do mapa
- 14. Express (Júnior, trilha Node)
- 16. Autenticação (Júnior, trilha Node)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | `llms.txt` do Express (v4 e v5): <https://expressjs.com/llms.txt> | Oficial |
| 2 | Guia do Express: <https://expressjs.com/en/guide/routing.html> | Oficial |

## Fontes da estante
- Express: guia (OpenJS Foundation): <https://expressjs.com/en/guide/routing/>
- Livro: Refactoring (2ª edição) (Martin Fowler): <https://martinfowler.com/books/refactoring.html>
- OWASP Authentication Cheat Sheet (OWASP Foundation): <https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html>

## O que a prova cobre
- Rotas e middlewares
- Tratamento de erros, inclusive assíncronos, na versão em uso
- O que o Express resolveu no J1 que antes estava no módulo http

## Pergunta de teste (US-07.AC-13)
Como um erro lançado numa rota `async` chega ao middleware de erro na versão em uso? A resposta cita expressjs.com.
