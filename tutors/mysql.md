# Tutor: MySQL

Ativado por `/tutor mysql`; a prova, por `/tutor mysql prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `mysql` |
| Carrega junto | [`sql`](sql.md) |
| Pasta de estudo | `labs/php/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | A imagem do MySQL no `docker compose` (ex.: `mysql:8.4`); ou `SELECT VERSION();`. |

## Etapas do mapa
- 3. Banco de dados (Júnior, trilha PHP)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Manual de referência, pela versão: <https://dev.mysql.com/doc/refman/8.4/en/> | Oficial |

Sem canal para IA. O site recusa acesso automatizado (403 em 2026-12-03): se o agente não conseguir abrir a página, diga "não confirmado" e peça ao estudante para abrir o link.

## Fontes da estante
- MySQL 8.4 Reference Manual (Oracle): <https://dev.mysql.com/doc/refman/8.4/en/>
- PHP Manual: PDO (The PHP Group): <https://www.php.net/manual/en/book.pdo.php>
- Livro: SQL Antipatterns, Volume 1: Avoiding the Pitfalls of Database Programming (Bill Karwin): <https://pragprog.com/titles/bksap1/sql-antipatterns-volume-1/>
- Docker Docs: Learn (Docker): <https://docs.docker.com/learn/>

## O que a prova cobre
- Tipos de coluna e conjunto de caracteres (`utf8mb4`)
- Índices e o `EXPLAIN`
- PDO: consultas preparadas e transações

## Pergunta de teste (US-07.AC-13)
Por que usar `utf8mb4` e não `utf8` no MySQL? A resposta cita o manual da versão em uso.
