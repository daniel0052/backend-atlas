# Tutor: PostgreSQL

Ativado por `/tutor postgresql`; a prova, por `/tutor postgresql prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `postgresql` |
| Carrega junto | [`sql`](sql.md) |
| Pasta de estudo | `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | A imagem do PostgreSQL no `docker compose` (ex.: `postgres:17`); ou `SELECT version();`. |

## Etapas do mapa
- 13. Banco de dados (Júnior, trilha Node)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Documentação, pela versão: <https://www.postgresql.org/docs/current/> | Oficial |
| 2 | pg-aiguide (MCP de busca no manual), só para achar a página: <https://github.com/timescale/pg-aiguide> | Terceiro: a citação é sempre o postgresql.org |

Sem `llms.txt` oficial.

## Fontes da estante
- PostgreSQL Documentation (PostgreSQL Global Development Group): <https://www.postgresql.org/docs/current/>
- node-postgres (Brian Carlson): <https://node-postgres.com/>
- Livro: SQL Antipatterns, Volume 1: Avoiding the Pitfalls of Database Programming (Bill Karwin): <https://pragprog.com/titles/bksap1/sql-antipatterns-volume-1/>
- Docker Docs: Learn (Docker): <https://docs.docker.com/learn/>

## O que a prova cobre
- Tipos (inclusive `jsonb`) e restrições
- Índices e o `EXPLAIN`
- Consultas parametrizadas com o driver `pg` e transações

## Pergunta de teste (US-07.AC-13)
Qual a diferença entre `json` e `jsonb`? A resposta cita postgresql.org/docs com a versão.
